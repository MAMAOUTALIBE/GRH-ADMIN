from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion
from django.utils import timezone


class Migration(migrations.Migration):

    dependencies = [
        ("employees", "0014_alter_employee_contract_type_alter_employee_function_and_more"),
        ("leaves", "0001_initial"),
        ("reviews", "0001_initial"),
        ("trainings", "0001_initial"),
    ]

    def normalize_document_types(apps, schema_editor):
        EmployeeDocument = apps.get_model("employees", "EmployeeDocument")
        mapping = {
            "contract": "CONTRAT",
            "id": "PIECE_IDENTITE",
            "diploma": "DIPLOME",
            "certification": "CERTIFICATION",
            "other": "AUTRE",
        }
        for old_value, new_value in mapping.items():
            EmployeeDocument.objects.filter(document_type=old_value).update(document_type=new_value)

    operations = [
        migrations.RenameField(
            model_name="employeedocument",
            old_name="added_at",
            new_name="date_document",
        ),
        migrations.AlterField(
            model_name="employeedocument",
            name="document_type",
            field=models.CharField(
                choices=[
                    ("CONTRAT", "Contrat de travail"),
                    ("PIECE_IDENTITE", "Pièce d'identité"),
                    ("DIPLOME", "Diplôme"),
                    ("CERTIFICATION", "Certification"),
                    ("FICHE_PAIE", "Fiche de paie"),
                    ("CONGE", "Document de congé"),
                    ("FORMATION", "Document de formation"),
                    ("EVALUATION", "Compte rendu d'évaluation"),
                    ("ENTREPRISE", "Document entreprise"),
                    ("AUTRE", "Autre"),
                ],
                default="AUTRE",
                max_length=50,
                verbose_name="Type de document",
            ),
        ),
        migrations.AddField(
            model_name="employeedocument",
            name="created_at",
            field=models.DateTimeField(
                auto_now_add=True,
                default=timezone.now,
                verbose_name="Créé le",
            ),
            preserve_default=False,
        ),
        migrations.AddField(
            model_name="employeedocument",
            name="updated_at",
            field=models.DateTimeField(
                auto_now=True,
                default=timezone.now,
                verbose_name="Mis à jour le",
            ),
            preserve_default=False,
        ),
        migrations.AddField(
            model_name="employeedocument",
            name="source",
            field=models.CharField(
                choices=[
                    ("UPLOAD_ADMIN", "Téléversement RH"),
                    ("AUTO_SYSTEM", "Généré automatiquement"),
                ],
                default="UPLOAD_ADMIN",
                max_length=25,
                verbose_name="Origine",
            ),
        ),
        migrations.AddField(
            model_name="employeedocument",
            name="is_active",
            field=models.BooleanField(default=True, verbose_name="Actif"),
        ),
        migrations.AddField(
            model_name="employeedocument",
            name="is_deleted",
            field=models.BooleanField(default=False, verbose_name="Supprimé"),
        ),
        migrations.AddField(
            model_name="employeedocument",
            name="is_global_document",
            field=models.BooleanField(
                default=False, verbose_name="Document global entreprise"
            ),
        ),
        migrations.AddField(
            model_name="employeedocument",
            name="leave",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name="documents",
                to="leaves.leaverequest",
                verbose_name="Congé associé",
            ),
        ),
        migrations.AddField(
            model_name="employeedocument",
            name="training",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name="documents",
                to="trainings.training",
                verbose_name="Formation associée",
            ),
        ),
        migrations.AddField(
            model_name="employeedocument",
            name="review",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name="documents",
                to="reviews.review",
                verbose_name="Évaluation associée",
            ),
        ),
        migrations.AddField(
            model_name="employeedocument",
            name="created_by",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="created_documents",
                to=settings.AUTH_USER_MODEL,
                verbose_name="Créé par",
            ),
        ),
        migrations.RunPython(normalize_document_types, migrations.RunPython.noop),
    ]
