from rest_framework import serializers

from .models import (
    Country,
    Currency,
    Direction,
    DocumentRH,
    Employee,
    EmployeePayroll,
    EmployeeReview,
    EmploymentType,
    Function,
    ContractType,
    Office,
    SalaryFrequency,
    Service,
    Site,
    Team,
    LineManager,
)


class DocumentRHSerializer(serializers.ModelSerializer):
    file_url = serializers.SerializerMethodField()
    type_document_label = serializers.CharField(
        source="get_type_document_display", read_only=True
    )
    source_label = serializers.CharField(source="get_source_display", read_only=True)
    document_type = serializers.CharField(source="type_document", read_only=True)
    added_at = serializers.DateTimeField(source="created_at", read_only=True)

    class Meta:
        model = DocumentRH
        fields = [
            "document_type",
            "id",
            "title",
            "description",
            "type_document",
            "type_document_label",
            "source",
            "source_label",
            "date_document",
            "employee",
            "leave",
            "training",
            "review",
            "is_global_document",
            "is_active",
            "is_deleted",
            "created_by",
            "created_at",
            "updated_at",
            "file",
            "file_url",
            "added_at",
        ]
        read_only_fields = (
            "source",
            "type_document_label",
            "source_label",
            "is_deleted",
            "created_by",
            "created_at",
            "updated_at",
        )

    def get_file_url(self, obj):
        if not obj.file:
            return None
        url = obj.file.url
        request = self.context.get("request")
        if request:
            return request.build_absolute_uri(url)
        return url


class EmployeePayrollSerializer(serializers.ModelSerializer):
    amount = serializers.DecimalField(
        source="salary", max_digits=12, decimal_places=2, read_only=True
    )
    currency_label = serializers.CharField(
        source="currency.name", read_only=True, default=""
    )
    frequency_label = serializers.CharField(
        source="frequency.name", read_only=True, default=""
    )
    document_url = serializers.SerializerMethodField()

    class Meta:
        model = EmployeePayroll
        fields = [
            "id",
            "salary",
            "amount",
            "currency",
            "currency_label",
            "frequency",
            "frequency_label",
            "start_date",
            "bank_info",
            "document_url",
            "is_active",
            "created_at",
            "updated_at",
        ]
        read_only_fields = (
            "amount",
            "currency_label",
            "frequency_label",
            "document_url",
            "created_at",
            "updated_at",
        )

    def get_document_url(self, obj):
        if not obj.document:
            return None
        request = self.context.get("request")
        url = obj.document.url
        if request:
            return request.build_absolute_uri(url)
        return url


class EmployeeReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmployeeReview
        fields = "__all__"


class SiteSerializer(serializers.ModelSerializer):
    code = serializers.CharField(source="reference_code", read_only=True)

    class Meta:
        model = Site
        fields = ["id", "name", "reference_code", "code", "location", "notes"]


class DirectionSerializer(serializers.ModelSerializer):
    code = serializers.SerializerMethodField()

    class Meta:
        model = Direction
        fields = ["id", "name", "site", "description", "code"]

    def get_code(self, obj):
        return str(obj.pk)


class ServiceSerializer(serializers.ModelSerializer):
    code = serializers.SerializerMethodField()

    class Meta:
        model = Service
        fields = ["id", "name", "direction", "description", "code"]

    def get_code(self, obj):
        return str(obj.pk)


class FunctionSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source="title")
    code = serializers.SerializerMethodField()

    class Meta:
        model = Function
        fields = ["id", "title", "summary", "name", "code"]

    def get_code(self, obj):
        return str(obj.pk)


class ContractTypeSerializer(serializers.ModelSerializer):
    code = serializers.SerializerMethodField()

    class Meta:
        model = ContractType
        fields = ["id", "name", "duration_months", "description", "code"]

    def get_code(self, obj):
        return str(obj.pk)


