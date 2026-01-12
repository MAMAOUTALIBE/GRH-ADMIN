from django.db import models


class ReviewType(models.Model):
    name = models.CharField(max_length=120, verbose_name="Nom")
    description = models.TextField(blank=True, verbose_name="Description")
    created_at = models.DateTimeField(auto_now_add=True)
    status = models.BooleanField(default=True, verbose_name="Statut")

    class Meta:
        verbose_name = "Type d'évaluation"
        verbose_name_plural = "Types d'évaluation"
        ordering = ["-created_at"]

    def __str__(self):
        return self.name


class Review(models.Model):
    STATUS_CHOICES = [
        ("Scheduled", "Planifié"),
        ("Completed", "Terminé"),
        ("Pending", "En attente"),
    ]

    reviewer = models.ForeignKey(
        "employees.Employee",
        on_delete=models.CASCADE,
        related_name="reviews_given",
        verbose_name="Évaluateur",
    )
    reviewee = models.ForeignKey(
        "employees.Employee",
        on_delete=models.CASCADE,
        related_name="reviews_received",
        verbose_name="Evalué",
    )
    review_type = models.ForeignKey(
        ReviewType,
        on_delete=models.SET_NULL,
        null=True,
        verbose_name="Type d'évaluation",
    )
    start_date = models.DateField(verbose_name="Début")
    end_date = models.DateField(verbose_name="Fin")
    status = models.CharField(
        max_length=20, choices=STATUS_CHOICES, default="Scheduled", verbose_name="Statut"
    )
    feedback = models.TextField(blank=True, verbose_name="Commentaires")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Évaluation"
        verbose_name_plural = "Évaluations"
        ordering = ["-start_date"]

    def __str__(self):
        return f"{self.review_type} - {self.reviewee}"
