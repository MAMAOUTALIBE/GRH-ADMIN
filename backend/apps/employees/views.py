from rest_framework import viewsets

from .models import (
    Country,
    Currency,
    Direction,
    Employee,
    EmploymentType,
    Function,
    Office,
    SalaryFrequency,
    Service,
    Site,
    Team,
    ContractType,
    LineManager,
)
from .serializers import (
    CountrySerializer,
    CurrencySerializer,
    DirectionSerializer,
    EmployeeSerializer,
    EmploymentTypeSerializer,
    FunctionSerializer,
    OfficeSerializer,
    SalaryFrequencySerializer,
    ServiceSerializer,
    SiteSerializer,
    TeamSerializer,
    ContractTypeSerializer,
    LineManagerSerializer,
)


class SiteViewSet(viewsets.ModelViewSet):
    """CRUD pour les sites géographiques ou opérationnels."""

    queryset = Site.objects.all().order_by("name")
    serializer_class = SiteSerializer


class DirectionViewSet(viewsets.ModelViewSet):
    """Directions (ex : direction financière) rattachées à un site."""

    queryset = Direction.objects.select_related("site").all()
    serializer_class = DirectionSerializer


class ServiceViewSet(viewsets.ModelViewSet):
    """Services (équipes) qui vivent sous une direction."""

    queryset = Service.objects.select_related("direction", "direction__site").all()
    serializer_class = ServiceSerializer


class FunctionViewSet(viewsets.ModelViewSet):
    """Fonctions opérationnelles ou administratives."""

    queryset = Function.objects.all()
    serializer_class = FunctionSerializer


class ContractTypeViewSet(viewsets.ModelViewSet):
    """Types de contrat (CDI, CDD, stage...) utilisés par les employés."""

    queryset = ContractType.objects.all()
    serializer_class = ContractTypeSerializer


class TeamViewSet(viewsets.ModelViewSet):
    """Équipes affichées sur le formulaire employé."""

    queryset = Team.objects.order_by("order", "name").all()
    serializer_class = TeamSerializer


class OfficeViewSet(viewsets.ModelViewSet):
    """Bureaux paramétrables."""

    queryset = Office.objects.order_by("order", "name").all()
    serializer_class = OfficeSerializer


class CurrencyViewSet(viewsets.ModelViewSet):
    """Devise disponible pour les fiches de paie."""

    queryset = Currency.objects.order_by("order", "name").all()
    serializer_class = CurrencySerializer


class EmploymentTypeViewSet(viewsets.ModelViewSet):
    """Types d’emploi (Permanent, Intérim, etc.)."""

    queryset = EmploymentType.objects.order_by("order", "name").all()
    serializer_class = EmploymentTypeSerializer


class CountryViewSet(viewsets.ModelViewSet):
    """Pays d’emploi."""

    queryset = Country.objects.order_by("order", "name").all()
    serializer_class = CountrySerializer


class SalaryFrequencyViewSet(viewsets.ModelViewSet):
    """Fréquences pour la paie."""

    queryset = SalaryFrequency.objects.order_by("order", "name").all()
    serializer_class = SalaryFrequencySerializer


class LineManagerViewSet(viewsets.ModelViewSet):
    """Responsables hiérarchiques configurables."""

    queryset = LineManager.objects.order_by("order", "name").all()
    serializer_class = LineManagerSerializer


class EmployeeViewSet(viewsets.ModelViewSet):
    """CRUD des employés avec leurs rattachements RH."""

    queryset = Employee.objects.select_related(
        "site", "direction", "service", "function", "contract_type"
    ).all()
    serializer_class = EmployeeSerializer

