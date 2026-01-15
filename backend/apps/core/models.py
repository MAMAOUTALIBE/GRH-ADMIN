from django.conf import settings
from django.db import models
from django.utils.translation import gettext_lazy as _


class EventCategory(models.Model):
    name = models.CharField(_("Nom"), max_length=120, unique=True)
    color = models.CharField(_("Couleur"), max_length=16, help_text="#RRGGBB")
    is_active = models.BooleanField(_("Actif"), default=True)
    created_at = models.DateTimeField(_("Créé le"), auto_now_add=True)

    class Meta:
        verbose_name = _("Catégorie d'événement")
        verbose_name_plural = _("Catégories d'événements")
        ordering = ("name",)

    def __str__(self):
        return self.name


class CalendarEvent(models.Model):
    STATUS_DRAFT = "draft"
    STATUS_CONFIRMED = "confirmed"
    STATUS_CANCELLED = "cancelled"

    STATUS_CHOICES = [
        (STATUS_DRAFT, _("Brouillon")),
        (STATUS_CONFIRMED, _("Confirmé")),
        (STATUS_CANCELLED, _("Annulé")),
    ]

    title = models.CharField(_("Titre"), max_length=200)
    category = models.ForeignKey(
        EventCategory,
        on_delete=models.PROTECT,
        related_name="events",
        verbose_name=_("Catégorie"),
    )
    start = models.DateTimeField(_("Début"))
    end = models.DateTimeField(_("Fin"), null=True, blank=True)
    all_day = models.BooleanField(_("Toute la journée"), default=False)
    description = models.TextField(_("Description"), blank=True)
    location = models.CharField(_("Lieu"), max_length=200, blank=True)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        verbose_name=_("Créé par"),
        related_name="created_calendar_events",
    )
    employee = models.ForeignKey(
        "employees.Employee",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="calendar_events",
        verbose_name=_("Employé lié"),
    )
    status = models.CharField(
        _("Statut"),
        max_length=20,
        choices=STATUS_CHOICES,
        default=STATUS_CONFIRMED,
    )
    created_at = models.DateTimeField(_("Créé le"), auto_now_add=True)
    updated_at = models.DateTimeField(_("Mis à jour le"), auto_now=True)

    class Meta:
        verbose_name = _("Événement du calendrier")
        verbose_name_plural = _("Événements du calendrier")
        ordering = ("-start",)

    def __str__(self):
        return f"{self.title} ({self.start})"


class Report(models.Model):
    REPORT_TYPES = (
        ("RH", "Rapport RH"),
        ("PAIE", "Paie"),
        ("CONGES", "Congés"),
        ("FORMATION", "Formation"),
        ("EVALUATION", "Évaluation"),
    )

    title = models.CharField(_("Titre du rapport"), max_length=200)
    report_type = models.CharField(
        _("Type de rapport"), max_length=20, choices=REPORT_TYPES, default="RH"
    )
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
        related_name="created_reports",
    )

    class Meta:
        verbose_name = _("Rapport")
        verbose_name_plural = _("Rapports")
        ordering = ("-created_at",)

    def __str__(self):
        return f"{self.title} - {self.get_report_type_display()}"
