from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import (
    CountryViewSet,
    CurrencyViewSet,
    DirectionViewSet,
    DocumentRHViewSet,
    EmployeeDocumentListCreateView,
    EmployeeViewSet,
    EmploymentTypeViewSet,
    FunctionViewSet,
    LeaveDocumentListView,
    OfficeViewSet,
    ReviewDocumentListView,
    SalaryFrequencyViewSet,
    ServiceViewSet,
    SiteViewSet,
    TeamViewSet,
    TrainingDocumentListView,
    ContractTypeViewSet,
    LineManagerViewSet,
    DocumentDownloadView,
)

router = DefaultRouter()
router.register("sites", SiteViewSet, basename="site")
router.register("directions", DirectionViewSet, basename="direction")
router.register("services", ServiceViewSet, basename="service")
router.register("functions", FunctionViewSet, basename="function")
router.register("fonctions", FunctionViewSet, basename="fonction")
router.register("contract-types", ContractTypeViewSet, basename="contracttype")
router.register("types-contrat", ContractTypeViewSet, basename="typecontrat")
router.register("teams", TeamViewSet, basename="team")
router.register("offices", OfficeViewSet, basename="office")
router.register("currencies", CurrencyViewSet, basename="currency")
router.register("employment-types", EmploymentTypeViewSet, basename="employmenttype")
router.register("countries", CountryViewSet, basename="country")
router.register("salary-frequencies", SalaryFrequencyViewSet, basename="salaryfrequency")
router.register("line-managers", LineManagerViewSet, basename="linemanager")
router.register("employees", EmployeeViewSet, basename="employee")
router.register("documents", DocumentRHViewSet, basename="document")

urlpatterns = router.urls

urlpatterns += [
    path(
        "employees/<int:employee_id>/documents/",
        EmployeeDocumentListCreateView.as_view(),
        name="employee-documents",
    ),
    path(
        "leaves/<int:leave_id>/documents/",
        LeaveDocumentListView.as_view(),
        name="leave-documents",
    ),
    path(
        "trainings/<int:training_id>/documents/",
        TrainingDocumentListView.as_view(),
        name="training-documents",
    ),
    path(
        "reviews/<int:review_id>/documents/",
        ReviewDocumentListView.as_view(),
        name="review-documents",
    ),
    path(
        "documents/<int:pk>/download/",
        DocumentDownloadView.as_view(),
        name="document-download",
    ),
]
