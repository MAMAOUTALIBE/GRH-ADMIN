import logging

from django.db.models.signals import post_save
from django.dispatch import receiver

from .models import Mission
from .utils.mission_attestation import generate_mission_attestation_pdf

logger = logging.getLogger(__name__)


@receiver(post_save, sender=Mission)
def auto_generate_mission_attestation(sender, instance: Mission, **kwargs):
    if instance.status != Mission.Status.DONE or instance.mission_attestation:
        return
    try:
        generate_mission_attestation_pdf(instance)
    except Exception:
        logger.exception("Impossible de générer automatiquement l'attestation de mission.")
