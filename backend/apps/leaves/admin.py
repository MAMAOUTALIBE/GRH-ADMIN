from django.contrib import admin

from .models import LeaveRequest, LeaveType, Mission


@admin.register(LeaveType)
class LeaveTypeAdmin(admin.ModelAdmin):
    list_display = ("name",)


@admin.register(LeaveRequest)
class LeaveRequestAdmin(admin.ModelAdmin):
    list_display = ("employee", "leave_type", "start_date", "end_date", "approved")
    list_filter = ("approved", "leave_type")
    search_fields = ("employee__first_name", "employee__last_name", "reason")


@admin.register(Mission)
class MissionAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "employee",
        "mission_type",
        "start_date",
        "end_date",
        "status",
        "mission_attestation_status",
    )
    list_filter = (
        "status",
        "mission_attestation_status",
        "mission_type",
        "employee",
    )
    search_fields = ("title", "description", "employee__first_name", "employee__last_name")
