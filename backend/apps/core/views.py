from django.http import JsonResponse
from rest_framework import viewsets, permissions
from .models import CalendarEvent, Report
from .serializers import CalendarEventSerializer, ReportSerializer


def health_check(request):
    return JsonResponse({"status": "ok", "version": "0.1.0"})


class CalendarEventViewSet(viewsets.ModelViewSet):
    queryset = CalendarEvent.objects.filter(is_active=True)
    serializer_class = CalendarEventSerializer
    permission_classes = [permissions.AllowAny]


class ReportViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Report.objects.all()
    serializer_class = ReportSerializer
    permission_classes = [permissions.AllowAny]
