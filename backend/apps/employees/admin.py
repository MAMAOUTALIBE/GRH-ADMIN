from django.contrib import admin
from django.utils import timezone
from django.utils.translation import gettext_lazy as _
from django.urls import reverse
from django.utils.html import format_html
from urllib.parse import urlencode

from apps.leaves.models import LeaveRequest
from .models import (
    Country,
    Currency,
    Direction,
    DocumentRH,
    Employee,
    EmployeePayroll,
    EmployeeReview,
    EmploymentType,
    Function,
    ContractType,
    Office,
    SalaryFrequency,
    Service,
    Site,
    Team,
)


class DocumentRHInline(admin.TabularInline):
    model = DocumentRH
    extra = 1
    classes = ("collapse",)
    verbose_name = "Document"
    verbose_name_plural = "Documents"
    fields = (
        "title",
        "type_document",
        "date_document",
        "description",
        "file",
        "source",
        "is_active",
        "is_deleted",
    )
    readonly_fields = ("source", "is_deleted")


class EmployeePayrollInline(admin.StackedInline):
    model = EmployeePayroll
    extra = 0
    verbose_name = "Info Salaire / Paie"
    verbose_name_plural = "Paie & Salaire"


class EmployeeReviewInline(admin.StackedInline):
    model = EmployeeReview
    fk_name = "employee"
    extra = 0
    classes = ("collapse",)
    verbose_name = "Évaluation"
    verbose_name_plural = "Évaluations"


class EmployeeLeaveLegacyInline(admin.TabularInline):
    model = LeaveRequest
    fk_name = "employee"
    extra = 0
    fields = ("leave_type", "start_date", "end_date", "reason", "approved")
    readonly_fields = ("leave_type", "start_date", "end_date", "reason", "approved")
    can_delete = False
    verbose_name = "Historique des congés"
    verbose_name_plural = "Congés (Historique)"

    def has_add_permission(self, request, obj=None):
        return False


@admin.register(Employee)
class EmployeeAdmin(admin.ModelAdmin):
    list_display = (
        "matricule",
        "full_name",
        "job_title",
        "function",
        "manager",
        "team",
        "status",
    )
    list_filter = (
        "status",
        "site",
        "direction",
        "team",
        "contract_type",
        "gender",
        "employment_type",
        "office",
        "salary_frequency",
    )
    search_fields = ("matricule", "first_name", "last_name", "email")
    
    inlines = [
        DocumentRHInline,
        EmployeePayrollInline, 
        EmployeeLeaveLegacyInline,
        EmployeeReviewInline
    ]

    fieldsets = (
        (_("1️⃣ EMPLOI"), {
            "fields": (
                ("job_title", "function"),
                ("contract_type", "employment_type"),
                ("status", "line_manager"),
                ("hire_date", "contract_end_date"),
                ("manager", "team"),
                ("office", "site"),
                ("direction", "service"),
                "working_days",
            ),
            "description": "Poste, contrat, rattachements et hiérarchie."
        }),
        (_("2️⃣ COORDONNÉES"), {
            "fields": (
                ("first_name", "last_name"),
                ("matricule", "gender"),
                ("birth_date", "nationality"),
                ("email", "phone"),
                ("address", "country_of_employment"),
                "photo",
            ),
            "description": "Identité et coordonnées de l'employé."
        }),
        (_("3️⃣ PAIE"), {
            "fields": (
                ("salary_amount", "salary_currency"),
                "salary_frequency",
            ),
            "description": "Montant, devise et fréquence de paie.",
            "classes": ("collapse",),
        }),
        (_("7️⃣ PARAMÈTRES"), {
            "fields": (
                "is_visible",
                ("created_at", "updated_at"),
            ),
            "classes": ("collapse",),
        }),
    )
    readonly_fields = ("created_at", "updated_at")

    def get_queryset(self, request):
        return super().get_queryset(request).select_related(
            "function", "team", "manager", "contract_type"
        )

    def save_model(self, request, obj, form, change):
        if not obj.created_at:
            obj.created_at = timezone.now().date()
        super().save_model(request, obj, form, change)


