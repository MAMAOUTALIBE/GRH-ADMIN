from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from apps.employees.models import Employee
from .models import Training, TrainingCertificate, TrainingType
from .serializers import (
    TrainingCertificateSerializer,
    TrainingSerializer,
    TrainingTypeSerializer,
)
from .utils.certificate import generate_training_certificate_pdf


class TrainingTypeViewSet(viewsets.ModelViewSet):
    queryset = TrainingType.objects.all()
    serializer_class = TrainingTypeSerializer


class TrainingViewSet(viewsets.ModelViewSet):
    queryset = Training.objects.all()
    serializer_class = TrainingSerializer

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
            return Response(
                {"detail": "employee_id valide requis."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        if not training.employees.filter(pk=employee.pk).exists():
            return Response(
                {"detail": "L'employé n'est pas inscrit à cette formation."},
                status=status.HTTP_403_FORBIDDEN,
            )
        if training.status != "Completed":
            return Response(
                {"detail": "La formation doit être terminée pour générer une attestation."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        certificate = generate_training_certificate_pdf(
            training,
            employee,
            generated_by=request.user if request.user.is_authenticated else None,
        )
        serializer = TrainingCertificateSerializer(certificate, context={"request": request})
        return Response(serializer.data)

    @action(detail=True, methods=["get"], url_path="certificate")
    def get_certificate(self, request, pk=None):
        training = self.get_object()
        employee = self._resolve_employee(request)
        if not employee:
            return Response(
                {"detail": "employee_id valide requis."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        certificate = TrainingCertificate.objects.filter(training=training, employee=employee).first()
        if not certificate:
            return Response(
                {"detail": "Aucune attestation trouvée."},
                status=status.HTTP_404_NOT_FOUND,
            )
        serializer = TrainingCertificateSerializer(certificate, context={"request": request})
        return Response(serializer.data)
