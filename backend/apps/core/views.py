import datetime

from django.db.models import Q
from django.http import JsonResponse
from django.utils import timezone
from django.utils.dateparse import parse_date, parse_datetime
from rest_framework import permissions, viewsets
from rest_framework.exceptions import ValidationError

from .models import CalendarEvent, EventCategory, Report
from .serializers import (
    CalendarEventSerializer,
    EventCategorySerializer,
    ReportSerializer,
)


def _parse_datetime_value(value: str) -> datetime.datetime:
    if not value:
        raise ValueError("Date invalide.")
    parsed = parse_datetime(value)
    if parsed:
        return timezone.make_aware(parsed) if timezone.is_naive(parsed) else parsed
    parsed_date = parse_date(value)
    if parsed_date:
        naive = datetime.datetime.combine(parsed_date, datetime.time.min)
        return timezone.make_aware(naive)
    raise ValueError("Date invalide.")


def health_check(request):
    return JsonResponse({"status": "ok", "version": "0.1.0"})


class EventCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = EventCategory.objects.filter(is_active=True)
    serializer_class = EventCategorySerializer
    permission_classes = [permissions.IsAuthenticated]


class CalendarEventViewSet(viewsets.ModelViewSet):
    queryset = CalendarEvent.objects.select_related("category", "employee").all()
    serializer_class = CalendarEventSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = super().get_queryset()
        start = self.request.query_params.get("start")
        end = self.request.query_params.get("end")
        if not start or not end:
            raise ValidationError("Les paramètres start et end sont obligatoires.")
        try:
            start_dt = _parse_datetime_value(start)
            end_dt = _parse_datetime_value(end)
        except ValueError:
            raise ValidationError("Les dates start/end doivent être au format ISO.")
        window = Q(start__lt=end_dt) & (Q(end__gte=start_dt) | Q(end__isnull=True))
        queryset = queryset.filter(window)
        employee_id = self.request.query_params.get("employee_id")
        if employee_id:
            queryset = queryset.filter(employee_id=employee_id)
        return queryset

    def perform_create(self, serializer):
        serializer.save(
            created_by=self.request.user if self.request.user.is_authenticated else None
        )


class ReportViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Report.objects.all()
    serializer_class = ReportSerializer
    permission_classes = [permissions.AllowAny]
