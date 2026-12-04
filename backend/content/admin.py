import math
import re

from django.contrib import admin
from django.db.models import Count
from django.utils.html import format_html

from content.models import (
    EducationRecord,
    ExpertiseArea,
    JournalArticle,
    LabExperiment,
    Project,
    ProjectCategory,
    Technology,
)


class PublishableAdminMixin:
    actions = None
    empty_value_display = "—"
    list_per_page = 50

    def formfield_for_dbfield(self, db_field, request, **kwargs):
        formfield = super().formfield_for_dbfield(db_field, request, **kwargs)
        if formfield and db_field.name == "publication_status":
            formfield.help_text = (
                "New records remain Draft. Choose Published only after review; "
                "publishing also requires an explicit publication date."
            )
        elif formfield and db_field.name == "published_at":
            formfield.help_text = "Required when Publication status is Published. Set the intended public date and time."
        return formfield


class PlainTextReviewMixin:
    """Display a safely escaped, read-only text review on change forms."""

    @admin.display(description="Plain-text content review")
    def content_review(self, obj):
        if obj is None:
            return "Save the record as a draft to inspect its content here."
        content = self.review_text(obj).strip()
        if not content:
            content = "No text has been entered."
        return format_html('<pre style="white-space:pre-wrap;max-width:80ch">{}</pre>', content)

    def review_text(self, obj):
        raise NotImplementedError


@admin.register(Project)
class ProjectAdmin(PublishableAdminMixin, PlainTextReviewMixin, admin.ModelAdmin):
    list_display = (
        "title",
        "stage",
        "publication_status",
        "featured",
        "year",
        "published_at",
        "updated_at",
    )
    list_filter = ("publication_status", "stage", "featured")
    search_fields = ("title", "slug", "summary", "description", "categories__name", "technologies__name")
    prepopulated_fields = {"slug": ("title",)}
    autocomplete_fields = ("categories", "technologies")
    date_hierarchy = "published_at"
    ordering = ("-featured", "-updated_at", "title")
    readonly_fields = ("created_at", "updated_at", "content_review")
    fieldsets = (
        ("Project identity", {"fields": ("title", "slug", "summary")}),
        ("Work stage and details", {"fields": ("stage", "description", "role", "year", "evidence_note", "featured")}),
        ("Categories and technologies", {"fields": ("categories", "technologies")}),
        ("Publication", {"fields": ("publication_status", "published_at")}),
        ("Review before publication", {"fields": ("content_review",)}),
        ("Record metadata", {"fields": ("created_at", "updated_at"), "classes": ("collapse",)}),
    )

    def review_text(self, obj):
        return "\n\n".join(part for part in (obj.summary, obj.description, obj.evidence_note) if part)


@admin.register(ProjectCategory)
class ProjectCategoryAdmin(admin.ModelAdmin):
    actions = None
    list_display = ("name", "slug", "sort_order", "project_count")
    search_fields = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}
    ordering = ("sort_order", "name")
    list_per_page = 50

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(_project_count=Count("projects"))

    @admin.display(description="Projects", ordering="_project_count")
    def project_count(self, obj):
        return obj._project_count


@admin.register(Technology)
class TechnologyAdmin(admin.ModelAdmin):
    actions = None
    list_display = ("name", "slug", "sort_order", "project_count")
    search_fields = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}
    ordering = ("sort_order", "name")
    list_per_page = 50

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(_project_count=Count("projects"))

    @admin.display(description="Projects", ordering="_project_count")
    def project_count(self, obj):
        return obj._project_count


@admin.register(JournalArticle)
class JournalArticleAdmin(PublishableAdminMixin, PlainTextReviewMixin, admin.ModelAdmin):
    list_display = ("title", "publication_status", "published_at", "estimated_reading_minutes", "updated_at")
    list_filter = ("publication_status",)
    search_fields = ("title", "slug", "summary", "body")
    prepopulated_fields = {"slug": ("title",)}
    date_hierarchy = "published_at"
    ordering = ("-published_at", "title")
    readonly_fields = ("created_at", "updated_at", "content_review", "estimated_reading_minutes")
    fieldsets = (
        ("Article identity", {"fields": ("title", "slug", "summary")}),
        ("Plain-text article body", {"fields": ("body",)}),
        ("Publication", {"fields": ("publication_status", "published_at")}),
        ("Review before publication", {"fields": ("content_review", "estimated_reading_minutes")}),
        ("Record metadata", {"fields": ("created_at", "updated_at"), "classes": ("collapse",)}),
    )

    def review_text(self, obj):
        return "\n\n".join(part for part in (obj.summary, obj.body) if part)

    @admin.display(description="Estimated reading time")
    def estimated_reading_minutes(self, obj):
        if obj is None:
            return "—"
        words = len(re.findall(r"\b[\w’'-]+\b", obj.body, flags=re.UNICODE))
        return max(1, math.ceil(words / 200))


@admin.register(LabExperiment)
class LabExperimentAdmin(PublishableAdminMixin, PlainTextReviewMixin, admin.ModelAdmin):
    list_display = ("title", "stage", "publication_status", "published_at", "updated_at")
    list_filter = ("publication_status", "stage")
    search_fields = ("title", "slug", "summary", "description")
    prepopulated_fields = {"slug": ("title",)}
    date_hierarchy = "published_at"
    ordering = ("-published_at", "title")
    readonly_fields = ("created_at", "updated_at", "content_review")
    fieldsets = (
        ("Experiment identity", {"fields": ("title", "slug", "summary")}),
        ("Work stage and details", {"fields": ("stage", "description")}),
        ("Publication", {"fields": ("publication_status", "published_at")}),
        ("Review before publication", {"fields": ("content_review",)}),
        ("Record metadata", {"fields": ("created_at", "updated_at"), "classes": ("collapse",)}),
    )

    def review_text(self, obj):
        return "\n\n".join(part for part in (obj.summary, obj.description) if part)


@admin.register(EducationRecord)
class EducationRecordAdmin(PublishableAdminMixin, admin.ModelAdmin):
    list_display = (
        "institution",
        "program",
        "start_date",
        "end_date",
        "status",
        "publication_status",
        "published_at",
        "sort_order",
    )
    list_filter = ("publication_status",)
    search_fields = ("institution", "program", "status")
    date_hierarchy = "published_at"
    ordering = ("sort_order", "-start_date", "institution")
    fieldsets = (
        ("Education record", {"fields": ("institution", "program", "status")}),
        ("Study dates", {"fields": ("start_date", "end_date", "sort_order")}),
        ("Publication", {"fields": ("publication_status", "published_at")}),
    )


@admin.register(ExpertiseArea)
class ExpertiseAreaAdmin(PublishableAdminMixin, PlainTextReviewMixin, admin.ModelAdmin):
    list_display = ("title", "context", "publication_status", "published_at", "sort_order")
    list_filter = ("publication_status", "context")
    search_fields = ("title", "slug", "context", "description")
    prepopulated_fields = {"slug": ("title",)}
    autocomplete_fields = ("related_projects",)
    date_hierarchy = "published_at"
    ordering = ("sort_order", "title")
    readonly_fields = ("content_review",)
    fieldsets = (
        ("Expertise area", {"fields": ("title", "slug", "context", "description")}),
        ("Related projects and ordering", {"fields": ("related_projects", "sort_order")}),
        ("Publication", {"fields": ("publication_status", "published_at")}),
        ("Review before publication", {"fields": ("content_review",)}),
    )

    def review_text(self, obj):
        return obj.description
