from django.shortcuts import get_object_or_404

from rest_framework import generics, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from apps.employees.models import Employee

from .models import LeaveRequest, LeaveType, Mission
from .serializers import (
    LeaveRequestSerializer,
    LeaveTypeSerializer,
    MissionSerializer,
    EmployeeMissionSerializer,
)
from .utils.attestation import generate_leave_attestation_pdf
from .utils.mission_attestation import generate_mission_attestation_pdf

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


class MissionViewSet(viewsets.ModelViewSet):
    queryset = Mission.objects.select_related("employee").order_by("-start_date")
    serializer_class = MissionSerializer

    @action(detail=True, methods=["post"], url_path="generate-attestation")
    def generate_attestation(self, request, pk=None):
        mission = self.get_object()
        mission = generate_mission_attestation_pdf(mission, force=True)
        serializer = self.get_serializer(mission, context={"request": request})
        return Response(serializer.data)

    @action(detail=True, methods=["get"], url_path="attestation")
    def attestation(self, request, pk=None):
        mission = self.get_object()
        attestation_url = None
        if mission.mission_attestation:
            attestation_url = request.build_absolute_uri(
                mission.mission_attestation.url
            )
        return Response({"attestation_url": attestation_url})


class EmployeeMissionListCreateView(generics.ListCreateAPIView):
    serializer_class = EmployeeMissionSerializer

    def get_queryset(self):
        employee_id = self.kwargs["employee_id"]
        return Mission.objects.filter(employee_id=employee_id).order_by("-start_date")

    def perform_create(self, serializer):
        employee = get_object_or_404(Employee, pk=self.kwargs["employee_id"])
        serializer.save(employee=employee)
