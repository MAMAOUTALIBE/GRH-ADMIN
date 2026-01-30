from datetime import timedelta

from django.db.models import Sum
from django.utils import timezone
from rest_framework import filters, permissions, status, viewsets
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response

from apps.employees.models import Employee
from .models import (
    Training,
    TrainingCertificate,
    TrainingEnrollment,
    TrainingModule,
    TrainingProvider,
    TrainingType,
)
from .serializers import (
    TrainingCertificateSerializer,
    TrainingEnrollmentSerializer,
    TrainingModuleSerializer,
    TrainingProviderSerializer,
    TrainingSerializer,
    TrainingTypeSerializer,
)
from .utils.certificate import generate_training_certificate_pdf


class TrainingPagination(PageNumberPagination):
    page_size = 25
    page_size_query_param = "page_size"
    max_page_size = 100


class TrainingBaseViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    pagination_class = TrainingPagination
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]


class TrainingTypeViewSet(TrainingBaseViewSet):
    pagination_class = None
    queryset = TrainingType.objects.all()
    serializer_class = TrainingTypeSerializer
    search_fields = ["name", "description"]
    ordering_fields = ["name"]
    ordering = ["name"]


class TrainingProviderViewSet(TrainingBaseViewSet):
    pagination_class = None
    queryset = TrainingProvider.objects.all()
    serializer_class = TrainingProviderSerializer
    search_fields = ["name", "email", "address"]
    ordering_fields = ["name"]
    ordering = ["name"]


class TrainingModuleViewSet(TrainingBaseViewSet):
    queryset = TrainingModule.objects.select_related("training_type", "provider").all()
    serializer_class = TrainingModuleSerializer
    search_fields = ["title", "description", "training_type__name", "provider__name"]
    ordering_fields = ["title", "duration_hours"]
    ordering = ["-title"]


class TrainingViewSet(TrainingBaseViewSet):
    pagination_class = None
    queryset = Training.objects.select_related("training_type", "provider", "module").all()
    serializer_class = TrainingSerializer
    search_fields = ["title", "description", "training_type__name", "provider__name"]
    ordering_fields = ["start_date", "title"]
    ordering = ["-start_date"]

    def get_queryset(self):
        queryset = super().get_queryset()
        params = self.request.query_params
        training_type = params.get("training_type")
        status_param = params.get("status")
        mode_param = params.get("mode")
        if training_type:
            queryset = queryset.filter(training_type_id=training_type)
        if status_param:
            queryset = queryset.filter(status=status_param)
        if mode_param:
            queryset = queryset.filter(mode=mode_param)
        return queryset

    def _resolve_employee(self, request) -> Employee | None:
        employee_param = request.data.get("employee_id") or request.query_params.get("employee_id")
        if not employee_param:
            return None
        try:
            return Employee.objects.get(pk=int(employee_param))
        except (Employee.DoesNotExist, ValueError, TypeError):
            return None

    @action(detail=True, methods=["post"], url_path="certificate/generate")
    def generate_certificate(self, request, pk=None):
        training = self.get_object()
        employee = self._resolve_employee(request)
        if not employee:
            return Response({"detail": "employee_id valide requis."}, status=status.HTTP_400_BAD_REQUEST)
        if training.status != Training.STATUS_DONE:
            return Response({"detail": "La formation doit être terminée pour générer une attestation."}, status=status.HTTP_400_BAD_REQUEST)
        enrollment = TrainingEnrollment.objects.filter(training=training, employee=employee).first()
        if not enrollment:
            return Response({"detail": "L'employé n'est pas inscrit à cette formation."}, status=status.HTTP_404_NOT_FOUND)
        certificate = generate_training_certificate_pdf(
            enrollment=enrollment,
            generated_by=request.user if request.user.is_authenticated else None,
        )
        serializer = TrainingCertificateSerializer(certificate, context={"request": request})
        return Response(serializer.data)

    @action(detail=True, methods=["get"], url_path="certificate")
    def get_certificate(self, request, pk=None):
        training = self.get_object()
        employee = self._resolve_employee(request)
        if not employee:
            return Response({"detail": "employee_id valide requis."}, status=status.HTTP_400_BAD_REQUEST)
        enrollment = TrainingEnrollment.objects.filter(training=training, employee=employee).first()
        if not enrollment or not hasattr(enrollment, "certificate"):
            return Response({"detail": "Aucune attestation trouvée."}, status=status.HTTP_404_NOT_FOUND)
        certificate = enrollment.certificate
        serializer = TrainingCertificateSerializer(certificate, context={"request": request})
        return Response(serializer.data)


