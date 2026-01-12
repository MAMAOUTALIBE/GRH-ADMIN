from django.http import JsonResponse
from .models import AbsenceRecord


def list_absences(request):
    absences = AbsenceRecord.objects.select_related("employee").values(
        "id",
        "employee__first_name",
        "employee__last_name",
        "date",
        "note",
        "is_excused",
    )
    return JsonResponse({"count": absences.count(), "results": list(absences)})
