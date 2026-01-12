from rest_framework import viewsets
from .models import Review, ReviewType
from .serializers import ReviewSerializer, ReviewTypeSerializer


class ReviewTypeViewSet(viewsets.ModelViewSet):
    queryset = ReviewType.objects.all()
    serializer_class = ReviewTypeSerializer


class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer
