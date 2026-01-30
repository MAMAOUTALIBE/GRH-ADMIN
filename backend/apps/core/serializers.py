from django.contrib.auth import get_user_model
from rest_framework import serializers

from .models import (
    CallLog,
    CalendarEvent,
    ChatMessage,
    ChatThread,
    Contact,
    EventCategory,
    Report,
    Theme,
)


class EventCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = EventCategory
        fields = ["id", "name", "color"]


class ContactSerializer(serializers.ModelSerializer):
    owner_name = serializers.CharField(
        source="owner.get_full_name", read_only=True
    )
    avatar_url = serializers.SerializerMethodField()

    class Meta:
        model = Contact
        fields = [
            "id",
            "name",
            "email",
            "phone",
            "avatar_url",
            "owner",
            "owner_name",
            "created_at",
        ]
        read_only_fields = ["id", "owner", "owner_name", "created_at"]

    def get_avatar_url(self, obj):
        if not obj.avatar:
            return None
        request = self.context.get("request")
        try:
            url = obj.avatar.url
        except (ValueError, AttributeError):
            return None
        if request:
            return request.build_absolute_uri(url)
        return url


class CalendarEventSerializer(serializers.ModelSerializer):
    category = EventCategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        source="category",
        queryset=EventCategory.objects.filter(is_active=True),
        write_only=True,
        required=False,
    )
    owner = serializers.PrimaryKeyRelatedField(read_only=True)
    owner_name = serializers.CharField(source="owner.get_full_name", read_only=True)
    attendees = serializers.PrimaryKeyRelatedField(
        many=True,
        queryset=get_user_model().objects.all(),
        required=False,
    )
    allDay = serializers.BooleanField(source="all_day")
    backgroundColor = serializers.SerializerMethodField()
    borderColor = serializers.SerializerMethodField()
    color = serializers.CharField(required=False, allow_blank=True)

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
            "owner",
            "owner_name",
            "attendees",
            "backgroundColor",
            "borderColor",
            "color",
        ]
        read_only_fields = [
            "id",
            "category",
            "owner",
            "owner_name",
            "backgroundColor",
            "borderColor",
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


def get_full_name(user):
    if not user:
        return ""
    full = f"{user.first_name or ''} {user.last_name or ''}".strip()
    return full or getattr(user, "username", "")


def build_user_avatar_url(user, request=None):
    if not user:
        return None
    profile = getattr(user, "employee_profile", None)
    photo = getattr(profile, "photo", None)
    if not photo:
        return None
    try:
        url = photo.url
    except ValueError:
        return None
    if request:
        return request.build_absolute_uri(url)
    return url


class ChatParticipantSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    full_name = serializers.SerializerMethodField()
    avatar_url = serializers.SerializerMethodField()
    is_self = serializers.SerializerMethodField()

    def get_full_name(self, value):
        return get_full_name(value)

    def get_avatar_url(self, value):
        return build_user_avatar_url(value, self.context.get("request"))

    def get_is_self(self, value):
        request = self.context.get("request")
        if not request or not request.user:
            return False
        return value.pk == request.user.pk


class ChatMessageSerializer(serializers.ModelSerializer):
    sender = ChatParticipantSerializer(read_only=True)

    class Meta:
        model = ChatMessage
        fields = [
            "id",
            "thread",
            "sender",
            "body",
            "attachments",
            "created_at",
            "edited_at",
        ]


class ChatThreadSerializer(serializers.ModelSerializer):
    participants = ChatParticipantSerializer(many=True, read_only=True)
    participant_ids = serializers.PrimaryKeyRelatedField(
        queryset=get_user_model().objects.all(),
        many=True,
        write_only=True,
        required=False,
    )
    last_message_preview = serializers.SerializerMethodField()
    unread_count = serializers.SerializerMethodField()
    last_message_at = serializers.DateTimeField(read_only=True)

    class Meta:
        model = ChatThread
        fields = [
            "id",
            "title",
            "is_group",
            "participants",
            "participant_ids",
            "created_at",
            "updated_at",
            "last_message_at",
            "last_message_preview",
            "unread_count",
        ]

    def get_last_message_preview(self, obj):
        last_msg = obj.messages.order_by("-created_at").first()
        if not last_msg:
            return None
        return {
            "id": last_msg.id,
            "body": last_msg.body,
            "sender_name": get_full_name(last_msg.sender),
            "created_at": last_msg.created_at,
        }

    def get_unread_count(self, obj):
        request = self.context.get("request")
        if not request or not request.user.is_authenticated:
            return 0
        return obj.messages.exclude(reads__user=request.user).count()

    def create(self, validated_data):
        participant_ids = validated_data.pop("participant_ids", [])
        request = self.context.get("request")
        thread = super().create(validated_data)
        if participant_ids:
            thread.participants.add(*participant_ids)
        if request and request.user:
            thread.participants.add(request.user)
        return thread


class CallLogSerializer(serializers.ModelSerializer):
    contact = ContactSerializer(read_only=True)
    contact_id = serializers.PrimaryKeyRelatedField(
        queryset=Contact.objects.all(),
        source="contact",
        write_only=True,
        allow_null=True,
        required=False,
    )
    owner = serializers.PrimaryKeyRelatedField(read_only=True)
    owner_name = serializers.CharField(source="owner.get_full_name", read_only=True)
    duration = serializers.SerializerMethodField()

    class Meta:
        model = CallLog
        fields = [
            "id",
            "contact",
            "contact_id",
            "phone_number",
            "direction",
            "status",
            "started_at",
            "duration_seconds",
            "duration",
            "notes",
            "owner",
            "owner_name",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "contact", "owner", "owner_name", "duration"]

    def get_duration(self, obj):
        seconds = obj.duration_seconds
        if seconds is None:
            return None
        minutes = seconds // 60
        secs = seconds % 60
        return f"{minutes:02d}:{secs:02d}"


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


class ThemeSerializer(serializers.ModelSerializer):
    tokens = serializers.SerializerMethodField()

    class Meta:
        model = Theme
        fields = "__all__"

    def get_tokens(self, obj):
        request = self.context.get('request')

        def build_url(field):
            if field:
                return request.build_absolute_uri(field.url) if request else field.url
            return None

        return {
            "assets": {
                "brand": {
                    "logo_main": build_url(obj.brand_logo_main),
                    "logo_compact": build_url(obj.brand_logo_compact),
                    "favicon": build_url(obj.brand_favicon),
                    "print_logo": build_url(obj.brand_logo_print),
                },
                "ui": {
                    "login_bg": build_url(obj.ui_login_bg),
                    "dashboard_banner": build_url(obj.ui_dashboard_banner),
                    "default_avatar": build_url(obj.ui_default_avatar),
                },
                "illustrations": {
                    "empty_employees": build_url(obj.empty_employees),
                    "empty_leaves": build_url(obj.empty_leaves),
                    "empty_documents": build_url(obj.empty_documents),
                },
            }
        }
