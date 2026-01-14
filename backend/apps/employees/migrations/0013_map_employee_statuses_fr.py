from django.db import migrations


def map_statuses(apps, schema_editor):
    Employee = apps.get_model("employees", "Employee")
    mapping = {
        "active": "actif",
        "on_leave": "en_conge",
        "terminated": "quittant",
        "inactive": "inactif",
    }
    for old, new in mapping.items():
        Employee.objects.filter(status=old).update(status=new)


def reverse_map_statuses(apps, schema_editor):
    Employee = apps.get_model("employees", "Employee")
    reverse_mapping = {
        "actif": "active",
        "en_conge": "on_leave",
        "quittant": "terminated",
        "inactif": "inactive",
    }
    for old, new in reverse_mapping.items():
        Employee.objects.filter(status=old).update(status=new)


class Migration(migrations.Migration):

    dependencies = [
        ("employees", "0012_employee_employment_type_line_manager_salary_fields"),
    ]

    operations = [
        migrations.RunPython(map_statuses, reverse_map_statuses),
    ]
