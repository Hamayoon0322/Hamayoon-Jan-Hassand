from datetime import timedelta

from django.db import DatabaseError
from django.test import Client, override_settings
from django.urls import reverse
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APITestCase

from content.models import (
    EducationRecord,
    ExpertiseArea,
    JournalArticle,
    LabExperiment,
    Project,
    ProjectCategory,
    PublicationStatus,
    Technology,
)


class ApiTestDataMixin:
    def make_project(
        self,
        slug,
        *,
        title=None,
        publication_status=PublicationStatus.PUBLISHED,
        stage=Project.Stage.IN_PROGRESS,
        featured=False,
        category=None,
        technology=None,
    ):
        project = Project.objects.create(
            slug=slug,
            title=title or slug.replace("-", " ").title(),
            summary=f"Summary for test-only {slug}.",
            description=f"Description for test-only {slug}.",
            stage=stage,
            publication_status=publication_status,
            published_at=timezone.now() if publication_status == PublicationStatus.PUBLISHED else None,
            featured=featured,
            year=None,
            role="",
            evidence_note="",
        )
        if category:
            project.categories.add(category)
        if technology:
            project.technologies.add(technology)
        return project


class HealthEndpointTests(APITestCase):
    def test_versioned_health_endpoint_checks_database(self):
        response = self.client.get(reverse("v1:health"), HTTP_ACCEPT="application/json")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.json(), {"status": "ok"})
        self.assertEqual(response["Content-Type"], "application/json")

    @override_settings(CORS_ALLOWED_ORIGINS=["http://localhost:3000"])
    def test_cors_reflects_only_an_explicit_frontend_origin(self):
        allowed = self.client.get(reverse("v1:health"), HTTP_ORIGIN="http://localhost:3000")
        rejected = self.client.get(reverse("v1:health"), HTTP_ORIGIN="https://unlisted.example")

        self.assertEqual(allowed["Access-Control-Allow-Origin"], "http://localhost:3000")
        self.assertNotIn("Access-Control-Allow-Origin", rejected)
        self.assertNotEqual(allowed.get("Access-Control-Allow-Credentials"), "true")

    @override_settings(CORS_ALLOWED_ORIGINS=["http://localhost:3000"], CORS_ALLOW_CREDENTIALS=False)
    def test_cors_preflight_does_not_allow_unsafe_methods(self):
        response = self.client.options(
            reverse("v1:project-list"),
            HTTP_ORIGIN="http://localhost:3000",
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response["Access-Control-Allow-Origin"], "http://localhost:3000")
        self.assertNotIn("POST", response["Access-Control-Allow-Methods"])
        self.assertNotEqual(response.get("Access-Control-Allow-Credentials"), "true")

    def test_health_database_error_is_generic_and_does_not_leak_details(self):
        from unittest.mock import patch

        with patch("api.views.connection.cursor", side_effect=DatabaseError("private database endpoint")):
            response = self.client.get(reverse("v1:health"))

        self.assertEqual(response.status_code, status.HTTP_503_SERVICE_UNAVAILABLE)
        self.assertEqual(response.json(), {"status": "unavailable"})
        self.assertNotIn("private database endpoint", response.content.decode())

    def test_csrf_blocks_cross_origin_admin_post_even_when_origin_has_cors_access(self):
        client = Client(enforce_csrf_checks=True)
        with override_settings(
            CORS_ALLOWED_ORIGINS=["http://localhost:3000"],
            CSRF_TRUSTED_ORIGINS=[],
        ):
            login_page = client.get("/admin/login/")
            self.assertEqual(login_page.status_code, status.HTTP_200_OK)
            csrf_token = client.cookies["csrftoken"].value
            response = client.post(
                "/admin/login/",
                {"username": "nobody", "password": "wrong"},
                HTTP_ORIGIN="http://localhost:3000",
                HTTP_X_CSRFTOKEN=csrf_token,
            )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_admin_requires_authentication(self):
        response = self.client.get("/admin/")

        self.assertEqual(response.status_code, status.HTTP_302_FOUND)
        self.assertIn("/admin/login/", response["Location"])


