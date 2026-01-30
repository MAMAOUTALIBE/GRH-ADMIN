from rest_framework import serializers

from apps.employees.serializers import EmployeeSerializer

from .models import (
    Training,
    TrainingCertificate,
    TrainingEnrollment,
    TrainingModule,
    TrainingProvider,
    TrainingType,
)


class TrainingTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrainingType
        fields = [
            "id",
            "name",
            "description",
            "is_active",
        ]


class TrainingProviderSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrainingProvider
        fields = [
            "id",
            "name",
            "email",
            "phone",
            "address",
            "website",
            "is_active",
        ]


class TrainingModuleSerializer(serializers.ModelSerializer):
    training_type_details = TrainingTypeSerializer(source="training_type", read_only=True)
    provider_details = TrainingProviderSerializer(source="provider", read_only=True)

    class Meta:
        model = TrainingModule
        fields = [
            "id",
            "title",
            "description",
            "duration_hours",
            "training_type",
            "training_type_details",
            "provider",
            "provider_details",
            "is_active",
        ]


class TrainingEnrollmentSerializer(serializers.ModelSerializer):
    employee_details = EmployeeSerializer(source="employee", read_only=True)
    enrolled_by = serializers.SerializerMethodField()
    training_title = serializers.CharField(source="training.title", read_only=True)

    class Meta:
        model = TrainingEnrollment
        fields = [
            "id",
            "training",
            "employee",
            "employee_details",
            "training_title",
            "status",
            "notes",
            "enrolled_at",
            "enrolled_by",
        ]
        read_only_fields = ["enrolled_at", "enrolled_by"]

    def get_enrolled_by(self, obj):
        return getattr(obj.employee, "full_name", str(obj.employee))


class TrainingCertificateSerializer(serializers.ModelSerializer):
    file_url = serializers.SerializerMethodField()
    enrollment_details = TrainingEnrollmentSerializer(source="enrollment", read_only=True)

    class Meta:
        model = TrainingCertificate
        fields = [
            "id",
            "enrollment",
            "enrollment_details",
            "certificate_number",
            "issued_at",
            "file_url",
            "status",
            "generated_by",
        ]
        read_only_fields = [
            "certificate_number",
            "issued_at",
            "generated_by",
        ]

    def get_file_url(self, obj):
        if not obj.file:
            return None
        request = self.context.get("request")
        url = obj.file.url
        if request:
            return request.build_absolute_uri(url)
        return url


class TrainingSerializer(serializers.ModelSerializer):
    training_type_details = TrainingTypeSerializer(source="training_type", read_only=True)
    provider_details = TrainingProviderSerializer(source="provider", read_only=True)
    module_details = TrainingModuleSerializer(source="module", read_only=True)
    enrollments = TrainingEnrollmentSerializer(many=True, read_only=True)
    enrollment_count = serializers.IntegerField(source="enrollments.count", read_only=True)
    employees = serializers.ListField(
        child=serializers.IntegerField(), write_only=True, required=False
    )

    class Meta:
        model = Training
        fields = [
            "id",
            "title",
            "training_type",
            "training_type_details",
            "provider",
            "provider_details",
            "module",
            "module_details",
            "start_date",
            "end_date",
            "location",
            "capacity",
            "status",
            "description",
            "enrollments",
            "enrollment_count",
            "mode",
            "trainer",
            "cost",
            "currency",
            "duration",
            "employees",
        ]

    def validate(self, attrs):
        if not attrs.get("title"):
            training_type = attrs.get("training_type")
            start_date = attrs.get("start_date")
            if training_type:
                attrs["title"] = f"{training_type.name}"
                if start_date:
                    attrs["title"] += f" - {start_date.strftime('%d/%m/%Y')}"
            else:
                attrs["title"] = "Formation"
        return attrs

    def create(self, validated_data):
        employees_data = validated_data.pop("employees", [])
        training = Training.objects.create(**validated_data)
        
        for emp_id in employees_data:
             TrainingEnrollment.objects.create(
                 training=training,
                 employee_id=emp_id,
                 status=TrainingEnrollment.STATUS_PENDING
             )
        return training

    def update(self, instance, validated_data):
        employees_data = validated_data.pop("employees", None)
        instance = super().update(instance, validated_data)
        
        if employees_data is not None:
            current_ids = set(instance.enrollments.values_list('employee_id', flat=True))
            new_ids = set(employees_data)
            
            to_add = new_ids - current_ids
            to_remove = current_ids - new_ids
            
            for emp_id in to_add:
                 TrainingEnrollment.objects.create(
                     training=instance,
                     employee_id=emp_id,
                     status=TrainingEnrollment.STATUS_PENDING
                 )
            
            if to_remove:
                TrainingEnrollment.objects.filter(
                    training=instance, 
                    employee_id__in=to_remove
                ).delete()
            
        return instance
