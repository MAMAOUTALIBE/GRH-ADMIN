from django.db import models
from django.conf import settings
from django.utils.translation import gettext_lazy as _

class CalendarEvent(models.Model):
    EVENT_TYPES = (
        ("RH", "RH"),
        ("CONGE", "Congé"),
        ("FORMATION", "Formation"),
        ("REUNION", "Réunion"),
        ("AUTRE", "Autre"),
    )

    title = models.CharField(_("Titre"), max_length=200)
    event_type = models.CharField(_("Type d’événement"), max_length=20, choices=EVENT_TYPES, default="AUTRE")
    start_date = models.DateTimeField(_("Date de début"))
    end_date = models.DateTimeField(_("Date de fin"))
    employee = models.ForeignKey(
        "employees.Employee",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        verbose_name=_("Employé concerné"),
        related_name="calendar_events"
    )
    description = models.TextField(_("Description"), blank=True)
    is_active = models.BooleanField(_("Actif"), default=True)

    class Meta:
        verbose_name = _("Événement du calendrier")
        verbose_name_plural = _("Calendrier")
        ordering = ("-start_date",)

    def __str__(self):
        return f"{self.title} ({self.get_event_type_display()})"


class Report(models.Model):
    REPORT_TYPES = (
        ("RH", "Rapport RH"),
        ("PAIE", "Paie"),
        ("CONGES", "Congés"),
        ("FORMATION", "Formation"),
        ("EVALUATION", "Évaluation"),
    )

    title = models.CharField(_("Titre du rapport"), max_length=200)
    report_type = models.CharField(_("Type de rapport"), max_length=20, choices=REPORT_TYPES, default="RH")
    period_start = models.DateField(_("Début de période"), null=True, blank=True)
    period_end = models.DateField(_("Fin de période"), null=True, blank=True)
    description = models.TextField(_("Description"), blank=True)
    file = models.FileField(_("Fichier joint"), upload_to="reports/")
    created_at = models.DateTimeField(_("Date de création"), auto_now_add=True)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        verbose_name=_("Créé par"),
        related_name="created_reports"
    )

    class Meta:
        verbose_name = _("Rapport")
        verbose_name_plural = _("Rapports")
        ordering = ("-created_at",)

    def __str__(self):
        return f"{self.title} - {self.get_report_type_display()}"
