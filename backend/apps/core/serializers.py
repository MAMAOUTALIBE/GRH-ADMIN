from rest_framework import serializers

from .models import CalendarEvent, EventCategory, Report


class EventCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = EventCategory
        fields = ["id", "name", "color"]


class CalendarEventSerializer(serializers.ModelSerializer):
    category = EventCategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        source="category",
        queryset=EventCategory.objects.filter(is_active=True),
        write_only=True,
        required=False,
    )
    allDay = serializers.BooleanField(source="all_day")
    backgroundColor = serializers.SerializerMethodField()
    borderColor = serializers.SerializerMethodField()
    color = serializers.SerializerMethodField()

    class Meta:
        model = CalendarEvent
        fields = [
            "id",
            "title",
            "description",
            "location",
            "start",
            "end",
            "allDay",
            "category",
            "category_id",
            "employee",
            "status",
            "created_by",
            "backgroundColor",
            "borderColor",
            "color",
        ]
        read_only_fields = [
            "id",
            "category",
            "created_by",
            "backgroundColor",
            "borderColor",
            "color",
        ]

    def validate_category(self, value):
        if not value.is_active:
            raise serializers.ValidationError("La catégorie doit être active.")
        return value

    def validate(self, data):
        start = data.get("start") or getattr(self.instance, "start", None)
        end = data.get("end") or getattr(self.instance, "end", None)
        if start and end and end < start:
            raise serializers.ValidationError("La date de fin doit être postérieure au début.")
        return data

    def get_backgroundColor(self, obj):
        return obj.category.color if obj.category else None

    def get_borderColor(self, obj):
        return obj.category.color if obj.category else None

    def get_color(self, obj):
        return obj.category.color if obj.category else None


class ReportSerializer(serializers.ModelSerializer):
    file_url = serializers.SerializerMethodField()
    created_by_name = serializers.CharField(source="created_by.get_full_name", read_only=True)

    class Meta:
        model = Report
        fields = [
            "id",
            "title",
            "report_type",
            "period_start",
            "period_end",
            "description",
            "file_url",
            "created_at",
            "created_by_name",
        ]

    def get_file_url(self, obj):
        if obj.file:
            return obj.file.url
        return None
