from io import BytesIO
from uuid import uuid4

from django.core.files.base import ContentFile
from django.template.loader import render_to_string
from django.utils import timezone
from xhtml2pdf import pisa

from ..models import LeaveAttestation, LeaveRequest


def _build_pdf_from_html(html: str) -> bytes:
    result = BytesIO()
    pisa_status = pisa.CreatePDF(BytesIO(html.encode("utf-8")), dest=result)
    if pisa_status.err:
        raise RuntimeError("Impossible de générer le PDF d'attestation.")
    return result.getvalue()


def _build_attestation_filename(leave: LeaveRequest) -> str:
    return f"attestation_leave_{leave.id}_{uuid4().hex[:8]}.pdf"


def generate_leave_attestation_pdf(leave: LeaveRequest, force: bool = False) -> LeaveAttestation:
    attestation, _ = LeaveAttestation.objects.get_or_create(
        leave=leave,
        defaults={
            "employee": leave.employee,
            "status": LeaveAttestation.Status.PENDING,
        },
    )

    if not force and attestation.file:
        return attestation

    context = {
        "leave": leave,
        "employee": leave.employee,
        "generated_at": timezone.now(),
        "duration": (leave.end_date - leave.start_date).days + 1,
    }
    html = render_to_string("leaves/attestation.html", context)

    try:
        pdf_content = _build_pdf_from_html(html)
    except RuntimeError as exc:
        attestation.status = LeaveAttestation.Status.ERROR
        attestation.error_message = str(exc)
        attestation.save(update_fields=["status", "error_message"])
        return attestation

    filename = _build_attestation_filename(leave)
    content = ContentFile(pdf_content, name=filename)

    attestation.file.save(filename, content, save=False)
    attestation.generated_at = timezone.now()
    attestation.status = LeaveAttestation.Status.GENERATED
    attestation.error_message = ""
    attestation.save()

    return attestation
