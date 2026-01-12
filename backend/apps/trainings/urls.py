from rest_framework.routers import DefaultRouter
from .views import TrainingViewSet, TrainingTypeViewSet

router = DefaultRouter()
router.register("trainings", TrainingViewSet, basename="training")
router.register("types", TrainingTypeViewSet, basename="trainingtype")

urlpatterns = router.urls
