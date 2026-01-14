from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):

    dependencies = [
        ("employees", "0011_contracttype_employeedocument_employeepayroll_and_more"),
    ]

    operations = [
        migrations.AddField(
            model_name="employee",
            name="employment_type",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="employees",
                to="employees.employmenttype",
                verbose_name="Type d'emploi",
            ),
        ),
        migrations.AddField(
            model_name="employee",
            name="line_manager",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="employees",
                to="employees.linemanager",
                verbose_name="Responsable hiérarchique",
            ),
        ),
        migrations.AddField(
            model_name="employee",
            name="salary_amount",
            field=models.DecimalField(
                blank=True,
                decimal_places=2,
                max_digits=12,
                null=True,
                verbose_name="Montant de salaire",
            ),
        ),
        migrations.AddField(
            model_name="employee",
            name="salary_currency",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="employee_salaries",
                to="employees.currency",
                verbose_name="Devise de salaire",
            ),
        ),
        migrations.AddField(
            model_name="employee",
            name="salary_frequency",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="employee_salaries",
                to="employees.salaryfrequency",
                verbose_name="Fréquence salariale",
            ),
        ),
    ]
