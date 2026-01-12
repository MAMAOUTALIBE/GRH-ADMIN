from django.db import models
from django.conf import settings


class Site(models.Model):
    name = models.CharField(max_length=120, unique=True)
    reference_code = models.CharField(max_length=30, unique=True)
    location = models.CharField(max_length=200, blank=True)
    notes = models.TextField(blank=True)

    class Meta:
        verbose_name = "Site"
        verbose_name_plural = "Sites"
        ordering = ("name",)

    def __str__(self) -> str:
        return f"{self.name} ({self.reference_code})"


from django.utils.text import slugify

class Parameter(models.Model):
    name = models.CharField(max_length=120)
    code = models.CharField(max_length=64, unique=True, blank=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveSmallIntegerField(default=0, blank=True)

    class Meta:
        abstract = True
        ordering = ("order", "name")

    def save(self, *args, **kwargs):
        if not self.code:
            self.code = slugify(self.name).upper().replace("-", "_")
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return self.name


class Team(Parameter):
    class Meta:
        verbose_name = "Équipe"
        verbose_name_plural = "Équipes"
        ordering = ("order", "name")


class Office(Parameter):
    class Meta:
        verbose_name = "Bureau"
        verbose_name_plural = "Bureaux"
        ordering = ("order", "name")


class Currency(Parameter):
    class Meta:
        verbose_name = "Devise"
        verbose_name_plural = "Devises"
        ordering = ("order", "name")


class EmploymentType(Parameter):
    class Meta:
        verbose_name = "Type d’emploi"
        verbose_name_plural = "Types d’emploi"
        ordering = ("order", "name")


class Country(Parameter):
    class Meta:
        verbose_name = "Pays d’emploi"
        verbose_name_plural = "Pays d’emploi"
        ordering = ("order", "name")


class SalaryFrequency(Parameter):
    class Meta:
        verbose_name = "Fréquence salariale"
        verbose_name_plural = "Fréquences salariales"
        ordering = ("order", "name")


class LineManager(Parameter):
    class Meta:
        verbose_name = "Responsable hiérarchique"
        verbose_name_plural = "Responsables hiérarchiques"
        ordering = ("order", "name")


class Direction(models.Model):
    name = models.CharField(max_length=120)
    site = models.ForeignKey(
        Site, on_delete=models.PROTECT, related_name="directions"
    )
    description = models.TextField(blank=True)

    class Meta:
        unique_together = ("name", "site")
        verbose_name = "Direction"
        verbose_name_plural = "Directions"
        ordering = ("site", "name")

    def __str__(self) -> str:
        return f"{self.name} – {self.site.name}"


class Service(models.Model):
    name = models.CharField(max_length=120)
    direction = models.ForeignKey(
        Direction, on_delete=models.PROTECT, related_name="services"
    )
    description = models.TextField(blank=True)

    class Meta:
        unique_together = ("name", "direction")
        verbose_name = "Service"
        verbose_name_plural = "Services"
        ordering = ("direction", "name")

    def __str__(self) -> str:
        return f"{self.name} – {self.direction.name}"


class Function(models.Model):
    title = models.CharField(max_length=120, unique=True, verbose_name="Intitulé")
    summary = models.TextField(blank=True, verbose_name="Résumé")

    class Meta:
        verbose_name = "Fonction"
        verbose_name_plural = "Fonctions"
        ordering = ("title",)

    def __str__(self) -> str:
        return self.title


class ContractType(models.Model):
    name = models.CharField(max_length=80, unique=True, verbose_name="Nom")
    duration_months = models.PositiveSmallIntegerField(
        null=True, blank=True, verbose_name="Durée (mois)"
    )
    description = models.TextField(blank=True, verbose_name="Description")

    class Meta:
        verbose_name = "Type de contrat"
        verbose_name_plural = "Types de contrat"
        ordering = ("name",)

    def __str__(self) -> str:
        return self.name


class Employee(models.Model):
    GENDER_CHOICES = (
        ("M", "Masculin"),
        ("F", "Féminin"),
        ("O", "Autre"),
    )

    # Identité
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="employee_profile",
        verbose_name="Compte utilisateur associé",
    )
    first_name = models.CharField(max_length=150, verbose_name="Prénom")
    last_name = models.CharField(max_length=150, verbose_name="Nom de famille")
    STATUS_CHOICES = (
        ("active", "Actif"),
        ("on_leave", "En congé"),
        ("terminated", "Terminé"),
        ("inactive", "Inactif"),
    )

    # État civil
    photo = models.ImageField(
        upload_to="employees/photos/", blank=True, null=True, verbose_name="Photo"
    )
    matricule = models.CharField(max_length=32, unique=True, verbose_name="Matricule", null=True, blank=True)
    gender = models.CharField(
        max_length=1, choices=GENDER_CHOICES, verbose_name="Genre", default="O"
    )
    birth_date = models.DateField(
        null=True, blank=True, verbose_name="Date de naissance"
    )
    nationality = models.CharField(max_length=80, blank=True, verbose_name="Nationalité")

    # Coordonnées
    email = models.EmailField(unique=True, verbose_name="Email professionnel", null=True, blank=True)
    phone = models.CharField(max_length=30, blank=True, verbose_name="Téléphone")
    address = models.TextField(blank=True, verbose_name="Adresse")
    country_of_employment = models.CharField(
        max_length=80, blank=True, verbose_name="Pays d’emploi"
    )

    # Emploi
    job_title = models.CharField(max_length=120, blank=True, verbose_name="Intitulé de poste")
    function = models.ForeignKey(
        Function,
        on_delete=models.PROTECT,
        related_name="employees",
        verbose_name="Fonction",
        null=True,  # Temporarily nullable to avoid migration issues if data exists
    )
    contract_type = models.ForeignKey(
        ContractType,
        on_delete=models.PROTECT,
        related_name="employees",
        verbose_name="Type de contrat",
        null=True,
    )
    hire_date = models.DateField(
        null=True, blank=True, verbose_name="Date d'embauche"
    )
    contract_end_date = models.DateField(
        blank=True, null=True, verbose_name="Date de fin de contrat"
    )
    status = models.CharField(
        max_length=20, choices=STATUS_CHOICES, default="active", verbose_name="Statut RH"
    )
    
    # Hiérarchie & Organisation
    manager = models.ForeignKey(
        "self",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="subordinates",
        verbose_name="Manager (N+1)",
    )
    team = models.ForeignKey(
        Team,
        on_delete=models.SET_NULL,
        related_name="employees",
        blank=True,
        null=True,
        verbose_name="Équipe",
    )
    office = models.ForeignKey(
        Office,
        on_delete=models.SET_NULL,
        related_name="employees",
        blank=True,
        null=True,
        verbose_name="Bureau",
    )
    site = models.ForeignKey(
        Site, on_delete=models.PROTECT, related_name="employees", verbose_name="Site", null=True, blank=True
    )
    direction = models.ForeignKey(
        Direction,
        on_delete=models.PROTECT,
        related_name="employees",
        blank=True,
        null=True,
        verbose_name="Direction",
    )
    service = models.ForeignKey(
        Service,
        on_delete=models.PROTECT,
        related_name="employees",
        blank=True,
        null=True,
        verbose_name="Service",
    )

    # Paramètres
    working_days = models.CharField(
        max_length=200, 
        blank=True, 
        verbose_name="Jours travaillés",
        help_text="Ex: Lundi, Mardi, Mercredi, Jeudi, Vendredi"
    )
    is_visible = models.BooleanField(
        default=True, verbose_name="Visible dans l'annuaire"
    )

    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Créé le")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Mis à jour le")

    class Meta:
        verbose_name = "Employé"
        verbose_name_plural = "Employés"
        ordering = ("matricule", "last_name", "first_name")

    def __str__(self) -> str:
        return f"{self.first_name} {self.last_name} ({self.matricule})"

    @property
    def full_name(self) -> str:
        return f"{self.first_name} {self.last_name}"


