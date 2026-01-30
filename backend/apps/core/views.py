import datetime
from decimal import Decimal

from django.db.models import (
    Q,
    Count,
    Sum,
    Avg,
    Case,
    When,
    Value,
    DecimalField,
    F,
)
from django.db.models.functions import TruncMonth
from django.http import JsonResponse
from django.utils import timezone
from django.utils.dateparse import parse_date, parse_datetime
from rest_framework import mixins, permissions, status, viewsets, filters
from rest_framework.decorators import action
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import (
    CallLog,
    CalendarEvent,
    ChatMessage,
    ChatThread,
    Contact,
    EventCategory,
    MessageRead,
    Report,
    Theme,
)
from .serializers import (
    CallLogSerializer,
    CalendarEventSerializer,
    ChatMessageSerializer,
    ChatThreadSerializer,
    ContactSerializer,
    EventCategorySerializer,
    ReportSerializer,
    ThemeSerializer,
)
from apps.employees.models import Employee, EmployeePayroll, Site
from apps.leaves.models import LeaveRequest, Mission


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


def _apply_call_filters(queryset, request):
    params = request.query_params
    start = params.get("from")
    end = params.get("to")
    if start:
        try:
            queryset = queryset.filter(started_at__gte=_parse_datetime_value(start))
        except ValueError:
            pass
    if end:
        try:
            queryset = queryset.filter(started_at__lte=_parse_datetime_value(end))
        except ValueError:
            pass

    status = params.get("status")
    if status:
        queryset = queryset.filter(status=status)

    direction = params.get("direction")
    if direction:
        queryset = queryset.filter(direction=direction)

    search = params.get("search")
    if search:
        queryset = queryset.filter(
            Q(contact__name__icontains=search) | Q(phone_number__icontains=search)
        )
    return queryset


def health_check(request):
    return JsonResponse({"status": "ok", "version": "0.1.0"})


class EventCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = EventCategory.objects.filter(is_active=True)
    serializer_class = EventCategorySerializer
    permission_classes = [permissions.AllowAny]


class CalendarEventViewSet(viewsets.ModelViewSet):
    queryset = CalendarEvent.objects.select_related("category", "owner").prefetch_related(
        "attendees"
    ).all()
    serializer_class = CalendarEventSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = super().get_queryset()
        if self.action == "list":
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

        # Allow access to all events for now, or filter if authenticated
        if self.request.user.is_authenticated and not self.request.user.is_staff:
             queryset = queryset.filter(owner=self.request.user)
        return queryset

    def perform_create(self, serializer):
        user = self.request.user if self.request.user.is_authenticated else None
        serializer.save(owner=user)


class ContactViewSet(viewsets.ModelViewSet):
    queryset = Contact.objects.select_related("owner").all()
    serializer_class = ContactSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ("name", "email", "phone")
    ordering_fields = ("name", "created_at")
    ordering = ("name",)

    def get_queryset(self):
        queryset = super().get_queryset()
        user = self.request.user
        if user.is_authenticated and not user.is_staff:
            queryset = queryset.filter(owner=user)
        return queryset

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class CallLogViewSet(viewsets.ModelViewSet):
    queryset = CallLog.objects.select_related("contact").all()
    serializer_class = CallLogSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = super().get_queryset()
        user = self.request.user
        if user.is_authenticated and not user.is_staff:
            queryset = queryset.filter(owner=user)
        queryset = _apply_call_filters(queryset, self.request)
        ordering = self.request.query_params.get("ordering")
        allowed_orderings = {
            "started_at",
            "-started_at",
            "duration_seconds",
            "-duration_seconds",
            "created_at",
            "-created_at",
        }
        if ordering in allowed_orderings:
            queryset = queryset.order_by(ordering)
        else:
            queryset = queryset.order_by("-started_at")
        return queryset

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class CallStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        queryset = CallLog.objects.all()
        user = request.user
        if user.is_authenticated and not user.is_staff:
            queryset = queryset.filter(owner=user)
        queryset = _apply_call_filters(queryset, request)
        base = queryset
        total = base.count()
        incoming = base.filter(direction=CallLog.DIRECTION_INCOMING).count()
        outgoing = base.filter(direction=CallLog.DIRECTION_OUTGOING).count()
        missed = base.filter(status=CallLog.STATUS_MISSED).count()
        completed = base.filter(status=CallLog.STATUS_COMPLETED).count()
        avg_duration = base.aggregate(avg=Avg("duration_seconds"))["avg"]
        avg_duration_value = int(avg_duration) if avg_duration is not None else 0
        return Response(
            {
                "total": total,
                "incoming": incoming,
                "outgoing": outgoing,
                "missed": missed,
                "completed": completed,
                "averageDurationSeconds": avg_duration_value,
            }
        )


