from rest_framework.routers import DefaultRouter
from .views import LeaveRequestViewSet, LeaveTypeViewSet

router = DefaultRouter()
router.register("requests", LeaveRequestViewSet, basename="leaverequest")
router.register("types", LeaveTypeViewSet, basename="leavetype")

urlpatterns = router.urls
