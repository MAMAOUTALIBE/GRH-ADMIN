from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import (
    TrainingCertificateViewSet,
    TrainingEnrollmentViewSet,
    TrainingModuleViewSet,
    TrainingProviderViewSet,
    TrainingTypeViewSet,
    TrainingViewSet,
    training_stats,
)

router = DefaultRouter()
router.register("types", TrainingTypeViewSet, basename="trainingtype")
router.register("providers", TrainingProviderViewSet, basename="trainingprovider")
router.register("modules", TrainingModuleViewSet, basename="trainingmodule")
router.register("trainings", TrainingViewSet, basename="training")
router.register("enrollments", TrainingEnrollmentViewSet, basename="trainingenrollment")
router.register("certificates", TrainingCertificateViewSet, basename="trainingcertificate")

urlpatterns = router.urls + [
    path("stats/", training_stats, name="training-stats"),
    path("statuses/", training_statuses, name="training-statuses"),
    path("modes/", training_modes, name="training-modes"),
]
