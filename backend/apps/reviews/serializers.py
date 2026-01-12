from rest_framework import serializers
from .models import Review, ReviewType
from apps.employees.serializers import EmployeeSerializer


class ReviewTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = ReviewType
        fields = "__all__"


class ReviewSerializer(serializers.ModelSerializer):
    reviewer_details = EmployeeSerializer(source="reviewer", read_only=True)
    reviewee_details = EmployeeSerializer(source="reviewee", read_only=True)
    review_type_details = ReviewTypeSerializer(source="review_type", read_only=True)

    class Meta:
        model = Review
        fields = "__all__"