class TeamSerializer(serializers.ModelSerializer):
    members_count = serializers.SerializerMethodField()
    members = serializers.SerializerMethodField()
    member_ids = serializers.ListField(
        child=serializers.IntegerField(), write_only=True, required=False
    )
    
    class Meta:
        model = Team
        fields = "__all__"
        
    def get_members_count(self, obj):
        return obj.employees.count()
        
    def get_members(self, obj):
        employees = obj.employees.all()
        return EmployeeListSerializer(employees, many=True).data

    def create(self, validated_data):
        member_ids = validated_data.pop("member_ids", None)
        team = super().create(validated_data)
        if member_ids is not None:
            Employee.objects.filter(id__in=member_ids).update(team=team)
        return team

    def update(self, instance, validated_data):
        member_ids = validated_data.pop("member_ids", None)
        team = super().update(instance, validated_data)
        if member_ids is not None:
            instance.employees.exclude(id__in=member_ids).update(team=None)
            Employee.objects.filter(id__in=member_ids).update(team=team)
        return team

class OfficeSerializer(serializers.ModelSerializer):
    members_count = serializers.SerializerMethodField()
    employees_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Office
        fields = "__all__"

    def get_members_count(self, obj):
        return obj.employees.count()

    def get_employees_count(self, obj):
        return obj.employees.count()

class EmployeeListSerializer(serializers.ModelSerializer):
    """Serializer for simplified list views without deep nesting"""

    class Meta:
        model = Employee
        fields = ["id", "first_name", "last_name", "matricule", "photo", "job_title", "email"]



class CurrencySerializer(serializers.ModelSerializer):
    class Meta:
        model = Currency
        fields = "__all__"


class EmploymentTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmploymentType
        fields = "__all__"


class CountrySerializer(serializers.ModelSerializer):
    class Meta:
        model = Country
        fields = "__all__"


class SalaryFrequencySerializer(serializers.ModelSerializer):
    class Meta:
        model = SalaryFrequency
        fields = "__all__"


class LineManagerSerializer(serializers.ModelSerializer):
    class Meta:
        model = LineManager
        fields = "__all__"


