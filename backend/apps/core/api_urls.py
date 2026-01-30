from django.urls import include, path
from rest_framework.routers import DefaultRouter

from apps.leaves.views import EmployeeMissionListCreateView, MissionViewSet
from . import views

router = DefaultRouter()
router.register(r"calendar/events", views.CalendarEventViewSet, basename="calendar-events")
router.register(
    r"calendar/categories",
    views.EventCategoryViewSet,
    basename="calendar-category",
)
router.register(r"contacts", views.ContactViewSet, basename="contacts")
router.register(r"calls/logs", views.CallLogViewSet, basename="call-logs")
router.register(r"chat/threads", views.ChatThreadViewSet, basename="chat-threads")
router.register(r"chat/messages", views.ChatMessageViewSet, basename="chat-messages")
router.register(r"reports", views.ReportViewSet, basename="reports")
router.register(r"themes", views.ThemeViewSet, basename="themes")
router.register(r"missions", MissionViewSet, basename="mission")

urlpatterns = [
    path("health/", views.health_check, name="health-check"),
    path("dashboard/", views.DashboardDataView.as_view(), name="dashboard-data"),
    path("calls/stats/", views.CallStatsView.as_view(), name="call-stats"),
    path("", include(router.urls)),
    path("employees/", include("apps.employees.urls")),
    path(
        "employees/<int:employee_id>/missions/",
        EmployeeMissionListCreateView.as_view(),
        name="employee-missions",
    ),
    path("leaves/", include("apps.leaves.urls")),
    path("absences/", include("apps.absences.urls")),
    path("training/", include("apps.trainings.urls")),
    path("reviews/", include("apps.reviews.urls")),
]
