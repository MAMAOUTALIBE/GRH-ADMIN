from django.contrib import admin
from .models import (
    Training,
    TrainingType,
    TrainingParticipant,
    TrainingCertificate,
)


@admin.register(TrainingType)
class TrainingTypeAdmin(admin.ModelAdmin):
    list_display = ("name", "description", "status", "created_at")
    search_fields = ("name",)


class TrainingParticipantInline(admin.TabularInline):
    model = TrainingParticipant
    extra = 1
    autocomplete_fields = ["employee"]


@admin.register(Training)
class TrainingAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "training_type",
        "start_date",
        "duration",
        "mode",
        "status",
        "cost",
    )
    list_filter = ("status", "mode", "training_type", "start_date")
    search_fields = (
        "title",
        "trainer",
        "provider",
        "training_type__name",
    )
    inlines = [TrainingParticipantInline]
    fieldsets = (
        ("Informations générales", {
            "fields": ("title", "training_type", "description")
        }),
        ("Détails logistiques", {
            "fields": ("mode", "trainer", "provider", "start_date", "end_date", "duration")
        }),
        ("Finances", {
            "fields": ("cost", "currency")
        }),
        ("Statut", {
            "fields": ("status",)
        }),
    )


@admin.register(TrainingCertificate)
class TrainingCertificateAdmin(admin.ModelAdmin):
    list_display = ("training", "employee", "generated_at", "generated_by")
    list_filter = ("generated_at", "training__status")
    search_fields = ("training__title", "employee__first_name", "employee__last_name")
    readonly_fields = ("generated_at",)