@admin.register(DocumentRH)
class DocumentRHAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "type_document",
        "employee",
        "leave",
        "training",
        "review",
        "date_document",
        "source",
        "is_active",
        "is_deleted",
        "created_at",
    )
    list_filter = (
        "type_document",
        "source",
        "is_active",
        "is_deleted",
        ("created_at", admin.DateFieldListFilter),
        "employee__team",
        "employee__office",
    )
    search_fields = (
        "title",
        "employee__first_name",
        "employee__last_name",
        "employee__matricule",
    )
    readonly_fields = (
        "source",
        "is_deleted",
        "created_by",
        "created_at",
        "updated_at",
    )
    fieldsets = (
        (
            "Informations générales",
            {
                "fields": (
                    "title",
                    "type_document",
                    "description",
                    "date_document",
                    "file",
                ),
                "description": "Décrivez le document et ajoutez le fichier.",
            },
        ),
        (
            "Relations RH",
            {
                "fields": (
                    "employee",
                    "leave",
                    "training",
                    "review",
                    "is_global_document",
                ),
                "classes": ("collapse",),
            },
        ),
        (
            "Suivi système",
            {
                "fields": (
                    "source",
                    "is_active",
                    "is_deleted",
                    "created_by",
                    "created_at",
                    "updated_at",
                ),
                "classes": ("collapse",),
            },
        ),
    )
    ordering = ("-created_at",)
    actions = ["mark_as_archived", "restore_documents", "hard_delete_documents"]

    def get_queryset(self, request):
        return DocumentRH.all_objects.select_related(
            "employee", "leave", "training", "review", "created_by"
        )

    def mark_as_archived(self, request, queryset):
        updated = queryset.update(is_active=False, updated_at=timezone.now())
        self.message_user(request, f"{updated} document(s) archivés.")

    mark_as_archived.short_description = "Marquer comme archivé"

    def restore_documents(self, request, queryset):
        updated = queryset.update(
            is_active=True, is_deleted=False, updated_at=timezone.now()
        )
        self.message_user(request, f"{updated} document(s) restaurés.")

    restore_documents.short_description = "Restaurer les documents"

    def hard_delete_documents(self, request, queryset):
        count = 0
        for doc in queryset:
            doc.hard_delete()
            count += 1
        self.message_user(request, f"{count} document(s) supprimés définitivement.")

    hard_delete_documents.short_description = "Supprimer définitivement"



@admin.register(Function)
class FunctionAdmin(admin.ModelAdmin):
    list_display = ("title",)
    search_fields = ("title",)


@admin.register(ContractType)
class ContractTypeAdmin(admin.ModelAdmin):
    list_display = ("name", "duration_months")


@admin.register(Team)
class TeamAdmin(admin.ModelAdmin):
    list_display = ("name", "member_summary", "member_link", "is_active", "order")
    list_filter = ("is_active",)
    search_fields = ("name", "code")
    ordering = ("order", "name")

    @admin.display(description="Nombre de membres")
    def member_summary(self, obj):
        return f"{obj.employees.count()} membre(s)"

    @admin.display(description="Membres")
    def member_link(self, obj):
        count = obj.employees.count()
        if count == 0:
            return "Aucun membre"
        url = (
            reverse("admin:employees_employee_changelist")
            + "?"
            + urlencode({"team__id__exact": obj.id})
        )
        return format_html(
            '<a href="{}">Voir {} membre{}</a>',
            url,
            count,
            "s" if count > 1 else "",
        )

@admin.register(Office)
class OfficeAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "is_active", "order")
    list_filter = ("is_active",)
    search_fields = ("name", "code")
    ordering = ("order", "name")


@admin.register(EmploymentType)
class EmploymentTypeAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "is_active", "order")
    list_filter = ("is_active",)
    search_fields = ("name", "code")
    ordering = ("order", "name")


@admin.register(Currency)
class CurrencyAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "is_active", "order")
    list_filter = ("is_active",)
    search_fields = ("name", "code")
    ordering = ("order", "name")


@admin.register(Country)
class CountryAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "is_active", "order")
    list_filter = ("is_active",)
    search_fields = ("name", "code")
    ordering = ("order", "name")


@admin.register(SalaryFrequency)
class SalaryFrequencyAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "is_active", "order")
    list_filter = ("is_active",)
    search_fields = ("name", "code")
    ordering = ("order", "name")


@admin.register(Site)
class SiteAdmin(admin.ModelAdmin):
    list_display = ("name", "reference_code", "location")
    search_fields = ("name", "reference_code", "location")


@admin.register(Direction)
class DirectionAdmin(admin.ModelAdmin):
    list_display = ("name", "site")
    list_filter = ("site",)
    search_fields = ("name",)


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ("name", "direction")
    list_filter = ("direction",)
    search_fields = ("name",)
