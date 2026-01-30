from io import BytesIO
from uuid import uuid4

from django.core.files.base import ContentFile
from django.template.loader import render_to_string
from django.utils import timezone
from xhtml2pdf import pisa

from ..models import Mission


def _build_pdf_from_html(html: str) -> bytes:
    result = BytesIO()
    pisa_status = pisa.CreatePDF(BytesIO(html.encode("utf-8")), dest=result)
    if pisa_status.err:
        raise RuntimeError("Impossible de générer le PDF d'attestation.")
    return result.getvalue()


def _build_attestation_filename(mission: Mission) -> str:
    return f"attestation_mission_{mission.id}_{uuid4().hex[:8]}.pdf"


def generate_mission_attestation_pdf(mission: Mission, force: bool = False) -> Mission:
    if not force and mission.mission_attestation:
        return mission

    context = {
        "mission": mission,
        "employee": mission.employee,
        "generated_at": timezone.now(),
        "duration": mission.duration,
    }
    html = render_to_string("leaves/mission_attestation.html", context)

    try:
        pdf_content = _build_pdf_from_html(html)
    except RuntimeError as exc:
        mission.mission_attestation_status = Mission.AttestationStatus.ERROR
        mission.mission_attestation_error_message = str(exc)
        mission.save(
            update_fields=[
                "mission_attestation_status",
                "mission_attestation_error_message",
            ]
        )
        return mission

    filename = _build_attestation_filename(mission)
    content = ContentFile(pdf_content, name=filename)
    mission.mission_attestation.save(filename, content, save=False)
    mission.mission_attestation_generated_at = timezone.now()
    mission.mission_attestation_status = Mission.AttestationStatus.GENERATED
    mission.mission_attestation_error_message = ""
    mission.save(
        update_fields=[
            "mission_attestation",
            "mission_attestation_status",
            "mission_attestation_generated_at",
            "mission_attestation_error_message",
        ]
    )
    return mission
