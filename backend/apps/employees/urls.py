from rest_framework.routers import DefaultRouter

from .views import (
    CountryViewSet,
    CurrencyViewSet,
    DirectionViewSet,
    EmployeeViewSet,
    EmploymentTypeViewSet,
    FunctionViewSet,
    OfficeViewSet,
    SalaryFrequencyViewSet,
    ServiceViewSet,
    SiteViewSet,
    TeamViewSet,
    ContractTypeViewSet,
    LineManagerViewSet,
)

router = DefaultRouter()
router.register("sites", SiteViewSet, basename="site")
router.register("directions", DirectionViewSet, basename="direction")
router.register("services", ServiceViewSet, basename="service")
router.register("functions", FunctionViewSet, basename="function")
router.register("contract-types", ContractTypeViewSet, basename="contracttype")
router.register("teams", TeamViewSet, basename="team")
router.register("offices", OfficeViewSet, basename="office")
router.register("currencies", CurrencyViewSet, basename="currency")
router.register("employment-types", EmploymentTypeViewSet, basename="employmenttype")
router.register("countries", CountryViewSet, basename="country")
router.register("salary-frequencies", SalaryFrequencyViewSet, basename="salaryfrequency")
router.register("line-managers", LineManagerViewSet, basename="linemanager")
router.register("employees", EmployeeViewSet, basename="employee")

urlpatterns = router.urls

