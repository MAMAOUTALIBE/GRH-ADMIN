from rest_framework import serializers

from .models import (
    Country,
    Currency,
    Direction,
    Employee,
    EmployeeDocument,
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
)


class EmployeeDocumentSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmployeeDocument
        fields = "__all__"


class EmployeePayrollSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmployeePayroll
        fields = "__all__"


class EmployeeReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmployeeReview
        fields = "__all__"


class SiteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Site
        fields = "__all__"


class DirectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Direction
        fields = "__all__"


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = "__all__"


class FunctionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Function
        fields = "__all__"


class ContractTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContractType
        fields = "__all__"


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
        # Return all members for the team
        employees = obj.employees.all()
        # Use a simplified serializer to prevent recursion
        return EmployeeListSerializer(employees, many=True).data

    def create(self, validated_data):
        member_ids = validated_data.pop("member_ids", None)
        team = super().create(validated_data)
        if member_ids is not None:
            # Set this team for the provided employees
            Employee.objects.filter(id__in=member_ids).update(team=team)
        return team

    def update(self, instance, validated_data):
        member_ids = validated_data.pop("member_ids", None)
        team = super().update(instance, validated_data)
        if member_ids is not None:
             # 1. Clear team from employees who were members but are not in the new list
             instance.employees.exclude(id__in=member_ids).update(team=None)
             # 2. Set team for the provided employees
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


class LineManagerSerializer(serializers.Serializer):
     pass # Deprecated model

class EmployeeSerializer(serializers.ModelSerializer):
    photo = serializers.ImageField(required=False, allow_null=True)
    full_name = serializers.ReadOnlyField()
    
    # Nested fields for read operations
    documents = EmployeeDocumentSerializer(many=True, read_only=True)
    payroll_info = EmployeePayrollSerializer(many=True, read_only=True)
    reviews = EmployeeReviewSerializer(many=True, read_only=True)
    
    # Detailed representations
    function_details = FunctionSerializer(source="function", read_only=True)
    contract_type_details = ContractTypeSerializer(source="contract_type", read_only=True)
    team_details = TeamSerializer(source="team", read_only=True)
    manager_details = serializers.SerializerMethodField()

    class Meta:
        model = Employee
        fields = [
            "id",
            "matricule",
            "full_name",
            "first_name",
            "last_name",
            "gender",
            "birth_date",
            "nationality",
            "hire_date",
            "contract_end_date",
            "status",
            "email",
            "phone",
            "address",
            "photo",
            "site",
            "direction",
            "service",
            "function",
            "contract_type",
            "country_of_employment",
            "job_title",
            "team",
            "manager",
            "office",
            "working_days",
            "is_visible",
            # Nested Data
            "documents",
            "payroll_info",
            "reviews",
            # Read-only details
            "function_details",
            "contract_type_details",
            "team_details",
            "manager_details",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ("created_at", "updated_at")

    def get_manager_details(self, obj):
        if obj.manager:
            return {
                "id": obj.manager.id,
                "name": obj.manager.full_name,
                "photo": obj.manager.photo.url if obj.manager.photo else None
            }
        return None

