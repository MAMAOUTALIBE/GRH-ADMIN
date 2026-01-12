from rest_framework import serializers
from .models import CalendarEvent, Report

class CalendarEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = CalendarEvent
        fields = "__all__"

class ReportSerializer(serializers.ModelSerializer):
    file_url = serializers.SerializerMethodField()
    created_by_name = serializers.CharField(source="created_by.get_full_name", read_only=True)

    class Meta:
        model = Report
        fields = ["id", "title", "report_type", "period_start", "period_end", "description", "file_url", "created_at", "created_by_name"]

    def get_file_url(self, obj):
        if obj.file:
            return obj.file.url
        return None
