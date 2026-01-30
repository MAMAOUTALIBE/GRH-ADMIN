from rest_framework import serializers
from .models import LeaveRequest, LeaveType, Mission
from apps.employees.serializers import EmployeeSerializer


class LeaveTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = LeaveType
        fields = "__all__"


class LeaveRequestSerializer(serializers.ModelSerializer):
    employee_details = EmployeeSerializer(source="employee", read_only=True)
    leave_type_details = LeaveTypeSerializer(source="leave_type", read_only=True)
    duration = serializers.SerializerMethodField()
    attestation_url = serializers.SerializerMethodField()
    attestation_generated_at = serializers.DateTimeField(
        source="attestation.generated_at", read_only=True
    )
    attestation_status = serializers.CharField(
        source="attestation.status", read_only=True
    )

    class Meta:
        model = LeaveRequest
        fields = "__all__"

    def get_duration(self, obj):
        if obj.start_date and obj.end_date:
            return (obj.end_date - obj.start_date).days + 1
        return 0

    def get_attestation_url(self, obj):
        attestation = getattr(obj, "attestation", None)
        if not attestation or not attestation.file:
            return None
        url = attestation.file.url
        request = self.context.get("request")
        if request:
            return request.build_absolute_uri(url)
        return url


class MissionSerializer(serializers.ModelSerializer):
    employee_details = EmployeeSerializer(source="employee", read_only=True)
    duration = serializers.SerializerMethodField()
    attestation_url = serializers.SerializerMethodField()
    attestation_status = serializers.CharField(
        source="mission_attestation_status", read_only=True
    )
    attestation_generated_at = serializers.DateTimeField(
        source="mission_attestation_generated_at", read_only=True
    )
    attestation_error = serializers.CharField(
        source="mission_attestation_error_message", read_only=True
    )

    class Meta:
        model = Mission
        fields = "__all__"

    def get_duration(self, obj):
        if obj.start_date and obj.end_date:
            return (obj.end_date - obj.start_date).days + 1
        return 0

    def get_attestation_url(self, obj):
        if not obj.mission_attestation:
            return None
        url = obj.mission_attestation.url
        request = self.context.get("request")
        if request:
            return request.build_absolute_uri(url)
        return url


class EmployeeMissionSerializer(MissionSerializer):
    class Meta(MissionSerializer.Meta):
        read_only_fields = ["employee"]
