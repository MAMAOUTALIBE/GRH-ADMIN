from django.db.models.signals import post_save, pre_save
from django.dispatch import receiver

from apps.leaves.models import LeaveRequest
from apps.reviews.models import Review
from apps.trainings.models import Training

from apps.leaves.utils.attestation import generate_leave_attestation_pdf
from .utils.document_generation import (
    generate_leave_validation_document,
    generate_review_document,
    generate_training_document,
)


@receiver(pre_save, sender=LeaveRequest)
def cache_leave_approval(sender, instance, **kwargs):
    if not instance.pk:
        instance._previous_approved = False
        return
    try:
        previous = sender.objects.get(pk=instance.pk)
        instance._previous_approved = previous.approved
    except sender.DoesNotExist:
        instance._previous_approved = False


@receiver(post_save, sender=LeaveRequest)
def create_leave_document(sender, instance, created, **kwargs):
    if instance.approved and not getattr(instance, "_previous_approved", False):
        generate_leave_validation_document(instance)
        generate_leave_attestation_pdf(instance)


@receiver(pre_save, sender=Training)
def cache_training_status(sender, instance, **kwargs):
    if not instance.pk:
        instance._previous_status = None
        return
    try:
        previous = sender.objects.get(pk=instance.pk)
        instance._previous_status = previous.status
    except sender.DoesNotExist:
        instance._previous_status = None


@receiver(post_save, sender=Training)
def create_training_document(sender, instance, created, **kwargs):
    if (
        instance.status == "Completed"
        and getattr(instance, "_previous_status", None) != "Completed"
    ):
        generate_training_document(instance)


@receiver(pre_save, sender=Review)
def cache_review_status(sender, instance, **kwargs):
    if not instance.pk:
        instance._previous_status = None
        return
    try:
        previous = sender.objects.get(pk=instance.pk)
        instance._previous_status = previous.status
    except sender.DoesNotExist:
        instance._previous_status = None


@receiver(post_save, sender=Review)
def create_review_document(sender, instance, created, **kwargs):
    if (
        instance.status == "Completed"
        and getattr(instance, "_previous_status", None) != "Completed"
    ):
        generate_review_document(instance)