class ProjectApiTests(ApiTestDataMixin, APITestCase):
    list_url = reverse("v1:project-list")

    def test_list_is_paginated_and_excludes_drafts_with_frontend_fields(self):
        category = ProjectCategory.objects.create(name="AI & research", slug="ai-research")
        technology = Technology.objects.create(name="Python", slug="python")
        self.make_project("public-area", title="AREA", category=category, technology=technology)
        self.make_project("private-draft", publication_status=PublicationStatus.DRAFT)

        response = self.client.get(self.list_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        payload = response.json()
        self.assertEqual(set(payload), {"count", "next", "previous", "results"})
        self.assertEqual(payload["count"], 1)
        self.assertEqual(len(payload["results"]), 1)
        item = payload["results"][0]
        self.assertEqual(
            set(item),
            {"slug", "title", "summary", "description", "status", "categories", "technologies", "featured", "year", "role", "evidenceNote"},
        )
        self.assertEqual(item["status"], "in-progress")
        self.assertEqual(item["categories"], ["AI & research"])
        self.assertEqual(item["technologies"], ["Python"])
        self.assertIsInstance(item["featured"], bool)
        self.assertIsNone(item["year"])
        self.assertNotIn("publication_status", item)

    def test_category_technology_status_search_and_ordering_filters(self):
        category = ProjectCategory.objects.create(name="AI & research", slug="ai-research")
        technology = Technology.objects.create(name="Python", slug="python")
        self.make_project("zeta", title="Zeta", category=category, technology=technology)
        self.make_project("alpha", title="Alpha", category=category, technology=technology, featured=True)
        self.make_project("other", title="Other", stage=Project.Stage.CONCEPT)
        self.make_project("secret-search", title="Secret Research", publication_status=PublicationStatus.DRAFT)

        response = self.client.get(
            self.list_url,
            {"category": "ai-research", "technology": "python", "status": "in-progress", "search": "summary", "ordering": "title"},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual([item["slug"] for item in response.json()["results"]], ["alpha", "zeta"])
        self.assertEqual(self.client.get(self.list_url, {"search": "Secret Research"}).json()["count"], 0)
        self.assertEqual(self.client.get(self.list_url, {"category": "unknown"}).json()["count"], 0)

    def test_invalid_filter_and_ordering_values_are_validation_errors(self):
        invalid_status = self.client.get(self.list_url, {"status": "unverified"})
        invalid_order = self.client.get(self.list_url, {"ordering": "password"})
        long_search = self.client.get(self.list_url, {"search": "x" * 121})

        self.assertEqual(invalid_status.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("status", invalid_status.json())
        self.assertEqual(invalid_order.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("ordering", invalid_order.json())
        self.assertEqual(long_search.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("search", long_search.json())

    def test_pagination_page_size_and_ordering_are_stable(self):
        for index in range(7):
            self.make_project(f"project-{index:02d}", title=f"Project {index:02d}")

        first = self.client.get(self.list_url, {"page_size": 3, "ordering": "title"}).json()
        second = self.client.get(self.list_url, {"page_size": 3, "ordering": "title", "page": 2}).json()

        self.assertEqual(first["count"], 7)
        self.assertEqual(len(first["results"]), 3)
        self.assertIsNotNone(first["next"])
        self.assertIsNone(first["previous"])
        self.assertIsNotNone(second["previous"])
        self.assertEqual([item["title"] for item in first["results"]], ["Project 00", "Project 01", "Project 02"])

    def test_invalid_pagination_is_safe_and_page_size_is_bounded(self):
        self.make_project("pagination-check")

        invalid_page = self.client.get(self.list_url, {"page": "not-a-page"})
        invalid_page_size = self.client.get(self.list_url, {"page_size": "not-a-number"})
        oversized_page_size = self.client.get(self.list_url, {"page_size": "100000"})

        self.assertEqual(invalid_page.status_code, status.HTTP_404_NOT_FOUND)
        self.assertEqual(invalid_page.json(), {"detail": "Invalid page."})
        self.assertEqual(invalid_page_size.status_code, status.HTTP_200_OK)
        self.assertEqual(len(invalid_page_size.json()["results"]), 1)
        self.assertEqual(oversized_page_size.status_code, status.HTTP_200_OK)
        self.assertLessEqual(len(oversized_page_size.json()["results"]), 100)

    def test_detail_is_published_only_and_read_only(self):
        self.make_project("visible")
        self.make_project("hidden", publication_status=PublicationStatus.DRAFT)

        visible = self.client.get(reverse("v1:project-detail", kwargs={"slug": "visible"}))
        hidden = self.client.get(reverse("v1:project-detail", kwargs={"slug": "hidden"}))
        unknown = self.client.get(reverse("v1:project-detail", kwargs={"slug": "missing"}))

        self.assertEqual(visible.status_code, status.HTTP_200_OK)
        self.assertEqual(hidden.status_code, status.HTTP_404_NOT_FOUND)
        self.assertEqual(hidden.json(), {"detail": "Not found."})
        self.assertEqual(unknown.status_code, status.HTTP_404_NOT_FOUND)
        for method in ("post", "put", "patch", "delete"):
            with self.subTest(method=method):
                response = getattr(self.client, method)(
                    self.list_url,
                    {"title": "Attempted write"},
                    format="json",
                )
                self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(Project.objects.count(), 2)


class JournalApiTests(APITestCase):
    list_url = reverse("v1:journal-article-list")

    def make_article(self, slug, publication_status):
        return JournalArticle.objects.create(
            slug=slug,
            title=slug.replace("-", " ").title(),
            summary=f"Summary for test-only {slug}.",
            body="First test paragraph with a few words.\n\nSecond paragraph stays separate.",
            publication_status=publication_status,
            published_at=timezone.now() if publication_status == PublicationStatus.PUBLISHED else None,
        )

    def test_list_returns_published_preview_records_only(self):
        self.make_article("public-note", PublicationStatus.PUBLISHED)
        self.make_article("private-note", PublicationStatus.DRAFT)

        response = self.client.get(self.list_url)
        payload = response.json()

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(payload["count"], 1)
        item = payload["results"][0]
        self.assertEqual(item["status"], "published")
        self.assertEqual(item["slug"], "public-note")
        self.assertIn("publishedAt", item)
        self.assertIsInstance(item["readingMinutes"], int)
        self.assertNotIn("body", item)
        self.assertEqual(self.client.get(self.list_url, {"search": "private-note"}).json()["count"], 0)

    def test_detail_splits_plain_text_paragraphs_and_hides_drafts(self):
        self.make_article("public-note", PublicationStatus.PUBLISHED)
        self.make_article("private-note", PublicationStatus.DRAFT)

        visible = self.client.get(reverse("v1:journal-article-detail", kwargs={"slug": "public-note"}))
        hidden = self.client.get(reverse("v1:journal-article-detail", kwargs={"slug": "private-note"}))
        unknown = self.client.get(reverse("v1:journal-article-detail", kwargs={"slug": "missing"}))

        self.assertEqual(visible.status_code, status.HTTP_200_OK)
        self.assertEqual(visible.json()["body"], ["First test paragraph with a few words.", "Second paragraph stays separate."])
        self.assertEqual(hidden.status_code, status.HTTP_404_NOT_FOUND)
        self.assertEqual(unknown.status_code, status.HTTP_404_NOT_FOUND)
        self.assertEqual(self.client.post(self.list_url, {}, format="json").status_code, status.HTTP_403_FORBIDDEN)


class LabApiTests(APITestCase):
    list_url = reverse("v1:lab-experiment-list")

    def make_experiment(self, slug, stage, publication_status):
        return LabExperiment.objects.create(
            slug=slug,
            title=slug.replace("-", " ").title(),
            summary=f"Summary for test-only {slug}.",
            description="Test-only experiment description.",
            stage=stage,
            publication_status=publication_status,
            published_at=timezone.now() if publication_status == PublicationStatus.PUBLISHED else None,
        )

    def test_list_filters_drafts_and_keeps_stage_distinct(self):
        self.make_experiment("public-concept", LabExperiment.Stage.CONCEPT, PublicationStatus.PUBLISHED)
        self.make_experiment("private-in-progress", LabExperiment.Stage.IN_PROGRESS, PublicationStatus.DRAFT)

        response = self.client.get(self.list_url)
        payload = response.json()
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(payload["count"], 1)
        self.assertEqual(payload["results"][0]["status"], "concept")
        self.assertEqual(payload["results"][0]["stage"], "concept")
        self.assertEqual(self.client.get(self.list_url, {"stage": "in-progress"}).json()["count"], 0)
        self.assertEqual(self.client.post(self.list_url, {}, format="json").status_code, status.HTTP_403_FORBIDDEN)

    def test_completed_published_experiment_maps_to_frontend_status_without_losing_stage(self):
        self.make_experiment("completed-public", LabExperiment.Stage.COMPLETED, PublicationStatus.PUBLISHED)
        item = self.client.get(self.list_url).json()["results"][0]
        self.assertEqual(item["status"], "published")
        self.assertEqual(item["stage"], "completed")


class EducationAndExpertiseApiTests(ApiTestDataMixin, APITestCase):
    def test_education_list_returns_only_published_records_and_iso_dates(self):
        EducationRecord.objects.create(
            institution="Test University",
            program="Test program",
            start_date=timezone.now().date() - timedelta(days=365),
            end_date=None,
            status="Student",
            publication_status=PublicationStatus.PUBLISHED,
            published_at=timezone.now(),
        )
        EducationRecord.objects.create(
            institution="Private University",
            program="Draft program",
            publication_status=PublicationStatus.DRAFT,
        )

        response = self.client.get(reverse("v1:education-list"))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        payload = response.json()
        self.assertEqual(payload["count"], 1)
        record = payload["results"][0]
        self.assertEqual(record["institution"], "Test University")
        self.assertRegex(record["startDate"], r"^\d{4}-\d{2}-\d{2}$")
        self.assertIsNone(record["endDate"])
        self.assertEqual(self.client.post(reverse("v1:education-list"), {}, format="json").status_code, status.HTTP_403_FORBIDDEN)

    def test_expertise_list_hides_drafts_and_unpublished_related_projects(self):
        public_project = self.make_project("public-related")
        draft_project = self.make_project("draft-related", publication_status=PublicationStatus.DRAFT)
        public_area = ExpertiseArea.objects.create(
            slug="public-area",
            title="Public expertise",
            context="Study",
            description="Test-only published content.",
            publication_status=PublicationStatus.PUBLISHED,
            published_at=timezone.now(),
        )
        public_area.related_projects.add(public_project, draft_project)
        ExpertiseArea.objects.create(
            slug="private-area",
            title="Private expertise",
            context="Draft",
            description="Test-only unpublished content.",
            publication_status=PublicationStatus.DRAFT,
        )

        response = self.client.get(reverse("v1:expertise-list"))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        payload = response.json()
        self.assertEqual(payload["count"], 1)
        self.assertEqual(payload["results"][0]["id"], "public-area")
        self.assertEqual(payload["results"][0]["relatedProjectSlugs"], ["public-related"])
        self.assertEqual(self.client.post(reverse("v1:expertise-list"), {}, format="json").status_code, status.HTTP_403_FORBIDDEN)
