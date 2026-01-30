from django.conf import settings
from django.db import models
from django.utils.translation import gettext_lazy as _
from django.utils import timezone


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
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        verbose_name=_("Propriétaire"),
        related_name="owned_calendar_events",
    )
    attendees = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        blank=True,
        verbose_name=_("Participants"),
        related_name="calendar_event_attendances",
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
    color = models.CharField(
        _("Couleur"),
        max_length=32,
        blank=True,
        help_text=_("Clé de palette (exemple : danger, primary, info)"),
    )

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


class Theme(models.Model):
    name = models.CharField(_("Nom du thème"), max_length=100)
    is_active = models.BooleanField(_("Actif"), default=False)
    is_default = models.BooleanField(_("Par défaut"), default=False)
    
    date_created = models.DateTimeField(auto_now_add=True)
    date_modified = models.DateTimeField(auto_now=True)

    # Identité
    brand_logo_main = models.ImageField(_("Logo principal"), upload_to="themes/brand/", null=True, blank=True)
    brand_logo_compact = models.ImageField(_("Logo compact"), upload_to="themes/brand/", null=True, blank=True)
    brand_favicon = models.ImageField(_("Favicon"), upload_to="themes/brand/", null=True, blank=True)
    brand_logo_print = models.ImageField(_("Logo Impression/PDF"), upload_to="themes/brand/", null=True, blank=True)

    # UI Assets
    ui_login_bg = models.ImageField(_("Background Login"), upload_to="themes/ui/", null=True, blank=True)
    ui_dashboard_banner = models.ImageField(_("Bannière Dashboard"), upload_to="themes/ui/", null=True, blank=True)
    ui_default_avatar = models.ImageField(_("Avatar par défaut"), upload_to="themes/ui/", null=True, blank=True)

    # Illustrations Modules (Empty States)
    empty_employees = models.ImageField(_("Empty State: Employés"), upload_to="themes/illustrations/", null=True, blank=True)
    empty_leaves = models.ImageField(_("Empty State: Congés"), upload_to="themes/illustrations/", null=True, blank=True)
    empty_documents = models.ImageField(_("Empty State: Documents"), upload_to="themes/illustrations/", null=True, blank=True)
    
    config = models.JSONField(_("Configuration JSON"), default=dict, blank=True)

    class Meta:
        verbose_name = _("Thème")
        verbose_name_plural = _("Thèmes")
        ordering = ("-is_active", "-date_modified")

    def __str__(self):
        return self.name
    
    def save(self, *args, **kwargs):
        if self.is_active:
            # Desactivate other themes
            Theme.objects.exclude(pk=self.pk).update(is_active=False)
        super().save(*args, **kwargs)


class Contact(models.Model):
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="contacts",
        verbose_name=_("Propriétaire"),
    )
    name = models.CharField(_("Nom"), max_length=200)
    email = models.EmailField(_("Email"), max_length=255, blank=True)
    phone = models.CharField(_("Téléphone"), max_length=32, blank=True)
    avatar = models.ImageField(
        _("Avatar"), upload_to="contacts/avatars/", blank=True, null=True
    )
    created_at = models.DateTimeField(_("Créé le"), auto_now_add=True)

    class Meta:
        verbose_name = _("Contact")
        verbose_name_plural = _("Contacts")
        ordering = ("name",)

    def __str__(self):
        return self.name


class CallLog(models.Model):
    DIRECTION_INCOMING = "incoming"
    DIRECTION_OUTGOING = "outgoing"
    DIRECTION_CHOICES = [
        (DIRECTION_INCOMING, _("Entrant")),
        (DIRECTION_OUTGOING, _("Sortant")),
    ]

    STATUS_COMPLETED = "completed"
    STATUS_MISSED = "missed"
    STATUS_VOICEMAIL = "voicemail"
    STATUS_REJECTED = "rejected"
    STATUS_CHOICES = [
        (STATUS_COMPLETED, _("Terminé")),
        (STATUS_MISSED, _("Manqué")),
        (STATUS_VOICEMAIL, _("Messagerie")),
        (STATUS_REJECTED, _("Rejeté")),
    ]

    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="call_logs",
        verbose_name=_("Propriétaire"),
    )
    contact = models.ForeignKey(
        Contact,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="call_logs",
        verbose_name=_("Contact"),
    )
    phone_number = models.CharField(_("Numéro"), max_length=32, blank=True)
    direction = models.CharField(
        _("Direction"),
        max_length=16,
        choices=DIRECTION_CHOICES,
        default=DIRECTION_INCOMING,
    )
    status = models.CharField(
        _("Statut"),
        max_length=16,
        choices=STATUS_CHOICES,
        default=STATUS_COMPLETED,
    )
    started_at = models.DateTimeField(_("Date de l'appel"))
    duration_seconds = models.PositiveIntegerField(
        _("Durée (secondes)"), null=True, blank=True
    )
    notes = models.TextField(_("Notes"), blank=True)
    created_at = models.DateTimeField(_("Créé le"), auto_now_add=True)
    updated_at = models.DateTimeField(_("Mis à jour le"), auto_now=True)

    class Meta:
        verbose_name = _("Log d'appel")
        verbose_name_plural = _("Logs d'appels")
        ordering = ("-started_at",)

    def __str__(self):
        target = self.contact.name if self.contact else self.phone_number or "Appel"
        return f"{self.get_direction_display()} — {target} ({self.started_at})"


def default_timestamp():
    return timezone.now()


class ChatThread(models.Model):
    title = models.CharField(_("Titre"), max_length=200, blank=True)
    is_group = models.BooleanField(_("Groupe"), default=False)
    participants = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        related_name="chat_threads",
        verbose_name=_("Participants"),
    )
    created_at = models.DateTimeField(_("Créé le"), auto_now_add=True)
    updated_at = models.DateTimeField(_("Mis à jour le"), auto_now=True)
    last_message_at = models.DateTimeField(
        _("Dernier message"), null=True, blank=True
    )

    class Meta:
        verbose_name = _("Conversation")
        verbose_name_plural = _("Conversations")
        ordering = ("-last_message_at", "-updated_at")

    def __str__(self):
        if self.title:
            return self.title
        return f"Conversation #{self.pk}"


class ChatMessage(models.Model):
    thread = models.ForeignKey(
        ChatThread,
        on_delete=models.CASCADE,
        related_name="messages",
        verbose_name=_("Conversation"),
    )
    sender = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="sent_chat_messages",
        verbose_name=_("Expéditeur"),
    )
    body = models.TextField(_("Message"), blank=True)
    attachments = models.JSONField(
        _("Pièces jointes"), default=list, blank=True
    )
    created_at = models.DateTimeField(_("Envoyé le"), auto_now_add=True)
    edited_at = models.DateTimeField(_("Modifié le"), null=True, blank=True)

    class Meta:
        verbose_name = _("Message")
        verbose_name_plural = _("Messages")
        ordering = ("created_at",)

    def __str__(self):
        return f"{self.sender.get_full_name() or self.sender.username} @ {self.created_at}"


class MessageRead(models.Model):
    message = models.ForeignKey(
        ChatMessage,
        on_delete=models.CASCADE,
        related_name="reads",
        verbose_name=_("Message"),
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="read_messages",
        verbose_name=_("Utilisateur"),
    )
    read_at = models.DateTimeField(_("Lu le"), default=default_timestamp)

    class Meta:
        verbose_name = _("Lecture")
        verbose_name_plural = _("Lectures")
        unique_together = ("message", "user")

    def __str__(self):
        return f"{self.user.get_full_name() or self.user.username} lu {self.read_at}"
