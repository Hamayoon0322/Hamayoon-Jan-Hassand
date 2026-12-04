import math
import re

from rest_framework import serializers

from content.models import EducationRecord, ExpertiseArea, JournalArticle, LabExperiment, Project


class HealthSerializer(serializers.Serializer):
    status = serializers.ChoiceField(choices=("ok", "unavailable"))


class ProjectSerializer(serializers.ModelSerializer):
    # Preserve the current frontend's names while keeping the database normalized.
    status = serializers.CharField(source="stage", read_only=True)
    categories = serializers.StringRelatedField(many=True, read_only=True)
    technologies = serializers.StringRelatedField(many=True, read_only=True)
    evidenceNote = serializers.CharField(source="evidence_note", read_only=True)

    class Meta:
        model = Project
        fields = (
            "slug",
            "title",
            "summary",
            "description",
            "status",
            "categories",
            "technologies",
            "featured",
            "year",
            "role",
            "evidenceNote",
        )


class PublishedArticleFields(serializers.ModelSerializer):
    publishedAt = serializers.DateTimeField(source="published_at", read_only=True)
    readingMinutes = serializers.SerializerMethodField()
    status = serializers.SerializerMethodField()

    class Meta:
        model = JournalArticle
        fields = ("slug", "title", "summary", "publishedAt", "readingMinutes", "status")

    def get_readingMinutes(self, obj):
        word_count = len(re.findall(r"\b[\w’'-]+\b", obj.body, flags=re.UNICODE))
        return max(1, math.ceil(word_count / 200))

    def get_status(self, obj):
        # The queryset is published-only; no internal draft state is serialized.
        return "published"


class JournalArticleListSerializer(PublishedArticleFields):
    """Preview representation; excludes the long body from archive pages."""


class JournalArticleDetailSerializer(PublishedArticleFields):
    body = serializers.SerializerMethodField()

    class Meta(PublishedArticleFields.Meta):
        fields = PublishedArticleFields.Meta.fields + ("body",)

    def get_body(self, obj):
        text = obj.body.strip()
        if not text:
            return []
        return [paragraph.strip() for paragraph in re.split(r"\n\s*\n", text) if paragraph.strip()]


class LabExperimentSerializer(serializers.ModelSerializer):
    status = serializers.SerializerMethodField()
    stage = serializers.CharField(read_only=True)

    class Meta:
        model = LabExperiment
        fields = ("slug", "title", "summary", "status", "stage")

    def get_status(self, obj):
        # Retain the frontend's status union; expose the exact work stage separately.
        if obj.stage in (LabExperiment.Stage.CONCEPT, LabExperiment.Stage.IN_PROGRESS):
            return obj.stage
        return "published"


class EducationRecordSerializer(serializers.ModelSerializer):
    startDate = serializers.DateField(source="start_date", allow_null=True, read_only=True)
    endDate = serializers.DateField(source="end_date", allow_null=True, read_only=True)

    class Meta:
        model = EducationRecord
        fields = ("institution", "program", "startDate", "endDate", "status")


class ExpertiseAreaSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source="slug", read_only=True)
    relatedProjectSlugs = serializers.SerializerMethodField()

    class Meta:
        model = ExpertiseArea
        fields = ("id", "title", "context", "description", "relatedProjectSlugs")

    def get_relatedProjectSlugs(self, obj):
        # The view prefetches only public projects; fallback keeps this serializer safe elsewhere.
        projects = getattr(obj, "published_related_projects", None)
        if projects is None:
            projects = obj.related_projects.filter(publication_status="published").only("id", "slug")
        return sorted(project.slug for project in projects)
