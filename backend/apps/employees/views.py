import os

from django.http import FileResponse, Http404
from django.shortcuts import get_object_or_404
from rest_framework import generics, permissions, viewsets

from .models import (
    Country,
    Currency,
    Direction,
    DocumentRH,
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
    DocumentRHSerializer,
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

    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    queryset = (
        Employee.objects.select_related(
            "site",
            "direction",
            "service",
            "function",
            "contract_type",
            "employment_type",
            "line_manager",
            "office",
            "salary_currency",
            "salary_frequency",
        )
        .prefetch_related(
            "payroll_info",
            "payroll_info__currency",
            "payroll_info__frequency",
        )
        .all()
    )
    serializer_class = EmployeeSerializer


class DocumentRHViewSet(viewsets.ModelViewSet):
    """CRUD complet pour les documents RH."""

    queryset = DocumentRH.all_objects.order_by("-created_at")
    serializer_class = DocumentRHSerializer
    permission_classes = [permissions.IsAdminUser]

    def perform_destroy(self, instance):
        instance.soft_delete()

    def get_queryset(self):
        return DocumentRH.all_objects.select_related(
            "employee", "leave", "training", "review", "created_by"
        ).order_by("-created_at")

    def perform_create(self, serializer):
        serializer.save(
            created_by=self.request.user if self.request.user.is_authenticated else None
        )


class EmployeeDocumentListCreateView(generics.ListCreateAPIView):
    """Liste et téléversement de documents pour un employé."""

    serializer_class = DocumentRHSerializer
    permission_classes = [permissions.IsAdminUser]

    def get_queryset(self):
        employee_id = self.kwargs["employee_id"]
        return DocumentRH.objects.filter(employee_id=employee_id).order_by("-created_at")

    def perform_create(self, serializer):
        employee_id = self.kwargs["employee_id"]
        employee = get_object_or_404(Employee, pk=employee_id)
        serializer.save(
            employee=employee,
            source=DocumentRH.Source.UPLOAD_ADMIN,
            created_by=self.request.user if self.request.user.is_authenticated else None,
        )


class LeaveDocumentListView(generics.ListAPIView):
    serializer_class = DocumentRHSerializer
    permission_classes = [permissions.IsAdminUser]

    def get_queryset(self):
        leave_id = self.kwargs["leave_id"]
        return DocumentRH.objects.filter(leave_id=leave_id).order_by("-created_at")


class TrainingDocumentListView(generics.ListAPIView):
    serializer_class = DocumentRHSerializer
    permission_classes = [permissions.IsAdminUser]

    def get_queryset(self):
        training_id = self.kwargs["training_id"]
        return DocumentRH.objects.filter(training_id=training_id).order_by("-created_at")


class ReviewDocumentListView(generics.ListAPIView):
    serializer_class = DocumentRHSerializer
    permission_classes = [permissions.IsAdminUser]

    def get_queryset(self):
        review_id = self.kwargs["review_id"]
        return DocumentRH.objects.filter(review_id=review_id).order_by("-created_at")


class DocumentDownloadView(generics.GenericAPIView):
    """Retourne un fichier document en stream avec authentification."""

    queryset = DocumentRH.objects.select_related("employee")
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, pk, *args, **kwargs):
        document = self.get_object()
        if not document.file:
            raise Http404("Le fichier du document est introuvable.")

        file_handle = document.file.open("rb")
        filename = os.path.basename(document.file.name)
        response = FileResponse(
            file_handle,
            content_type="application/octet-stream",
            as_attachment=False,
        )
        response["Content-Length"] = document.file.size
        response["Content-Disposition"] = f'inline; filename="{filename}"'
        return response
