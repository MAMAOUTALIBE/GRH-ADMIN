import uuid

from django.conf import settings
from django.db import models

def _generate_certificate_number() -> str:
    return uuid.uuid4().hex.upper()


class TrainingType(models.Model):
    name = models.CharField(max_length=120, verbose_name="Nom")
    description = models.TextField(blank=True, verbose_name="Description")
    is_active = models.BooleanField(default=True, verbose_name="Actif")

    class Meta:
        verbose_name = "Type de formation"
        verbose_name_plural = "Types de formation"
        ordering = ["name"]

    def __str__(self) -> str:
        return self.name


class TrainingProvider(models.Model):
    name = models.CharField(max_length=200, verbose_name="Nom de l'organisme")
    email = models.EmailField(verbose_name="Email")
    phone = models.CharField(max_length=30, blank=True, verbose_name="Téléphone")
    address = models.TextField(blank=True, verbose_name="Adresse")
    website = models.URLField(blank=True, verbose_name="Site web")
    is_active = models.BooleanField(default=True, verbose_name="Actif")

    class Meta:
        verbose_name = "Organisme de formation"
        verbose_name_plural = "Organismes de formation"
        ordering = ["name"]

    def __str__(self) -> str:
        return self.name


class TrainingModule(models.Model):
    title = models.CharField(max_length=200, verbose_name="Intitulé du module")
    description = models.TextField(blank=True, verbose_name="Description")
    duration_hours = models.PositiveIntegerField(null=True, blank=True, verbose_name="Durée (heures)")
    training_type = models.ForeignKey(
        TrainingType,
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        verbose_name="Type de formation",
        related_name="modules",
    )
    provider = models.ForeignKey(
        TrainingProvider,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        verbose_name="Organisme associé",
        related_name="modules",
    )
    is_active = models.BooleanField(default=True, verbose_name="Actif")

    class Meta:
        verbose_name = "Module de formation"
        verbose_name_plural = "Modules de formation"
        ordering = ["-title"]

    def __str__(self) -> str:
        return self.title


class Training(models.Model):
    STATUS_PLANNED = "planned"
    STATUS_ONGOING = "ongoing"
    STATUS_DONE = "done"
    STATUS_CANCELLED = "cancelled"

    STATUS_CHOICES = [
        (STATUS_PLANNED, "Planifiée"),
        (STATUS_ONGOING, "En cours"),
        (STATUS_DONE, "Terminée"),
        (STATUS_CANCELLED, "Annulée"),
    ]

    MODE_PRESENTIAL = "presentiel"
    MODE_REMOTE = "distanciel"
    MODE_HYBRID = "hybride"

    MODE_CHOICES = [
        (MODE_PRESENTIAL, "Présentiel"),
        (MODE_REMOTE, "Distanciel"),
        (MODE_HYBRID, "Hybride"),
    ]

    title = models.CharField(max_length=200, verbose_name="Intitulé", blank=True)
    training_type = models.ForeignKey(
        TrainingType,
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        verbose_name="Type de formation",
        related_name="training_sessions",
    )
    provider = models.ForeignKey(
        TrainingProvider,
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        verbose_name="Organisme de formation",
        related_name="training_sessions",
    )
    module = models.ForeignKey(
        TrainingModule,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        verbose_name="Module",
        related_name="training_sessions",
    )
    start_date = models.DateField(verbose_name="Date de début")
    end_date = models.DateField(verbose_name="Date de fin")
    location = models.CharField(max_length=200, blank=True, verbose_name="Lieu")
    capacity = models.PositiveIntegerField(null=True, blank=True, verbose_name="Capacité")
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default=STATUS_PLANNED,
        verbose_name="Statut",
    )
    description = models.TextField(blank=True, verbose_name="Description")
    
    # New fields
    mode = models.CharField(max_length=20, choices=MODE_CHOICES, default=MODE_PRESENTIAL, verbose_name="Mode")
    trainer = models.CharField(max_length=200, blank=True, verbose_name="Formateur")
    cost = models.DecimalField(max_digits=10, decimal_places=2, default=0, verbose_name="Coût")
    currency = models.CharField(max_length=10, default="XOF", verbose_name="Devise")
    duration = models.CharField(max_length=50, blank=True, verbose_name="Durée")

    class Meta:
        verbose_name = "Formation"
        verbose_name_plural = "Formations"
        ordering = ["-start_date"]

    def __str__(self) -> str:
        return self.title


class TrainingEnrollment(models.Model):
    STATUS_PENDING = "pending"
    STATUS_APPROVED = "approved"
    STATUS_REJECTED = "rejected"
    STATUS_COMPLETED = "completed"

    STATUS_CHOICES = [
        (STATUS_PENDING, "En attente"),
        (STATUS_APPROVED, "Approuvée"),
        (STATUS_REJECTED, "Rejetée"),
        (STATUS_COMPLETED, "Terminée"),
    ]

    training = models.ForeignKey(
        Training,
        on_delete=models.CASCADE,
        related_name="enrollments",
        verbose_name="Formation",
    )
    employee = models.ForeignKey(
        "employees.Employee",
        on_delete=models.CASCADE,
        verbose_name="Employé",
    )
    enrolled_at = models.DateTimeField(auto_now_add=True, verbose_name="Date d'inscription")
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default=STATUS_PENDING,
        verbose_name="Statut",
    )
    notes = models.TextField(blank=True, verbose_name="Notes")

    class Meta:
        verbose_name = "Inscription à une formation"
        verbose_name_plural = "Inscriptions aux formations"
        unique_together = ("training", "employee")
        ordering = ["-enrolled_at"]

    def __str__(self) -> str:
        return f"{self.employee} – {self.training}"


class TrainingCertificate(models.Model):
    STATUS_VALID = "valid"
    STATUS_EXPIRED = "expired"

    STATUS_CHOICES = [
        (STATUS_VALID, "Valide"),
        (STATUS_EXPIRED, "Expirée"),
    ]

    enrollment = models.OneToOneField(
        TrainingEnrollment,
        on_delete=models.CASCADE,
        related_name="certificate",
        verbose_name="Inscription",
        null=True,
        blank=True,
    )
    certificate_number = models.CharField(
        max_length=64,
        unique=True,
        default=_generate_certificate_number,
        verbose_name="Numéro d'attestation",
    )
    issued_at = models.DateTimeField(auto_now_add=True, null=True, verbose_name="Date d'émission")
    file = models.FileField(
        upload_to="training/certificates/",
        null=True,
        blank=True,
        verbose_name="Fichier",
    )
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default=STATUS_VALID,
        verbose_name="Statut",
    )
    generated_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        verbose_name="Généré par",
    )
    class Meta:
        verbose_name = "Attestation de formation"
        verbose_name_plural = "Attestations de formation"
        ordering = ["-issued_at"]

    def __str__(self) -> str:
        return f"Attestation {self.certificate_number}"
