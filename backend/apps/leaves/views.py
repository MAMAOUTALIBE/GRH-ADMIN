from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import LeaveRequest, LeaveType
from .serializers import LeaveRequestSerializer, LeaveTypeSerializer
from .utils.attestation import generate_leave_attestation_pdf

class LeaveTypeViewSet(viewsets.ModelViewSet):
    queryset = LeaveType.objects.all()
    serializer_class = LeaveTypeSerializer

class LeaveRequestViewSet(viewsets.ModelViewSet):
    queryset = (
        LeaveRequest.objects.select_related("employee", "leave_type", "attestation")
        .all()
        .order_by("-start_date")
    )
    serializer_class = LeaveRequestSerializer

    @action(detail=True, methods=["post"], url_path="attestation/generate")
    def generate_attestation(self, request, pk=None):
        leave = self.get_object()
        attestation = generate_leave_attestation_pdf(leave, force=True)
        file_url = attestation.file.url if attestation.file else None
        if file_url:
            file_url = request.build_absolute_uri(file_url)
        data = {
            "attestation_url": file_url,
            "attestation_generated_at": attestation.generated_at,
            "attestation_status": attestation.status,
        }
        return Response(data)
