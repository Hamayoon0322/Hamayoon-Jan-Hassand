from datetime import date

from django.contrib import admin
from django.contrib.auth import get_user_model
from django.forms.models import model_to_dict
from django.test import RequestFactory, TestCase
from django.urls import reverse
from django.utils import timezone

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


class ContentAdminTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        User = get_user_model()
        cls.admin_user = User.objects.create_superuser(
            username="cms-test-admin",
            email="cms-test-admin@example.test",
            password="Test-only-password-9283!",
        )
        cls.category = ProjectCategory.objects.create(name="Test category", slug="test-category")
        cls.technology = Technology.objects.create(name="Test technology", slug="test-technology")
        cls.project = Project.objects.create(
            slug="test-project",
            title="Test project",
            summary="Test-only project summary.",
            description="Test-only project description.",
            stage=Project.Stage.IN_PROGRESS,
            publication_status=PublicationStatus.DRAFT,
        )
        cls.project.categories.add(cls.category)
        cls.project.technologies.add(cls.technology)
        cls.article = JournalArticle.objects.create(
            slug="test-article",
            title="Test article",
            summary="Test-only article summary.",
            body="Test-only article body.",
            publication_status=PublicationStatus.DRAFT,
        )
        cls.experiment = LabExperiment.objects.create(
            slug="test-experiment",
            title="Test experiment",
            summary="Test-only experiment summary.",
            description="Test-only experiment description.",
            stage=LabExperiment.Stage.CONCEPT,
            publication_status=PublicationStatus.DRAFT,
        )
        cls.education = EducationRecord.objects.create(
            institution="Test institution",
            program="Test program",
            start_date=date(2024, 9, 1),
            status="Student",
            publication_status=PublicationStatus.DRAFT,
        )
        cls.expertise = ExpertiseArea.objects.create(
            slug="test-expertise",
            title="Test expertise",
            context="Study",
            description="Test-only expertise description.",
            publication_status=PublicationStatus.DRAFT,
        )
        cls.expertise.related_projects.add(cls.project)

    def setUp(self):
        self.client.force_login(self.admin_user)

    def test_all_content_models_are_registered(self):
        models = (
            Project,
            ProjectCategory,
            Technology,
            JournalArticle,
            LabExperiment,
            EducationRecord,
            ExpertiseArea,
        )
        for model in models:
            with self.subTest(model=model.__name__):
                self.assertIn(model, admin.site._registry)

    def test_admin_login_is_required(self):
        self.client.logout()
        response = self.client.get("/admin/")
        self.assertEqual(response.status_code, 302)
        self.assertIn("/admin/login/", response["Location"])

    def test_staff_without_model_permission_is_denied_and_superuser_is_authorized(self):
        self.assertEqual(self.client.get("/admin/").status_code, 200)
        editor = get_user_model().objects.create_user(
            username="cms-test-limited-editor",
            password="Test-only-password-9283!",
            is_staff=True,
        )
        self.client.force_login(editor)
        response = self.client.get(reverse("admin:content_project_changelist"))
        self.assertEqual(response.status_code, 403)

    def test_list_add_and_change_views_are_available_for_each_model(self):
        objects = (
            self.project,
            self.category,
            self.technology,
            self.article,
            self.experiment,
            self.education,
            self.expertise,
        )
        for obj in objects:
            opts = obj._meta
            name = f"admin:{opts.app_label}_{opts.model_name}"
            with self.subTest(model=opts.model_name):
                self.assertEqual(self.client.get(reverse(f"{name}_changelist")).status_code, 200)
                self.assertEqual(self.client.get(reverse(f"{name}_add")).status_code, 200)
                self.assertEqual(
                    self.client.get(reverse(f"{name}_change", args=(obj.pk,))).status_code,
                    200,
                )

    def test_new_projects_default_to_draft_and_have_separate_stage_fields(self):
        response = self.client.get(reverse("admin:content_project_add"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, '<option value="draft" selected>Draft</option>', html=True)
        form_class = admin.site._registry[Project].get_form(self._admin_request(), obj=None)
        self.assertIn("stage", form_class.base_fields)
        self.assertIn("publication_status", form_class.base_fields)
        self.assertIn("published_at", form_class.base_fields)

    def test_project_relationships_use_searchable_autocomplete_controls(self):
        response = self.client.get(reverse("admin:content_project_change", args=(self.project.pk,)))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "admin-autocomplete")
        form_class = admin.site._registry[Project].get_form(self._admin_request(), obj=self.project)
        self.assertIn("categories", form_class.base_fields)
        self.assertIn("technologies", form_class.base_fields)
        self.assertEqual(
            admin.site._registry[ExpertiseArea].autocomplete_fields,
            ("related_projects",),
        )

    def test_admin_form_blocks_publishing_article_without_date_and_allows_explicit_publish(self):
        model_admin = admin.site._registry[JournalArticle]
        form_class = model_admin.get_form(self._admin_request(), obj=self.article)
        data = model_to_dict(self.article)
        data["publication_status"] = PublicationStatus.PUBLISHED
        data["published_at_0"] = ""
        data["published_at_1"] = ""

        invalid_form = form_class(data=data, instance=self.article)
        self.assertFalse(invalid_form.is_valid())
        self.assertIn("published_at", invalid_form.errors)
        self.article.refresh_from_db()
        self.assertEqual(self.article.publication_status, PublicationStatus.DRAFT)

        data["published_at_0"] = timezone.localdate().isoformat()
        data["published_at_1"] = "12:00:00"
        valid_form = form_class(data=data, instance=self.article)
        self.assertTrue(valid_form.is_valid(), valid_form.errors)
        published = valid_form.save()
        self.assertEqual(published.publication_status, PublicationStatus.PUBLISHED)
        self.assertIsNotNone(published.published_at)
        api_list = self.client.get(reverse("v1:journal-article-list"))
        self.assertEqual(api_list.status_code, 200)
        self.assertEqual(api_list.json()["count"], 1)

        # Returning to draft is an explicit edit; the existing public API stops exposing it.
        data["publication_status"] = PublicationStatus.DRAFT
        returned_to_draft = form_class(data=data, instance=published)
        self.assertTrue(returned_to_draft.is_valid(), returned_to_draft.errors)
        self.assertEqual(returned_to_draft.save().publication_status, PublicationStatus.DRAFT)
        self.assertEqual(self.client.get(reverse("v1:journal-article-list")).json()["count"], 0)

    def test_project_form_keeps_category_and_technology_relations(self):
        model_admin = admin.site._registry[Project]
        form_class = model_admin.get_form(self._admin_request(), obj=self.project)
        data = model_to_dict(self.project)
        data["categories"] = [self.category.pk]
        data["technologies"] = [self.technology.pk]
        data["published_at_0"] = ""
        data["published_at_1"] = ""
        form = form_class(data=data, instance=self.project)

        self.assertTrue(form.is_valid(), form.errors)
        saved = form.save()
        self.assertEqual(list(saved.categories.values_list("slug", flat=True)), ["test-category"])
        self.assertEqual(list(saved.technologies.values_list("slug", flat=True)), ["test-technology"])

    def test_plain_text_review_is_escaped_in_admin(self):
        self.article.body = "<script>not executable</script>"
        self.article.save()
        response = self.client.get(reverse("admin:content_journalarticle_change", args=(self.article.pk,)))

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "&lt;script&gt;not executable&lt;/script&gt;")

    def _admin_request(self):
        request = RequestFactory().post("/admin/")
        request.user = self.admin_user
        return request