class EmployeeDocument(models.Model):
    employee = models.ForeignKey(
        Employee, on_delete=models.CASCADE, related_name="documents", verbose_name="Employé"
    )
    title = models.CharField(max_length=120, verbose_name="Titre du document")
    document_type = models.CharField(
        max_length=50,
        choices=[
            ("contract", "Contrat"),
            ("id", "Pièce d'identité"),
            ("diploma", "Diplôme"),
            ("certification", "Certification"),
            ("other", "Autre"),
        ],
        default="other",
        verbose_name="Type de document",
    )
    file = models.FileField(upload_to="employees/documents/", verbose_name="Fichier")
    added_at = models.DateField(auto_now_add=True, verbose_name="Ajouté le")
    comment = models.TextField(blank=True, verbose_name="Commentaire")

    class Meta:
        verbose_name = "Document Employé"
        verbose_name_plural = "Documents Employé"

    def __str__(self):
        return f"{self.title} ({self.employee})"


class EmployeePayroll(models.Model):
    employee = models.ForeignKey(
        Employee, on_delete=models.CASCADE, related_name="payroll_info", verbose_name="Employé"
    )
    salary = models.DecimalField(
        max_digits=12, decimal_places=2, verbose_name="Salaire (montant)"
    )
    currency = models.ForeignKey(
        Currency, 
        on_delete=models.SET_NULL, 
        null=True, 
        verbose_name="Devise"
    )
    frequency = models.ForeignKey(
        SalaryFrequency,
        on_delete=models.SET_NULL,
        null=True,
        verbose_name="Fréquence"
    )
    start_date = models.DateField(verbose_name="Date de début")
    bank_info = models.TextField(blank=True, verbose_name="Informations bancaires")
    is_active = models.BooleanField(default=True, verbose_name="Actif")

    class Meta:
        verbose_name = "Information de Paie"
        verbose_name_plural = "Informations de Paie"

    def __str__(self):
        return f"Paie de {self.employee}"


class EmployeeReview(models.Model):
    employee = models.ForeignKey(
        Employee, 
        on_delete=models.CASCADE, 
        related_name="reviews", 
        verbose_name="Employé évalué"
    )
    reviewer = models.ForeignKey(
        Employee, 
        on_delete=models.SET_NULL, 
        null=True, 
        related_name="given_reviews", 
        verbose_name="Évaluateur"
    )
    review_date = models.DateField(verbose_name="Date de l'évaluation")
    score = models.CharField(
        max_length=10, 
        help_text="Ex: 4.5/5, 90%, A", 
        verbose_name="Note / Score"
    )
    comments = models.TextField(verbose_name="Commentaires")

    class Meta:
        verbose_name = "Évaluation"
        verbose_name_plural = "Évaluations"

    def __str__(self):
        return f"Évaluation de {self.employee} au {self.review_date}"
