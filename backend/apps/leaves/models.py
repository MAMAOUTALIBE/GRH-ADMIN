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
