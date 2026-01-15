from django.conf import settings
from django.db import models


class TrainingType(models.Model):
    name = models.CharField(max_length=120, verbose_name="Nom")
    description = models.TextField(blank=True, verbose_name="Description")
    created_at = models.DateTimeField(auto_now_add=True)
    status = models.BooleanField(default=True, verbose_name="Statut")

    class Meta:
        verbose_name = "Type de formation"
        verbose_name_plural = "Types de formation"
        ordering = ["-created_at"]

    def __str__(self):
        return self.name


class Training(models.Model):
    STATUS_CHOICES = [
        ("Scheduled", "Planifié"),
        ("Completed", "Terminé"),
        ("Pending", "En attente"),
        ("Cancelled", "Annulé"),
    ]
    MODE_CHOICES = [
        ("In-person", "Présentiel"),
        ("Remote", "Distanciel"),
        ("Hybrid", "Hybride"),
    ]

    title = models.CharField(max_length=200, verbose_name="Intitulé", default="Formation sans titre")
    training_type = models.ForeignKey(
        TrainingType,
        on_delete=models.SET_NULL,
        null=True,
        verbose_name="Type de formation",
    )
    trainer = models.CharField(max_length=150, verbose_name="Formateur/Prestataire")
    provider = models.CharField(max_length=150, blank=True, verbose_name="Organisme de formation")
    
    employees = models.ManyToManyField(
        "employees.Employee", 
        through="TrainingParticipant",
        related_name="trainings", 
        verbose_name="Participants"
    )
    
    start_date = models.DateField(verbose_name="Date de début")
    end_date = models.DateField(verbose_name="Date de fin")
    duration = models.CharField(max_length=50, blank=True, verbose_name="Durée")
    mode = models.CharField(max_length=20, choices=MODE_CHOICES, default="In-person", verbose_name="Mode")
    
    description = models.TextField(blank=True, verbose_name="Description")
    cost = models.DecimalField(
        max_digits=10, decimal_places=2, default=0, verbose_name="Coût"
    )
    currency = models.CharField(max_length=10, default="EUR", verbose_name="Devise")
    
    status = models.CharField(
        max_length=20, choices=STATUS_CHOICES, default="Scheduled", verbose_name="Statut"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Formation"
        verbose_name_plural = "Formations"
        ordering = ["-start_date"]

    def __str__(self):
        return f"{self.title} ({self.start_date})"


class TrainingParticipant(models.Model):
    STATUS_CHOICES = [
        ("Registered", "Inscrit"),
        ("Present", "Présent"),
        ("Absent", "Absent"),
        ("Excused", "Excusé"),
    ]

    training = models.ForeignKey(Training, on_delete=models.CASCADE, verbose_name="Formation")
    employee = models.ForeignKey("employees.Employee", on_delete=models.CASCADE, verbose_name="Employé")
    
    attendance_status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="Registered", verbose_name="Présence")
    evaluation = models.TextField(blank=True, verbose_name="Évaluation / Résultat")
    certificate_granted = models.BooleanField(default=False, verbose_name="Certifié")
    
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Participant"
        verbose_name_plural = "Participants"
        unique_together = ("training", "employee")

    def __str__(self):
        return f"{self.employee} - {self.training}"


class TrainingCertificate(models.Model):
    training = models.ForeignKey(
        Training,
        on_delete=models.CASCADE,
        related_name="training_certificates",
        verbose_name="Formation",
    )
    employee = models.ForeignKey(
        "employees.Employee",
        on_delete=models.CASCADE,
        related_name="training_certificates",
        verbose_name="Employé",
    )
    file = models.FileField(
        upload_to="training/certificates/",
        verbose_name="Fichier attestation",
    )
    generated_at = models.DateTimeField(auto_now_add=True, verbose_name="Date de génération")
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
        unique_together = ("training", "employee")
        ordering = ("-generated_at",)

    def __str__(self) -> str:
        return f"Attestation {self.training.title} pour {self.employee}"
