from django.contrib import admin

from .models import (
    Training,
    TrainingCertificate,
    TrainingEnrollment,
    TrainingModule,
    TrainingProvider,
    TrainingType,
)


@admin.register(TrainingType)
class TrainingTypeAdmin(admin.ModelAdmin):
    list_display = ("name", "is_active")
    list_filter = ("is_active",)
    search_fields = ("name",)


@admin.register(TrainingProvider)
class TrainingProviderAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "phone", "is_active")
    list_filter = ("is_active",)
    search_fields = ("name", "email")


@admin.register(TrainingModule)
class TrainingModuleAdmin(admin.ModelAdmin):
    list_display = ("title", "training_type", "provider", "duration_hours", "is_active")
    list_filter = ("training_type", "provider", "is_active")
    search_fields = ("title",)


@admin.register(Training)
class TrainingAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "training_type",
        "provider",
        "module",
        "start_date",
        "end_date",
        "status",
        "capacity",
    )
    list_filter = ("status", "training_type", "provider", "module")
    search_fields = ("title", "description")
    fieldsets = (
        ("Identité", {"fields": ("title", "training_type", "description")}),
        (
            "Détails",
            {"fields": ("provider", "module", "start_date", "end_date", "location", "capacity", "status")},
        ),
    )


@admin.register(TrainingEnrollment)
class TrainingEnrollmentAdmin(admin.ModelAdmin):
    list_display = ("employee", "training", "status", "enrolled_at")
    list_filter = ("status", "training__status")
    search_fields = ("employee__first_name", "employee__last_name", "training__title")


@admin.register(TrainingCertificate)
class TrainingCertificateAdmin(admin.ModelAdmin):
    list_display = ("certificate_number", "enrollment", "status", "issued_at")
    list_filter = ("status",)
    search_fields = ("certificate_number", "enrollment__employee__first_name")
    readonly_fields = ("certificate_number", "issued_at")
