from django.contrib import admin
from django.utils.html import format_html
from .models import CalendarEvent, Report

@admin.register(CalendarEvent)
class CalendarEventAdmin(admin.ModelAdmin):
    list_display = ("title", "event_type", "start_date", "end_date", "employee", "is_active")
    list_filter = ("event_type", "start_date", "is_active")
    search_fields = ("title", "description")
    date_hierarchy = "start_date"
    list_per_page = 20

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