class ChatThreadViewSet(viewsets.ModelViewSet):
    queryset = ChatThread.objects.prefetch_related("participants", "messages__sender").all()
    serializer_class = ChatThreadSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = super().get_queryset()
        user = self.request.user
        if user.is_authenticated:
            queryset = queryset.filter(participants=user)
        search = self.request.query_params.get("search")
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search)
                | Q(participants__first_name__icontains=search)
                | Q(participants__last_name__icontains=search)
            )
        return queryset.distinct()

    @action(detail=True, methods=["get", "post"])
    def messages(self, request, pk=None):
        thread = self.get_object()
        if request.method == "POST":
            serializer = ChatMessageSerializer(data=request.data, context={"request": request})
            serializer.is_valid(raise_exception=True)
            message = serializer.save(thread=thread, sender=request.user)
            thread.last_message_at = message.created_at
            thread.save(update_fields=["last_message_at", "updated_at"])
            MessageRead.objects.update_or_create(
                message=message, user=request.user, defaults={"read_at": timezone.now()}
            )
            data = ChatMessageSerializer(message, context={"request": request}).data
            return Response(data, status=status.HTTP_201_CREATED)
        return self._list_messages(thread, request)

    def _list_messages(self, thread, request):
        messages_qs = thread.messages.select_related("sender").order_by("created_at")
        page = self.paginate_queryset(messages_qs)
        if page is not None:
            serializer = ChatMessageSerializer(page, many=True, context={"request": request})
            return self.get_paginated_response(serializer.data)
        serializer = ChatMessageSerializer(
            messages_qs, many=True, context={"request": request}
        )
        return Response(serializer.data)

    @action(detail=True, methods=["post"])
    def mark_read(self, request, pk=None):
        thread = self.get_object()
        now = timezone.now()
        unread_messages = thread.messages.exclude(reads__user=request.user)
        reads = [
            MessageRead(message=message, user=request.user, read_at=now)
            for message in unread_messages
        ]
        MessageRead.objects.bulk_create(reads)
        return Response(status=status.HTTP_204_NO_CONTENT)


