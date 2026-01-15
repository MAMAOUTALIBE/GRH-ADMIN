from django.urls import include, path
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register(r"calendar", views.CalendarEventViewSet, basename="calendar")
router.register(
    r"calendar/categories",
    views.EventCategoryViewSet,
    basename="calendar-category",
)
router.register(r"reports", views.ReportViewSet, basename="reports")

urlpatterns = [
    path("health/", views.health_check, name="health-check"),
    path("", include(router.urls)),
    path("employees/", include("apps.employees.urls")),
    path("leaves/", include("apps.leaves.urls")),
    path("absences/", include("apps.absences.urls")),
    path("trainings/", include("apps.trainings.urls")),
    path("reviews/", include("apps.reviews.urls")),
]
