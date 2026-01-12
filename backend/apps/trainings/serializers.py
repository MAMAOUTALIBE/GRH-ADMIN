from rest_framework import serializers
from .models import Training, TrainingType, TrainingParticipant
from apps.employees.serializers import EmployeeSerializer
from apps.employees.models import Employee


class TrainingTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrainingType
        fields = "__all__"


class TrainingParticipantSerializer(serializers.ModelSerializer):
    employee_details = EmployeeSerializer(source="employee", read_only=True)
    
    class Meta:
        model = TrainingParticipant
        fields = "__all__"


class TrainingSerializer(serializers.ModelSerializer):
    training_type_details = TrainingTypeSerializer(source="training_type", read_only=True)
    
    # Write: List of Employee IDs
    employees = serializers.PrimaryKeyRelatedField(
        queryset=Employee.objects.all(), 
        many=True, 
        write_only=True,
        required=False
    )
    
    # Read: Detailed list
    employees_details = EmployeeSerializer(source="employees", many=True, read_only=True)
    participants_details = TrainingParticipantSerializer(source="trainingparticipant_set", many=True, read_only=True)

    class Meta:
        model = Training
        fields = "__all__"

    def create(self, validated_data):
        employees = validated_data.pop('employees', [])
        training = Training.objects.create(**validated_data)
        
        for employee in employees:
            TrainingParticipant.objects.create(training=training, employee=employee)
            
        return training

    def update(self, instance, validated_data):
        employees = validated_data.pop('employees', None)
        
        # Update standard fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        
        if employees is not None:
            # Sync participants strictly
            current_map = {p.employee.id: p for p in instance.trainingparticipant_set.all()}
            new_ids = set(e.id for e in employees)
            
            # Delete removed
            for emp_id, participant in current_map.items():
                if emp_id not in new_ids:
                    participant.delete()
            
            # Add new
            for employee in employees:
                if employee.id not in current_map:
                    TrainingParticipant.objects.create(training=instance, employee=employee)
                
        return instance
