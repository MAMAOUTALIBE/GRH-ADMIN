from django.db import models


class LeaveType(models.Model):
    name = models.CharField(max_length=120)
    description = models.TextField(blank=True)

    class Meta:
        verbose_name = "Type de congé"
        verbose_name_plural = "Types de congé"

    def __str__(self) -> str:
        return self.name


class LeaveRequest(models.Model):
    employee = models.ForeignKey("employees.Employee", on_delete=models.CASCADE)
    leave_type = models.ForeignKey(LeaveType, on_delete=models.SET_NULL, null=True)
    start_date = models.DateField()
    end_date = models.DateField()
    reason = models.TextField(blank=True)
    approved = models.BooleanField(default=False)

    class Meta:
        verbose_name = "Demande de congé"
        verbose_name_plural = "Demandes de congé"

    def __str__(self) -> str:
        return f"{self.employee} ({self.start_date} → {self.end_date})"


class LeaveAttestation(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "En attente"
        GENERATED = "generated", "Généré"
        ERROR = "error", "Erreur"

    leave = models.OneToOneField(
        LeaveRequest,
        on_delete=models.CASCADE,
        related_name="attestation",
        verbose_name="Demande de congé",
    )
    employee = models.ForeignKey(
        "employees.Employee",
        on_delete=models.CASCADE,
        related_name="leave_attestations",
        verbose_name="Employé",
    )
    file = models.FileField(
        upload_to="attestations/leaves/",
        verbose_name="Fichier d'attestation",
        blank=True,
        null=True,
    )
    generated_at = models.DateTimeField(auto_now_add=True, verbose_name="Généré le")
    status = models.CharField(
        max_length=16,
        choices=Status.choices,
        default=Status.PENDING,
        verbose_name="Statut",
    )
    error_message = models.TextField(blank=True, verbose_name="Message d'erreur")

    class Meta:
        verbose_name = "Attestation de congé"
        verbose_name_plural = "Attestations de congé"

    def __str__(self) -> str:
        return f"Attestation pour {self.leave}"


class Mission(models.Model):
    class Status(models.TextChoices):
        PLANNED = "planned", "Planifiée"
        ONGOING = "ongoing", "En cours"
        DONE = "done", "Terminée"
        CANCELLED = "cancelled", "Annulée"

    class AttestationStatus(models.TextChoices):
        PENDING = "pending", "En attente"
        GENERATED = "generated", "Généré"
        ERROR = "error", "Erreur"

    employee = models.ForeignKey(
        "employees.Employee",
        on_delete=models.CASCADE,
        related_name="missions",
        verbose_name="Employé",
    )
    title = models.CharField(max_length=200, verbose_name="Intitulé")
    mission_type = models.CharField(
        max_length=140, blank=True, verbose_name="Type de mission"
    )
    start_date = models.DateField(verbose_name="Début")
    end_date = models.DateField(verbose_name="Fin")
    status = models.CharField(
        max_length=16,
        choices=Status.choices,
        default=Status.PLANNED,
        verbose_name="Statut",
    )
    description = models.TextField(blank=True, verbose_name="Description")
    mission_attestation = models.FileField(
        upload_to="attestations/missions/",
        blank=True,
        null=True,
        verbose_name="Attestation de mission",
    )
    mission_attestation_status = models.CharField(
        max_length=16,
        choices=AttestationStatus.choices,
        default=AttestationStatus.PENDING,
        verbose_name="Statut attestation",
    )
    mission_attestation_generated_at = models.DateTimeField(
        blank=True, null=True, verbose_name="Attestation générée le"
    )
    mission_attestation_error_message = models.TextField(
        blank=True, verbose_name="Erreur attestation"
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Créé le")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Mis à jour le")

    class Meta:
        verbose_name = "Mission"
        verbose_name_plural = "Missions"
        ordering = ("-start_date",)

    def __str__(self) -> str:
        return f"{self.title} ({self.employee})"

    @property
    def duration(self) -> int:
        if self.start_date and self.end_date:
            return (self.end_date - self.start_date).days + 1
        return 0
