from django.contrib import admin
from django.utils.html import format_html

from .models import (
    CallLog,
    CalendarEvent,
    ChatMessage,
    ChatThread,
    Contact,
    EventCategory,
    MessageRead,
    Report,
)


@admin.action(description="Activer les catégories sélectionnées")
def activate_categories(modeladmin, request, queryset):
    queryset.update(is_active=True)


@admin.action(description="Désactiver les catégories sélectionnées")
def deactivate_categories(modeladmin, request, queryset):
    queryset.update(is_active=False)


@admin.register(EventCategory)
class EventCategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "color_badge", "is_active", "created_at")
    list_filter = ("is_active",)
    search_fields = ("name",)
    actions = [activate_categories, deactivate_categories]
    fieldsets = (
        ("Informations", {"fields": ("name", "color")}),
        ("Statut", {"fields": ("is_active",)}),
    )

    @admin.display(description="Couleur")
    def color_badge(self, obj):
        return format_html(
            "<span style='display:inline-flex;align-items:center;gap:4px;'>"
            "<span style='width:16px;height:16px;border-radius:50%;background:{};display:inline-block;'></span>"
            "<span>{}</span></span>",
            obj.color,
            obj.color,
        )


@admin.register(CalendarEvent)
class CalendarEventAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "start", "end", "status", "all_day", "owner")
    list_filter = ("category", "status", "all_day", "owner")
    search_fields = (
        "title",
        "description",
        "location",
        "employee__first_name",
        "employee__last_name",
        "owner__first_name",
        "owner__last_name",
    )
    date_hierarchy = "start"
    filter_horizontal = ("attendees",)
    fieldsets = (
        (
            "Informations",
            {
                "fields": (
                    "title",
                    "category",
                    "description",
                    "location",
                    "color",
                )
            },
        ),
        ("Dates", {"fields": ("start", "end", "all_day")}),
        (
            "Participants",
            {"fields": ("owner", "attendees", "employee", "status")},
        ),
        ("Meta", {"fields": ("created_at", "updated_at")}),
    )
    readonly_fields = ("created_at", "updated_at")

    def save_model(self, request, obj, form, change):
        if not obj.owner:
            obj.owner = request.user
        super().save_model(request, obj, form, change)


@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
    list_display = ("title", "report_type", "period_start", "period_end", "created_at", "download_link")
    list_filter = ("report_type", "created_at")
    search_fields = ("title", "description")
    readonly_fields = ("created_at", "created_by")

    def download_link(self, obj):
        if obj.file:
            return format_html("<a href='{}' target='_blank'>📥 Télécharger</a>", obj.file.url)
        return "-"

    download_link.short_description = "Fichier"

    def save_model(self, request, obj, form, change):
        if not obj.pk:
            obj.created_by = request.user
        super().save_model(request, obj, form, change)


@admin.register(ChatThread)
class ChatThreadAdmin(admin.ModelAdmin):
    list_display = ("title", "is_group", "participants_list", "last_message_at")
    list_filter = ("is_group",)
    search_fields = ("title", "participants__first_name", "participants__last_name")
    ordering = ("-last_message_at",)
    filter_horizontal = ("participants",)

    def participants_list(self, obj):
        return ", ".join(
            filter(
                None,
                [
                    f"{participant.first_name} {participant.last_name}".strip()
                    or participant.username
                    for participant in obj.participants.all()
                ],
            )
        )


@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):
    list_display = ("thread", "sender", "created_at", "body_snippet")
    search_fields = ("body", "sender__first_name", "sender__last_name")
    readonly_fields = ("created_at", "edited_at")

    def body_snippet(self, obj):
        return (obj.body or "")[:60]


@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "phone", "owner", "created_at")
    list_filter = ("owner",)
    search_fields = ("name", "email", "phone")
    readonly_fields = ("created_at",)


@admin.register(CallLog)
class CallLogAdmin(admin.ModelAdmin):
    list_display = (
        "contact_name",
        "phone_number",
        "direction",
        "status",
        "started_at",
        "duration_seconds",
        "owner",
    )
    list_filter = ("direction", "status", "owner", "started_at")
    search_fields = (
        "contact__name",
        "phone_number",
        "notes",
        "owner__first_name",
        "owner__last_name",
    )
    raw_id_fields = ("contact",)
    readonly_fields = ("created_at", "updated_at")
    fieldsets = (
        (
            "Informations",
            {
                "fields": (
                    "contact",
                    "phone_number",
                    "direction",
                    "status",
                    "started_at",
                    "duration_seconds",
                    "notes",
                )
            },
        ),
        ("Meta", {"fields": ("owner", "created_at", "updated_at")}),
    )

    def contact_name(self, obj):
        return obj.contact.name if obj.contact else "—"

    contact_name.short_description = "Contact"


@admin.register(MessageRead)
class MessageReadAdmin(admin.ModelAdmin):
    list_display = ("message", "user", "read_at")
    search_fields = ("user__first_name", "user__last_name")
