from django.db import migrations

def migrate_teams(apps, schema_editor):
    Employee = apps.get_model("employees", "Employee")
    Team = apps.get_model("employees", "Team")
    
    for employee in Employee.objects.all():
        if employee.team:
            stripped_name = employee.team.strip()
            if not stripped_name:
                continue
            
            # Try to find existing team (case insensitive)
            team_obj = Team.objects.filter(name__iexact=stripped_name).first()
            
            if not team_obj:
                 # Create
                 code = stripped_name.upper().replace(" ", "_")[0:60]
                 # Ensure unique code
                 # Check if code exists for another team
                 counter = 1
                 original_code = code
                 while Team.objects.filter(code=code).exists():
                     code = f"{original_code}_{counter}"[0:60]
                     counter += 1
                 
                 team_obj = Team.objects.create(name=stripped_name, code=code)
            
            employee.team_temp = team_obj
            employee.save()

class Migration(migrations.Migration):

    dependencies = [
        ("employees", "0006_employee_team_temp"),
    ]

    operations = [
        migrations.RunPython(migrate_teams),
    ]

