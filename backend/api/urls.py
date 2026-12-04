from rest_framework.routers import SimpleRouter
from django.urls import path

from api.views import (
    EducationRecordViewSet,
    ExpertiseAreaViewSet,
    HealthView,
    JournalArticleViewSet,
    LabExperimentViewSet,
    ProjectViewSet,
)

app_name = "api"
router = SimpleRouter()
router.register("projects", ProjectViewSet, basename="project")
router.register("journal", JournalArticleViewSet, basename="journal-article")
router.register("lab", LabExperimentViewSet, basename="lab-experiment")
router.register("education", EducationRecordViewSet, basename="education")
router.register("expertise", ExpertiseAreaViewSet, basename="expertise")

urlpatterns = [path("health/", HealthView.as_view(), name="health"), *router.urls]
