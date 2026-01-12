from django.contrib import admin

from .models import AbsenceRecord


@admin.register(AbsenceRecord)
class AbsenceRecordAdmin(admin.ModelAdmin):
    list_display = ("employee", "date", "is_excused")
    list_filter = ("is_excused",)
    search_fields = ("employee__first_name", "employee__last_name", "note")
