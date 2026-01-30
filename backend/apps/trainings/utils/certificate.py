from io import BytesIO
from uuid import uuid4

from django.core.files.base import ContentFile
from django.utils import timezone
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.pdfgen import canvas

from ..models import TrainingCertificate, TrainingEnrollment

PAGE_WIDTH, PAGE_HEIGHT = A4
HEADER_Y = PAGE_HEIGHT - 4 * cm
LINE_SPACING = 0.8 * cm


def _format_date(value):
    if not value:
        return "—"
    return value.strftime("%d %B %Y")


def _build_certificate_filename(enrollment: TrainingEnrollment) -> str:
    return f"training_certificate_{enrollment.training_id}_{enrollment.employee_id}_{uuid4().hex[:8]}.pdf"


def _render_training_certificate(training, employee_name: str, status: str) -> bytes:
    buffer = BytesIO()
    pdf = canvas.Canvas(buffer, pagesize=A4)
    pdf.setTitle("Attestation de formation")

    pdf.setFont("Helvetica-Bold", 24)
    pdf.drawCentredString(PAGE_WIDTH / 2, HEADER_Y, "ATTTESTATION DE FORMATION")

    pdf.setFont("Helvetica", 12)
    pdf.drawCentredString(
        PAGE_WIDTH / 2,
        HEADER_Y - LINE_SPACING,
        "Cette attestation confirme la participation à la formation suivante :",
    )

    pdf.setFont("Helvetica-Bold", 18)
    pdf.drawCentredString(PAGE_WIDTH / 2, HEADER_Y - 2 * LINE_SPACING, training.title or "—")

    pdf.setFont("Helvetica", 12)
    pdf.drawCentredString(
        PAGE_WIDTH / 2,
        HEADER_Y - 3 * LINE_SPACING,
        f"Présenté par : {training.provider.name if training.provider else '—'}",
    )

    pdf.drawCentredString(
        PAGE_WIDTH / 2,
        HEADER_Y - 4 * LINE_SPACING,
        f"Période : {_format_date(training.start_date)} → {_format_date(training.end_date)}",
    )

    pdf.drawCentredString(
        PAGE_WIDTH / 2,
        HEADER_Y - 5 * LINE_SPACING,
        f"Participation confirmée pour : {employee_name}",
    )

    pdf.drawCentredString(
        PAGE_WIDTH / 2,
        HEADER_Y - 6 * LINE_SPACING,
        f"Statut de l'inscription : {status}",
    )

    pdf.setFont("Helvetica-Oblique", 10)
    pdf.drawRightString(
        PAGE_WIDTH - 2 * cm,
        2 * cm,
        f"Généré le {timezone.now().strftime('%d %B %Y')}",
    )

    pdf.showPage()
    pdf.save()
    buffer.seek(0)
    return buffer.getvalue()


def generate_training_certificate_pdf(
    *,
    enrollment: TrainingEnrollment,
    generated_by=None,
    force: bool = False,
) -> TrainingCertificate:
    certificate, _ = TrainingCertificate.objects.get_or_create(
        enrollment=enrollment,
        defaults={"generated_by": generated_by},
    )

    if not force and certificate.file:
        return certificate

    pdf_content = _render_training_certificate(
        enrollment.training,
        employee_name=getattr(enrollment.employee, "full_name", str(enrollment.employee)),
        status=enrollment.get_status_display(),
    )

    filename = _build_certificate_filename(enrollment)
    content = ContentFile(pdf_content, name=filename)

    certificate.file.save(filename, content, save=False)
    certificate.issued_at = timezone.now()
    certificate.status = TrainingCertificate.STATUS_VALID
    certificate.generated_by = generated_by
    certificate.save(update_fields=["file", "issued_at", "status", "generated_by"])

    return certificate