class TrainingEnrollmentViewSet(TrainingBaseViewSet):
    queryset = TrainingEnrollment.objects.select_related("training", "employee").all()
    serializer_class = TrainingEnrollmentSerializer
    search_fields = ["employee__first_name", "employee__last_name", "training__title"]
    ordering_fields = ["enrolled_at", "status"]
    ordering = ["-enrolled_at"]

    def get_queryset(self):
        queryset = super().get_queryset()
        params = self.request.query_params
        training_id = params.get("training")
        employee_id = params.get("employee")
        status_param = params.get("status")
        if training_id:
            queryset = queryset.filter(training_id=training_id)
        if employee_id:
            queryset = queryset.filter(employee_id=employee_id)
        if status_param:
            queryset = queryset.filter(status=status_param)
        return queryset


class TrainingCertificateViewSet(TrainingBaseViewSet):
    queryset = TrainingCertificate.objects.select_related("enrollment", "enrollment__employee").all()
    serializer_class = TrainingCertificateSerializer
    search_fields = [
        "certificate_number",
        "enrollment__employee__first_name",
        "enrollment__employee__last_name",
    ]
    ordering_fields = ["issued_at", "status"]
    ordering = ["-issued_at"]

    def get_queryset(self):
        queryset = super().get_queryset()
        params = self.request.query_params
        status_param = params.get("status")
        training_id = params.get("training")
        if status_param:
            queryset = queryset.filter(status=status_param)
        if training_id:
            queryset = queryset.filter(enrollment__training_id=training_id)
        return queryset


@api_view(["GET"])
@permission_classes([permissions.AllowAny])
def training_statuses(request):
    data = [{"value": value, "label": label} for value, label in Training.STATUS_CHOICES]
    return Response(data, status=status.HTTP_200_OK)


@api_view(["GET"])
@permission_classes([permissions.AllowAny])
def training_modes(request):
    data = [{"value": value, "label": label} for value, label in Training.MODE_CHOICES]
    return Response(data, status=status.HTTP_200_OK)


def _resolve_period_bounds(period: str):
    today = timezone.localdate()
    if period == "year":
        start = today.replace(month=1, day=1)
        end = today.replace(month=12, day=31)
    else:
        start = today.replace(day=1)
        next_month = (start + timedelta(days=32)).replace(day=1)
        end = next_month - timedelta(days=1)
    return start, end


@api_view(["GET"])
@permission_classes([permissions.AllowAny])
def training_stats(request):
    period = request.query_params.get("period", "month")
    start_date, end_date = _resolve_period_bounds(period)
    trainings_total = Training.objects.count()
    sessions_active = Training.objects.filter(status=Training.STATUS_ONGOING).count()
    enrollments_in_period = TrainingEnrollment.objects.filter(
        enrolled_at__date__gte=start_date, enrolled_at__date__lte=end_date
    ).count()
    total_enrollments = TrainingEnrollment.objects.count()
    completed_enrollments = TrainingEnrollment.objects.filter(status=TrainingEnrollment.STATUS_COMPLETED).count()
    completion_rate = (
        round((completed_enrollments / total_enrollments) * 100, 2) if total_enrollments else 0
    )
    certificates_generated = TrainingCertificate.objects.count()
    budget_sum = (
        Training.objects.filter(start_date__gte=start_date, start_date__lte=end_date)
        .aggregate(total=Sum("cost"))["total"]
        or 0
    )
    return Response(
        {
            "formations_total": trainings_total,
            "sessions_active": sessions_active,
            "enrollments_month": enrollments_in_period,
            "completion_rate": completion_rate,
            "certificates_generated": certificates_generated,
            "budget_used": float(budget_sum),
            "currency": "XOF",
            "period_start": start_date,
            "period_end": end_date,
        }
    )
