from rest_framework.routers import DefaultRouter
from .views import ReviewViewSet, ReviewTypeViewSet

router = DefaultRouter()
router.register("reviews", ReviewViewSet, basename="review")
router.register("types", ReviewTypeViewSet, basename="reviewtype")

urlpatterns = router.urls
