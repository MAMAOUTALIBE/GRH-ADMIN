from django.contrib import admin
from .models import Review, ReviewType


@admin.register(ReviewType)
class ReviewTypeAdmin(admin.ModelAdmin):
    list_display = ("name", "description", "status", "created_at")
    search_fields = ("name",)


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = (
        "review_type",
        "reviewer",
        "reviewee",
        "start_date",
        "end_date",
        "status",
    )
    list_filter = ("status", "review_type", "start_date")
    search_fields = (
        "reviewer__first_name",
        "reviewer__last_name",
        "reviewee__first_name",
        "reviewee__last_name",
        "review_type__name",
    )