class EmployeeSerializer(serializers.ModelSerializer):
    # Alias champs FR
    sexe = serializers.CharField(source="gender")
    date_naissance = serializers.DateField(source="birth_date", allow_null=True, required=False)
    date_embauche = serializers.DateField(source="hire_date", allow_null=True, required=False)
    statut = serializers.CharField(source="status")
    situation_matrimoniale = serializers.CharField(source="marital_status", required=False)
    fonction = serializers.PrimaryKeyRelatedField(
        source="function", queryset=Function.objects.all(), allow_null=True, required=False
    )
    type_contrat = serializers.PrimaryKeyRelatedField(
        source="contract_type", queryset=ContractType.objects.all(), allow_null=True, required=False
    )
    employment_type = serializers.PrimaryKeyRelatedField(
        queryset=EmploymentType.objects.all(), allow_null=True, required=False
    )
    line_manager = serializers.PrimaryKeyRelatedField(
        queryset=LineManager.objects.all(), allow_null=True, required=False
    )
    office_name = serializers.PrimaryKeyRelatedField(
        source="office", queryset=Office.objects.all(), allow_null=True, required=False
    )
    salary_currency = serializers.PrimaryKeyRelatedField(
        queryset=Currency.objects.all(), allow_null=True, required=False
    )
    salary_frequency = serializers.PrimaryKeyRelatedField(
        queryset=SalaryFrequency.objects.all(), allow_null=True, required=False
    )

    photo = serializers.ImageField(required=False, allow_null=True)
    full_name = serializers.ReadOnlyField()

    # Nested fields for read operations
    documents = DocumentRHSerializer(many=True, read_only=True)
    payroll_info = EmployeePayrollSerializer(many=True, read_only=True)
    reviews = EmployeeReviewSerializer(many=True, read_only=True)

    # Detailed representations
    function_details = FunctionSerializer(source="function", read_only=True)
    contract_type_details = ContractTypeSerializer(source="contract_type", read_only=True)
    team_details = TeamSerializer(source="team", read_only=True)
    employment_type_details = EmploymentTypeSerializer(source="employment_type", read_only=True)
    office_details = OfficeSerializer(source="office", read_only=True)
    line_manager_details = LineManagerSerializer(source="line_manager", read_only=True)
    manager_details = serializers.SerializerMethodField()
    reportees = serializers.SerializerMethodField()

    class Meta:
        model = Employee
        fields = [
            "id",
            "matricule",
            "full_name",
            "first_name",
            "last_name",
            "sexe",
            "date_naissance",
            "nationality",
            "date_embauche",
            "contract_end_date",
            "statut",
            "marital_status", 
            "situation_matrimoniale",
            "children_count",
            "social_security_number",
            "national_id",
            "email",
            "phone",
            "address",
            "emergency_contact_name",
            "emergency_contact_phone",
            "photo",
            "site",
            "direction",
            "service",
            "fonction",
            "type_contrat",
            "country_of_employment",
            "job_title",
            "employment_type",
            "team",
            "manager",
            "line_manager",
            "office_name",
            "salary_currency",
            "salary_amount",
            "salary_frequency",
            "bank_name",
            "bank_iban",
            "bank_bic",
            "working_days",
            "is_visible",
            # Nested Data
            "documents",
            "payroll_info",
            "reviews",
            # Read-only details
            "function_details",
            "contract_type_details",
            "employment_type_details",
            "team_details",
            "office_details",
            "line_manager_details",
            "manager_details",
            "reportees",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ("created_at", "updated_at")

    def _resolve_instance(self, model, value):
        if value in (None, ""):
            return None
        # try by code
        if hasattr(model, "code"):
            obj = model.objects.filter(code=value).first()
            if obj:
                return obj
        # try reference_code (Site)
        if hasattr(model, "reference_code"):
            obj = model.objects.filter(reference_code=value).first()
            if obj:
                return obj
        # fallback pk
        try:
            return model.objects.get(pk=value)
        except Exception:
            return None

    def validate(self, attrs):
        data = attrs.copy()
        request_data = self.initial_data

        # Résolution par code pour les sélections
        for field_name, model in [
            ("site", Site),
            ("direction", Direction),
            ("service", Service),
            ("function", Function),
            ("contract_type", ContractType),
            ("employment_type", EmploymentType),
            ("team", Team),
            ("office", Office),
            ("line_manager", LineManager),
            ("salary_currency", Currency),
            ("salary_frequency", SalaryFrequency),
        ]:
            incoming_key = field_name
            # mapping for aliases
            alias_map = {
                "function": "fonction",
                "contract_type": "type_contrat",
                "office": "office_name",
            }
            if incoming_key in alias_map:
                incoming_key = alias_map[incoming_key]

            raw_value = request_data.get(incoming_key)
            if raw_value is not None:
                resolved = self._resolve_instance(model, raw_value)
                data[field_name] = resolved

        # Statut déjà en français; s'assurer qu'il est stocké dans status
        if "statut" in request_data:
            data["status"] = request_data.get("statut")

        # Genre
        if "sexe" in request_data:
            data["gender"] = request_data.get("sexe")

        # Dates alias
        if "date_naissance" in request_data:
            data["birth_date"] = request_data.get("date_naissance")
        if "date_embauche" in request_data:
            data["hire_date"] = request_data.get("date_embauche")

        return super().validate(data)

    def to_representation(self, instance):
        rep = super().to_representation(instance)
        # Renommer certains champs pour coller au front et éviter les valeurs nulles
        rep["office_name"] = instance.office.code if instance.office else ""
        rep["team"] = instance.team.code if instance.team else rep.get("team") or ""
        rep["employment_type"] = (
            instance.employment_type.code if instance.employment_type else rep.get("employment_type") or ""
        )
        rep["line_manager"] = (
            instance.line_manager.code if instance.line_manager else rep.get("line_manager") or ""
        )
        rep["salary_currency"] = (
            instance.salary_currency.code if instance.salary_currency else rep.get("salary_currency") or ""
        )
        rep["salary_frequency"] = (
            instance.salary_frequency.code if instance.salary_frequency else rep.get("salary_frequency") or ""
        )
        rep["salary_amount"] = rep.get("salary_amount") or ""
        rep["statut"] = rep.get("statut") or "actif"
        return rep

    def get_manager_details(self, obj):
        if obj.manager:
            return {
                "id": obj.manager.id,
                "name": obj.manager.full_name,
                "photo": obj.manager.photo.url if obj.manager.photo else None,
            }
        return None

    def get_reportees(self, obj):
        employees = obj.subordinates.all()
        return EmployeeListSerializer(employees, many=True).data
