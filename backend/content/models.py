from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import F, Q


class PublicationStatus(models.TextChoices):
    DRAFT = "draft", "Draft"
    PUBLISHED = "published", "Published"


class PublicationFields(models.Model):
    """Shared publication controls without assuming every record has audit timestamps."""

    publication_status = models.CharField(
        max_length=12,
        choices=PublicationStatus.choices,
        default=PublicationStatus.DRAFT,
        db_index=True,
    )
    published_at = models.DateTimeField(null=True, blank=True)

    def clean(self):
        super().clean()
        if self.publication_status == PublicationStatus.PUBLISHED and self.published_at is None:
            raise ValidationError({"published_at": "A published record must have a publication date."})

    class Meta:
        abstract = True


class PublishableModel(PublicationFields):
    """Editorial records that also track their creation and update timestamps."""

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class ProjectCategory(models.Model):
    name = models.CharField(max_length=80, unique=True)
    slug = models.SlugField(max_length=90, unique=True)
    sort_order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("sort_order", "name")
        verbose_name_plural = "project categories"

    def __str__(self):
        return self.name


class Technology(models.Model):
    name = models.CharField(max_length=80, unique=True)
    slug = models.SlugField(max_length=90, unique=True)
    sort_order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("sort_order", "name")

    def __str__(self):
        return self.name


class Project(PublishableModel):
    class Stage(models.TextChoices):
        COMPLETED = "completed", "Completed"
        IN_PROGRESS = "in-progress", "In progress"
        EXPERIMENTAL = "experimental", "Experimental"
        RESEARCH = "research", "Research"
        CONCEPT = "concept", "Concept"

    slug = models.SlugField(max_length=180, unique=True)
    title = models.CharField(max_length=180)
    summary = models.CharField(max_length=500)
    description = models.TextField()
    stage = models.CharField(max_length=16, choices=Stage.choices, default=Stage.CONCEPT)
    featured = models.BooleanField(default=False)
    year = models.PositiveSmallIntegerField(null=True, blank=True)
    role = models.CharField(max_length=160, blank=True)
    evidence_note = models.TextField(blank=True)
    categories = models.ManyToManyField(ProjectCategory, blank=True, related_name="projects")
    technologies = models.ManyToManyField(Technology, blank=True, related_name="projects")

    class Meta:
        ordering = ("-featured", "-updated_at", "title")
        constraints = [
            models.CheckConstraint(
                condition=~Q(publication_status=PublicationStatus.PUBLISHED)
                | Q(published_at__isnull=False),
                name="project_published_has_date",
            ),
        ]

    def __str__(self):
        return self.title


class JournalArticle(PublishableModel):
    slug = models.SlugField(max_length=180, unique=True)
    title = models.CharField(max_length=220)
    summary = models.CharField(max_length=600)
    # Plain text, not arbitrary HTML; richer editorial formats need a separately reviewed policy.
    body = models.TextField()

    class Meta:
        ordering = ("-published_at", "title")
        constraints = [
            models.CheckConstraint(
                condition=~Q(publication_status=PublicationStatus.PUBLISHED)
                | Q(published_at__isnull=False),
                name="article_published_has_date",
            ),
        ]

    def __str__(self):
        return self.title


class LabExperiment(PublishableModel):
    class Stage(models.TextChoices):
        CONCEPT = "concept", "Concept"
        IN_PROGRESS = "in-progress", "In progress"
        COMPLETED = "completed", "Completed"

    slug = models.SlugField(max_length=180, unique=True)
    title = models.CharField(max_length=180)
    summary = models.CharField(max_length=500)
    description = models.TextField(blank=True)
    stage = models.CharField(max_length=16, choices=Stage.choices, default=Stage.CONCEPT)

    class Meta:
        ordering = ("-published_at", "title")
        constraints = [
            models.CheckConstraint(
                condition=~Q(publication_status=PublicationStatus.PUBLISHED)
                | Q(published_at__isnull=False),
                name="experiment_published_has_date",
            ),
        ]

    def __str__(self):
        return self.title


class EducationRecord(PublicationFields):
    institution = models.CharField(max_length=180)
    program = models.CharField(max_length=180)
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    status = models.CharField(max_length=100, blank=True)
    sort_order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("sort_order", "-start_date", "institution")
        constraints = [
            models.CheckConstraint(
                condition=Q(start_date__isnull=True)
                | Q(end_date__isnull=True)
                | Q(start_date__lte=F("end_date")),
                name="education_start_before_end",
            ),
            models.CheckConstraint(
                condition=~Q(publication_status=PublicationStatus.PUBLISHED)
                | Q(published_at__isnull=False),
                name="education_published_has_date",
            ),
        ]

    def clean(self):
        super().clean()
        if self.start_date and self.end_date and self.start_date > self.end_date:
            raise ValidationError({"end_date": "End date must not be earlier than start date."})

    def __str__(self):
        return f"{self.program} — {self.institution}"


class ExpertiseArea(PublicationFields):
    slug = models.SlugField(max_length=120, unique=True)
    title = models.CharField(max_length=180)
    context = models.CharField(max_length=120)
    description = models.TextField()
    related_projects = models.ManyToManyField(Project, blank=True, related_name="expertise_areas")
    sort_order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("sort_order", "title")
        verbose_name_plural = "expertise areas"
        constraints = [
            models.CheckConstraint(
                condition=~Q(publication_status=PublicationStatus.PUBLISHED)
                | Q(published_at__isnull=False),
                name="expertise_published_has_date",
            ),
        ]

    def __str__(self):
        return self.title
