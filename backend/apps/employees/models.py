from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.validators import FileExtensionValidator
from django.db import models
from django.utils import timezone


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
        # Génère un code unique si absent ou en collision
        if not self.code:
            base_code = slugify(self.name).upper().replace("-", "_") or "CODE"
        else:
            base_code = self.code

        candidate = base_code
        suffix = 1
        # Boucle jusqu'à obtenir un code libre (en excluant l'instance courante)
        while self.__class__.objects.exclude(pk=self.pk).filter(code=candidate).exists():
            suffix += 1
            candidate = f"{base_code}_{suffix}"

        self.code = candidate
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
    description = models.TextField(
        blank=True, verbose_name="Description", db_column="comment"
    )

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

    STATUS_CHOICES = (
        ("actif", "Actif"),
        ("en_conge", "En congé"),
        ("quittant", "Quitte l'organisation"),
        ("inactif", "Inactif"),
    )

    MARITAL_STATUS_CHOICES = (
        ("single", "Célibataire"),
        ("married", "Marié(e)"),
        ("divorced", "Divorcé(e)"),
        ("widowed", "Veuf/Veuve"),
    )

    IDENTIFICATION_TYPE_CHOICES = (
        ("CNI", "Carte Nationale d'Identité"),
        ("PASSEPORT", "Passeport"),
        ("CARTE_SEJOUR", "Carte de Séjour"),
        ("PERMIS", "Permis de Conduire"),
        ("AUTRE", "Autre"),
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
    marital_status = models.CharField(
        max_length=20, choices=MARITAL_STATUS_CHOICES, default="single", verbose_name="Situation matrimoniale"
    )
    children_count = models.PositiveSmallIntegerField(default=0, verbose_name="Nombre d'enfants")
    social_security_number = models.CharField(max_length=50, blank=True, verbose_name="N° Sécurité Sociale (CNSS)")
    identification_type = models.CharField(
        max_length=20, choices=IDENTIFICATION_TYPE_CHOICES, default="CNI", verbose_name="Type de pièce d'identité"
    )
    national_id = models.CharField(max_length=50, blank=True, verbose_name="N° Identité Nationale (CNI/Passeport)")

    # Coordonnées
    email = models.EmailField(unique=True, verbose_name="Email professionnel", null=True, blank=True)
    phone = models.CharField(max_length=30, blank=True, verbose_name="Téléphone")
    address = models.TextField(blank=True, verbose_name="Adresse")
    country_of_employment = models.CharField(
        max_length=80, blank=True, verbose_name="Pays d’emploi"
    )
    emergency_contact_name = models.CharField(max_length=150, blank=True, verbose_name="Contact d'urgence (Nom)")
    emergency_contact_phone = models.CharField(max_length=30, blank=True, verbose_name="Contact d'urgence (Tél)")
    emergency_contact_relation = models.CharField(max_length=50, blank=True, verbose_name="Contact d'urgence (Lien)")

    # Emploi
    job_title = models.CharField(max_length=120, blank=True, verbose_name="Intitulé de poste")
    function = models.ForeignKey(
        Function,
        on_delete=models.PROTECT,
        related_name="employees",
        verbose_name="Fonction",
        null=True,
        blank=True,
    )
    contract_type = models.ForeignKey(
        ContractType,
        on_delete=models.PROTECT,
        related_name="employees",
        verbose_name="Type de contrat",
        null=True,
        blank=True,
    )
    employment_type = models.ForeignKey(
        EmploymentType,
        on_delete=models.SET_NULL,
        related_name="employees",
        verbose_name="Type d'emploi",
        null=True,
        blank=True,
    )
    hire_date = models.DateField(
        null=True, blank=True, verbose_name="Date d'embauche"
    )
    contract_end_date = models.DateField(
        blank=True, null=True, verbose_name="Date de fin de contrat"
    )
    status = models.CharField(
        max_length=20, choices=STATUS_CHOICES, default="actif", verbose_name="Statut RH"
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
    line_manager = models.ForeignKey(
        LineManager,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="employees",
        verbose_name="Responsable hiérarchique",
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

    # Paie
    salary_currency = models.ForeignKey(
        Currency,
        on_delete=models.SET_NULL,
        related_name="employee_salaries",
        null=True,
        blank=True,
        verbose_name="Devise de salaire",
    )
    salary_amount = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        null=True,
        blank=True,
        verbose_name="Montant de salaire",
    )
    salary_frequency = models.ForeignKey(
        SalaryFrequency,
        on_delete=models.SET_NULL,
        related_name="employee_salaries",
        null=True,
        blank=True,
        verbose_name="Fréquence salariale",
    )
    bank_name = models.CharField(max_length=100, blank=True, verbose_name="Nom de la banque")
    bank_iban = models.CharField(max_length=50, blank=True, verbose_name="IBAN / RIB")
    bank_bic = models.CharField(max_length=20, blank=True, verbose_name="Code BIC/SWIFT")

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

    created_at = models.DateField(auto_now_add=True, verbose_name="Créé le")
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


class Contract(models.Model):
    employee = models.ForeignKey(
        Employee, 
        on_delete=models.CASCADE, 
        related_name="contracts",
        verbose_name="Employé"
    )
    contract_type = models.ForeignKey(
        ContractType,
        on_delete=models.PROTECT,
        verbose_name="Type de contrat"
    )
    start_date = models.DateField(verbose_name="Date de début")
    end_date = models.DateField(null=True, blank=True, verbose_name="Date de fin")
    is_current = models.BooleanField(default=False, verbose_name="Contrat actuel")
    wage = models.DecimalField(
        max_digits=12, 
        decimal_places=2, 
        null=True, 
        blank=True, 
        verbose_name="Salaire contractuel"
    )
    document = models.FileField(
        upload_to="contracts/",
        blank=True,
        null=True,
        verbose_name="Document (PDF)"
    )
    notes = models.TextField(blank=True, verbose_name="Notes")

    created_at = models.DateField(auto_now_add=True, verbose_name="Créé le")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Mis à jour le")

    class Meta:
        verbose_name = "Contrat"
        verbose_name_plural = "Contrats"
        ordering = ("-start_date",)

    def __str__(self):
        return f"Contrat {self.contract_type} - {self.employee}"

    def save(self, *args, **kwargs):
        if self.is_current:
            # Mark other contracts as not current
            Contract.objects.filter(employee=self.employee).exclude(pk=self.pk).update(is_current=False)
        super().save(*args, **kwargs)


def document_upload_path(instance: "DocumentRH", filename: str) -> str:
    doc_type = (instance.type_document or "autre").lower().replace(" ", "_")
    date = instance.date_document or timezone.now().date()
    return f"rh_documents/{doc_type}/{date.year}/{date.month}/{filename}"


class DocumentRHQuerySet(models.QuerySet):
    def active(self):
        return self.filter(is_deleted=False, is_active=True)


class DocumentRHManager(models.Manager):
    def get_queryset(self):
        return DocumentRHQuerySet(self.model, using=self._db).filter(is_deleted=False)


class DocumentRH(models.Model):
    class DocumentType(models.TextChoices):
        CONTRACT = "CONTRAT", "Contrat de travail"
        IDENTITY = "PIECE_IDENTITE", "Pièce d'identité"
        DIPLOMA = "DIPLOME", "Diplôme"
        CERTIFICATION = "CERTIFICATION", "Certification"
        PAYSLIP = "FICHE_PAIE", "Fiche de paie"
        LEAVE = "CONGE", "Document de congé"
        TRAINING = "FORMATION", "Document de formation"
        REVIEW = "EVALUATION", "Compte rendu d'évaluation"
        GLOBAL = "ENTREPRISE", "Document entreprise"
        OTHER = "AUTRE", "Autre"

    class Source(models.TextChoices):
        UPLOAD_ADMIN = "UPLOAD_ADMIN", "Téléversement RH"
        AUTO_SYSTEM = "AUTO_SYSTEM", "Généré automatiquement"

    employee = models.ForeignKey(
        Employee,
        on_delete=models.CASCADE,
        related_name="documents",
        verbose_name="Employé",
        null=True,
        blank=True,
    )
    leave = models.ForeignKey(
        "leaves.LeaveRequest",
        on_delete=models.CASCADE,
        related_name="documents",
        verbose_name="Congé associé",
        null=True,
        blank=True,
    )
    training = models.ForeignKey(
        "trainings.Training",
        on_delete=models.CASCADE,
        related_name="documents",
        verbose_name="Formation associée",
        null=True,
        blank=True,
    )
    review = models.ForeignKey(
        "reviews.Review",
        on_delete=models.CASCADE,
        related_name="documents",
        verbose_name="Évaluation associée",
        null=True,
        blank=True,
    )
    type_document = models.CharField(
        max_length=50,
        choices=DocumentType.choices,
        default=DocumentType.OTHER,
        verbose_name="Type de document",
        db_column="document_type",
    )
    source = models.CharField(
        max_length=25,
        choices=Source.choices,
        default=Source.UPLOAD_ADMIN,
        verbose_name="Origine",
    )
    title = models.CharField(max_length=200, verbose_name="Titre du document")
    description = models.TextField(
        blank=True, verbose_name="Description", db_column="comment"
    )
    file = models.FileField(
        upload_to=document_upload_path,
        verbose_name="Fichier",
        validators=[
            FileExtensionValidator(allowed_extensions=["pdf", "jpg", "jpeg", "png"])
        ],
        help_text="PDF, JPG ou PNG",
    )
    date_document = models.DateField(
        default=timezone.now, verbose_name="Date du document"
    )
    is_global_document = models.BooleanField(
        default=False, verbose_name="Document global entreprise"
    )
    is_active = models.BooleanField(default=True, verbose_name="Actif")
    is_deleted = models.BooleanField(default=False, verbose_name="Supprimé")
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="created_documents",
        verbose_name="Créé par",
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Créé le")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Mis à jour le")

    objects = DocumentRHManager()
    all_objects = models.Manager()

    class Meta:
        verbose_name = "Document RH"
        verbose_name_plural = "Documents RH"
        ordering = ("-created_at",)
        db_table = "employees_employeedocument"

    def __str__(self):
        return f"{self.title} ({self.get_type_document_display()})"

    def clean(self):
        super().clean()
        if not self.is_global_document and not any(
            [self.employee, self.leave, self.training, self.review]
        ):
            raise ValidationError(
                "Un document RH doit être lié à un employé, un congé, une formation, "
                "une évaluation ou marqué comme document global."
            )

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def soft_delete(self):
        self.is_deleted = True
        self.is_active = False
        self.save(update_fields=["is_deleted", "is_active", "updated_at"])

    def hard_delete(self):
        super().delete()

    def delete(self, *args, **kwargs):
        self.soft_delete()

    @property
    def type_document_label(self):
        return self.get_type_document_display()

    @property
    def source_label(self):
        return self.get_source_display()


class EmployeeDocument(DocumentRH):
    class Meta:
        proxy = True
        verbose_name = "Document Employé"
        verbose_name_plural = "Documents Employé"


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
    document = models.FileField(
        upload_to="payroll/",
        verbose_name="Document de paie",
        blank=True,
        null=True,
    )
    is_active = models.BooleanField(default=True, verbose_name="Actif")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Créé le")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Mis à jour le")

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