class ChatMessageViewSet(
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    queryset = ChatMessage.objects.select_related("thread", "sender").all()
    serializer_class = ChatMessageSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = super().get_queryset()
        if self.request.user.is_authenticated:
            return queryset.filter(thread__participants=self.request.user)
        return queryset

    def perform_update(self, serializer):
        serializer.save(edited_at=timezone.now())


class ReportViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Report.objects.all()
    serializer_class = ReportSerializer
    permission_classes = [permissions.AllowAny]


class ThemeViewSet(viewsets.ModelViewSet):
    queryset = Theme.objects.all()
    serializer_class = ThemeSerializer
    permission_classes = [permissions.IsAuthenticated]


class DashboardDataView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        role = request.query_params.get("role", "admin")
        payload = build_dashboard_payload(request, role)
        return Response(payload)


def build_dashboard_payload(request, role: str):
    today = timezone.localdate()
    employees_qs = scope_employees(role, request)
    employee_ids = list(employees_qs.values_list("id", flat=True))

    payroll_qs = EmployeePayroll.objects.filter(employee_id__in=employee_ids)
    leaves_qs = LeaveRequest.objects.filter(
        employee_id__in=employee_ids, start_date__gte=today
    )

    return {
        "kpis": {
            "employeesCount": employees_qs.count(),
            "companiesCount": count_companies(role, request),
            "leavesCount": leaves_qs.count(),
            "salaryTotal": float(
                payroll_qs.aggregate(total=Sum("salary"))["total"] or Decimal("0")
            ),
        },
        "employeesByDepartment": build_employees_by_team(employee_ids),
        "salaryByUnitMonthly": build_salary_series(payroll_qs),
        "teamLeads": build_team_leads(request, employee_ids),
        "recentActivities": build_recent_activities(request, employee_ids),
        "upcomingLeaves": build_upcoming_leaves(request, today, employee_ids),
    }


def scope_employees(role: str, request):
    queryset = Employee.objects.select_related("team", "site").all()
    if role == "employee":
        profile = getattr(request.user, "employee_profile", None)
        if profile and profile.site_id:
            queryset = queryset.filter(site_id=profile.site_id)
    return queryset


def count_companies(role: str, request):
    if role == "employee":
        profile = getattr(request.user, "employee_profile", None)
        if profile and profile.site_id:
            return Site.objects.filter(pk=profile.site_id).count()
    return Site.objects.count()


def build_employees_by_team(employee_ids):
    if not employee_ids:
        return []
    data = (
        Employee.objects.filter(id__in=employee_ids, team__isnull=False)
        .values(name=F("team__name"))
        .annotate(value=Count("id"))
        .order_by("-value")
    )
    return [
        {"label": entry["name"] or "Équipe", "value": entry["value"]}
        for entry in data
        if entry["name"]
    ]


def build_salary_series(payroll_qs):
    if not payroll_qs.exists():
        return []
    series = (
        payroll_qs.annotate(period=TruncMonth("start_date"))
        .values("period")
        .annotate(
            received=Sum(
                Case(
                    When(is_active=True, then="salary"),
                    default=Value(0),
                    output_field=DecimalField(max_digits=12, decimal_places=2),
                )
            ),
            pending=Sum(
                Case(
                    When(is_active=False, then="salary"),
                    default=Value(0),
                    output_field=DecimalField(max_digits=12, decimal_places=2),
                )
            ),
        )
        .order_by("period")
    )
    result = []
    for entry in series:
        period = entry["period"]
        if not period:
            continue
        result.append(
            {
                "month": period.strftime("%b %Y"),
                "received": float(entry["received"] or Decimal("0")),
                "pending": float(entry["pending"] or Decimal("0")),
            }
        )
    return result


def build_team_leads(request, employee_ids):
    if not employee_ids:
        return []
    leads = (
        Employee.objects.filter(id__in=employee_ids, subordinates__isnull=False)
        .annotate(direct_reports=Count("subordinates", distinct=True))
        .select_related("team")
        .order_by("-direct_reports", "last_name")
        .distinct()
    )[:4]

    return [
        {
            "id": lead.id,
            "name": lead.full_name,
            "teamName": lead.team.name if lead.team else "Équipe",
            "employeesCount": lead.direct_reports,
            "avatarUrl": build_avatar_url(request, lead.photo),
        }
        for lead in leads
    ]


def build_recent_activities(request, employee_ids):
    activities = []
    if not employee_ids:
        return activities
    leaves = (
        LeaveRequest.objects.filter(employee_id__in=employee_ids)
        .select_related("employee")
        .order_by("-start_date")[:4]
    )
    for leave in leaves:
        activities.append(
            {
                "id": f"leave-{leave.id}",
                "type": "leave",
                "message": f"Demande de congé {leave.reason or ''}".strip(),
                "createdAt": leave.start_date.isoformat(),
                "actorName": leave.employee.full_name,
                "actorAvatarUrl": build_avatar_url(request, leave.employee.photo),
            }
        )
    missions = (
        Mission.objects.filter(employee_id__in=employee_ids)
        .select_related("employee")
        .order_by("-start_date")[:4]
    )
    for mission in missions:
        activities.append(
            {
                "id": f"mission-{mission.id}",
                "type": "mission",
                "message": f"Mission «{mission.title}» {mission.status}",
                "createdAt": mission.start_date.isoformat(),
                "actorName": mission.employee.full_name,
                "actorAvatarUrl": build_avatar_url(
                    request, mission.employee.photo
                ),
            }
        )
    activities.sort(
        key=lambda entry: entry.get("createdAt") or datetime.date.min.isoformat(),
        reverse=True,
    )
    return activities[:6]


def build_upcoming_leaves(request, today, employee_ids):
    if not employee_ids:
        return []
    leaves = (
        LeaveRequest.objects.filter(employee_id__in=employee_ids, start_date__gte=today)
        .select_related("employee")
        .order_by("start_date")[:5]
    )
    items = []
    for leave in leaves:
        status = "Approuvé" if leave.approved else "En attente"
        date_from = leave.start_date.isoformat() if leave.start_date else None
        date_to = leave.end_date.isoformat() if leave.end_date else None
        items.append(
            {
                "id": leave.id,
                "employeeName": leave.employee.full_name,
                "employeeAvatarUrl": build_avatar_url(
                    request, leave.employee.photo
                ),
                "from": date_from,
                "to": date_to,
                "status": status,
            }
        )
    return items


def build_avatar_url(request, file_field):
    if not file_field:
        return None
    try:
        url = file_field.url
    except ValueError:
        return None
    if request:
        return request.build_absolute_uri(url)
    return url
