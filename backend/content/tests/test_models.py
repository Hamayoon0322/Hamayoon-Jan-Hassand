from datetime import date

from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction
from django.test import TestCase

from content.models import EducationRecord, ExpertiseArea, JournalArticle, Project, PublicationStatus


class PublicationRulesTests(TestCase):
    def test_draft_article_may_have_no_publication_date(self):
        article = JournalArticle(
            slug="draft-note",
            title="Draft note",
            summary="An unpublished editorial record.",
            body="Draft text.",
            publication_status=PublicationStatus.DRAFT,
        )
        article.full_clean()

    def test_published_article_requires_publication_date(self):
        article = JournalArticle(
            slug="published-note",
            title="Published note",
            summary="A published editorial record.",
            body="Plain text.",
            publication_status=PublicationStatus.PUBLISHED,
        )
        with self.assertRaises(ValidationError) as raised:
            article.full_clean()
        self.assertIn("published_at", raised.exception.message_dict)

    def test_database_constraint_rejects_published_article_without_date(self):
        with self.assertRaises(IntegrityError):
            with transaction.atomic():
                JournalArticle.objects.create(
                    slug="undated-published-note",
                    title="Undated published note",
                    summary="Test-only validation record.",
                    body="Not production content.",
                    publication_status=PublicationStatus.PUBLISHED,
                )

    def test_project_stage_and_editorial_visibility_are_separate(self):
        project = Project(
            slug="area",
            title="AREA",
            summary="Academic project context.",
            description="No unverified implementation claims.",
            stage=Project.Stage.IN_PROGRESS,
            publication_status=PublicationStatus.DRAFT,
        )
        project.full_clean()
        self.assertEqual(project.stage, "in-progress")
        self.assertEqual(project.publication_status, "draft")


class EducationValidationTests(TestCase):
    def test_published_education_requires_a_publication_date(self):
        record = EducationRecord(
            institution="Test University",
            program="Test program",
            publication_status=PublicationStatus.PUBLISHED,
        )
        with self.assertRaises(ValidationError) as raised:
            record.full_clean()
        self.assertIn("published_at", raised.exception.message_dict)

    def test_end_date_must_not_precede_start_date(self):
        record = EducationRecord(
            institution="Example University",
            program="Example program",
            start_date=date(2024, 9, 1),
            end_date=date(2024, 8, 31),
        )
        with self.assertRaises(ValidationError) as raised:
            record.full_clean()
        self.assertIn("end_date", raised.exception.message_dict)

    def test_published_expertise_requires_a_publication_date(self):
        area = ExpertiseArea(
            slug="test-expertise",
            title="Test expertise",
            context="Test only",
            description="Validation test, not portfolio content.",
            publication_status=PublicationStatus.PUBLISHED,
        )
        with self.assertRaises(ValidationError) as raised:
            area.full_clean()
        self.assertIn("published_at", raised.exception.message_dict)
