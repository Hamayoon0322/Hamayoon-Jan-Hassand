from django.db import DatabaseError, connection
from django.db.models import Prefetch, Q
from django.http import Http404
from rest_framework import mixins, viewsets
from rest_framework.exceptions import NotFound, ValidationError
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from api.permissions import PublicReadOnly
from api.serializers import (
    EducationRecordSerializer,
    ExpertiseAreaSerializer,
    HealthSerializer,
    JournalArticleDetailSerializer,
    JournalArticleListSerializer,
    LabExperimentSerializer,
    ProjectSerializer,
)
from content.models import (
    EducationRecord,
    ExpertiseArea,
    JournalArticle,
    LabExperiment,
    Project,
    PublicationStatus,
)


def apply_ordering(queryset, request, *, allowed, default):
    raw = request.query_params.get("ordering", "").strip()
    if not raw:
        terms = list(default)
    else:
        terms = [term.strip() for term in raw.split(",") if term.strip()]
        invalid = [term for term in terms if term.lstrip("-") not in allowed or term.count("-") > 1]
        if invalid:
            raise ValidationError({"ordering": [f"Unsupported ordering field: {invalid[0]}"]})
        if not terms:
            terms = list(default)
    if "pk" not in {term.lstrip("-") for term in terms}:
        terms.append("pk")
    return queryset.order_by(*terms)


def apply_search(queryset, request, fields):
    term = request.query_params.get("search", "").strip()
    if not term:
        return queryset
    if len(term) > 120:
        raise ValidationError({"search": ["Search must be 120 characters or fewer."]})
    condition = Q()
    for field in fields:
        condition |= Q(**{f"{field}__icontains": term})
    return queryset.filter(condition).distinct()


def validate_choice_filter(request, parameter, choices):
    value = request.query_params.get(parameter)
    if value and value not in choices:
        raise ValidationError({parameter: ["Unsupported value."]})
    return value


class PublicReadOnlyViewSet(viewsets.ReadOnlyModelViewSet):
    """Explicit public read-only base; no authentication or unsafe methods."""

    permission_classes = (PublicReadOnly,)
    authentication_classes = ()
    http_method_names = ("get", "head", "options")

    def get_object(self):
        try:
            return super().get_object()
        except Http404 as exc:
            raise NotFound() from exc


class PublicListViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    """Public list-only base for resources without a public detail route."""

    permission_classes = (PublicReadOnly,)
    authentication_classes = ()
    http_method_names = ("get", "head", "options")


class ProjectViewSet(PublicReadOnlyViewSet):
    serializer_class = ProjectSerializer
    lookup_field = "slug"
    queryset = Project.objects.all()

    def get_queryset(self):
        queryset = Project.objects.filter(
            publication_status=PublicationStatus.PUBLISHED,
        ).prefetch_related("categories", "technologies")
        if self.action != "list":
            return queryset.order_by("-featured", "-updated_at", "title", "pk")

        category = self.request.query_params.get("category")
        technology = self.request.query_params.get("technology")
        status_value = validate_choice_filter(
            self.request,
            "status",
            {value for value, _label in Project.Stage.choices},
        )
        if category:
            queryset = queryset.filter(categories__slug=category)
        if technology:
            queryset = queryset.filter(technologies__slug=technology)
        if status_value:
            queryset = queryset.filter(stage=status_value)
        queryset = apply_search(
            queryset,
            self.request,
            ("title", "summary", "description", "categories__name", "technologies__name"),
        )
        return apply_ordering(
            queryset,
            self.request,
            allowed={"title", "featured", "year", "published_at", "updated_at"},
            default=("-featured", "-updated_at", "title"),
        )


class JournalArticleViewSet(PublicReadOnlyViewSet):
    lookup_field = "slug"
    queryset = JournalArticle.objects.all()

    def get_serializer_class(self):
        if self.action == "retrieve":
            return JournalArticleDetailSerializer
        return JournalArticleListSerializer

    def get_queryset(self):
        queryset = JournalArticle.objects.filter(
            publication_status=PublicationStatus.PUBLISHED,
        )
        if self.action != "list":
            return queryset.order_by("-published_at", "slug", "pk")
        queryset = apply_search(queryset, self.request, ("title", "summary", "body"))
        return apply_ordering(
            queryset,
            self.request,
            allowed={"title", "published_at"},
            default=("-published_at", "slug"),
        )


class LabExperimentViewSet(PublicListViewSet):
    serializer_class = LabExperimentSerializer
    queryset = LabExperiment.objects.all()

    def get_queryset(self):
        queryset = LabExperiment.objects.filter(
            publication_status=PublicationStatus.PUBLISHED,
        )
        stage = validate_choice_filter(
            self.request,
            "stage",
            {value for value, _label in LabExperiment.Stage.choices},
        )
        if stage:
            queryset = queryset.filter(stage=stage)
        queryset = apply_search(queryset, self.request, ("title", "summary", "description"))
        return apply_ordering(
            queryset,
            self.request,
            allowed={"title", "stage", "published_at"},
            default=("-published_at", "slug"),
        )


class EducationRecordViewSet(PublicListViewSet):
    serializer_class = EducationRecordSerializer
    queryset = EducationRecord.objects.all()

    def get_queryset(self):
        queryset = EducationRecord.objects.filter(
            publication_status=PublicationStatus.PUBLISHED,
        )
        queryset = apply_search(queryset, self.request, ("institution", "program", "status"))
        return apply_ordering(
            queryset,
            self.request,
            allowed={"institution", "program", "start_date", "end_date"},
            default=("sort_order", "-start_date", "institution"),
        )


class ExpertiseAreaViewSet(PublicListViewSet):
    serializer_class = ExpertiseAreaSerializer
    queryset = ExpertiseArea.objects.all()

    def get_queryset(self):
        published_projects = Project.objects.filter(
            publication_status=PublicationStatus.PUBLISHED,
        ).only("id", "slug")
        queryset = ExpertiseArea.objects.filter(
            publication_status=PublicationStatus.PUBLISHED,
        ).prefetch_related(
            Prefetch(
                "related_projects",
                queryset=published_projects,
                to_attr="published_related_projects",
            )
        )
        queryset = apply_search(queryset, self.request, ("title", "context", "description"))
        return apply_ordering(
            queryset,
            self.request,
            allowed={"title", "context", "sort_order"},
            default=("sort_order", "title"),
        )


class HealthView(APIView):
    """Minimal readiness endpoint; never returns connection details."""

    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request):
        try:
            with connection.cursor() as cursor:
                cursor.execute("SELECT 1")
                cursor.fetchone()
        except DatabaseError:
            return Response(HealthSerializer({"status": "unavailable"}).data, status=503)
        return Response(HealthSerializer({"status": "ok"}).data)
