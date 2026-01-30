from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion
from django.utils.translation import gettext_lazy as _


class Migration(migrations.Migration):

    dependencies = [
        ("core", "0004_theme"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.RenameField(
            model_name="calendarevent",
            old_name="created_by",
            new_name="owner",
        ),
        migrations.AlterField(
            model_name="calendarevent",
            name="owner",
            field=models.ForeignKey(
                settings.AUTH_USER_MODEL,
                on_delete=django.db.models.deletion.SET_NULL,
                null=True,
                blank=True,
                verbose_name=_("Propriétaire"),
                related_name="owned_calendar_events",
            ),
        ),
        migrations.AddField(
            model_name="calendarevent",
            name="attendees",
            field=models.ManyToManyField(
                related_name="calendar_event_attendances",
                to=settings.AUTH_USER_MODEL,
                verbose_name=_("Participants"),
                blank=True,
            ),
        ),
        migrations.AddField(
            model_name="calendarevent",
            name="color",
            field=models.CharField(
                blank=True,
                help_text=_("Clé de palette (exemple : danger, primary, info)"),
                max_length=32,
                verbose_name=_("Couleur"),
            ),
        ),
    ]
