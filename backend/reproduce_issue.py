import os
import django
from rest_framework.test import APIRequestFactory

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

from apps.trainings.serializers import TrainingSerializer
from apps.trainings.models import TrainingType, TrainingProvider
from apps.employees.models import Employee

# Create dummy data
try:
    tt = TrainingType.objects.create(name="Test Type")
    tp = TrainingProvider.objects.create(name="Test Provider")
    emp = Employee.objects.create(first_name="John", last_name="Doe")
except Exception as e:
    print(f"Setup error (ignoring if exists): {e}")
    tt = TrainingType.objects.first()
    tp = TrainingProvider.objects.first()
    emp = Employee.objects.first()

data = {
    "title": "Test Training",
    "training_type": tt.id,
    "trainer": "Trainer X",
    "provider": tp.id,
    "employees": [emp.id],
    "start_date": "2023-10-01",
    "end_date": "2023-10-05",
    "mode": "presentiel",
    "status": "planifiee"
}

print("Testing Serializer Validation...")
serializer = TrainingSerializer(data=data)
if serializer.is_valid():
    print("Serializer is valid.")
    try:
        instance = serializer.save()
        print("Instance saved:", instance)
        print("Serialized data:", serializer.data)
    except Exception as e:
        print("Error during save/serialization:", e)
else:
    print("Serializer errors:", serializer.errors)
