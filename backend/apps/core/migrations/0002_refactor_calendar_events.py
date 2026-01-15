from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion
import django.utils.timezone


def create_default_categories(apps, schema_editor):
    EventCategory = apps.get_model("core", "EventCategory")
    defaults = [
        {"name": "Congé", "color": "#16a34a"},
        {"name": "Entretien", "color": "#f97316"},
        {"name": "Réunion", "color": "#ef4444"},
        {"name": "Formation", "color": "#0ea5e9"},
    ]
    for record in defaults:
        EventCategory.objects.update_or_create(name=record["name"], defaults=record)


def map_existing_events(apps, schema_editor):
    EventCategory = apps.get_model("core", "EventCategory")
    CalendarEvent = apps.get_model("core", "CalendarEvent")
    mapping = {
        "RH": "Congé",
        "CONGE": "Congé",
        "FORMATION": "Formation",
        "REUNION": "Réunion",
        "AUTRE": "Entretien",
    }
    default_category = EventCategory.objects.first()
    for event in CalendarEvent.objects.all():
        category_name = mapping.get(event.event_type or "", "Congé")
        category = EventCategory.objects.filter(name=category_name).first() or default_category
        event.category = category
        event.save(update_fields=["category"])


class Migration(migrations.Migration):

    dependencies = [
        ("core", "0001_initial"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.CreateModel(
            name="EventCategory",
            fields=[
                (
                    "id",
                    models.BigAutoField(
                        auto_created=True, primary_key=True, serialize=False, verbose_name="ID"
                    ),
                ),
                ("name", models.CharField(max_length=120, unique=True, verbose_name="Nom")),
                (
                    "color",
                    models.CharField(max_length=16, verbose_name="Couleur", help_text="#RRGGBB"),
                ),
                ("is_active", models.BooleanField(default=True, verbose_name="Actif")),
                ("created_at", models.DateTimeField(auto_now_add=True, verbose_name="Créé le")),
            ],
            options={
                "verbose_name": "Catégorie d'événement",
                "verbose_name_plural": "Catégories d'événements",
                "ordering": ("name",),
            },
        ),
        migrations.AddField(
            model_name="calendarevent",
            name="category",
            field=models.ForeignKey(
                null=True,
                on_delete=django.db.models.deletion.PROTECT,
                related_name="events",
                to="core.eventcategory",
                verbose_name="Catégorie",
            ),
        ),
        migrations.AddField(
            model_name="calendarevent",
            name="all_day",
            field=models.BooleanField(default=False, verbose_name="Toute la journée"),
        ),
        migrations.AddField(
            model_name="calendarevent",
            name="location",
            field=models.CharField(max_length=200, blank=True, verbose_name="Lieu"),
        ),
        migrations.AddField(
            model_name="calendarevent",
            name="created_by",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="created_calendar_events",
                to=settings.AUTH_USER_MODEL,
                verbose_name="Créé par",
            ),
        ),
        migrations.AddField(
            model_name="calendarevent",
            name="status",
            field=models.CharField(
                choices=[
                    ("draft", "Brouillon"),
                    ("confirmed", "Confirmé"),
                    ("cancelled", "Annulé"),
                ],
                default="confirmed",
                max_length=20,
                verbose_name="Statut",
            ),
        ),
        migrations.AddField(
            model_name="calendarevent",
            name="created_at",
            field=models.DateTimeField(
                auto_now_add=True, default=django.utils.timezone.now, verbose_name="Créé le"
            ),
            preserve_default=False,
        ),
        migrations.AddField(
            model_name="calendarevent",
            name="updated_at",
            field=models.DateTimeField(
                auto_now=True, default=django.utils.timezone.now, verbose_name="Mis à jour le"
            ),
            preserve_default=False,
        ),
        migrations.RunPython(create_default_categories, reverse_code=migrations.RunPython.noop),
        migrations.RunPython(map_existing_events, reverse_code=migrations.RunPython.noop),
        migrations.RemoveField(model_name="calendarevent", name="event_type"),
        migrations.RemoveField(model_name="calendarevent", name="is_active"),
        migrations.AlterField(
            model_name="calendarevent",
            name="category",
            field=models.ForeignKey(
                on_delete=django.db.models.deletion.PROTECT,
                related_name="events",
                to="core.eventcategory",
                verbose_name="Catégorie",
            ),
        ),
        migrations.RenameField(
            model_name="calendarevent",
            old_name="start_date",
            new_name="start",
        ),
        migrations.RenameField(
            model_name="calendarevent",
            old_name="end_date",
            new_name="end",
        ),
    ]
