from rest_framework import viewsets
from .models import Training, TrainingType
from .serializers import TrainingSerializer, TrainingTypeSerializer


class TrainingTypeViewSet(viewsets.ModelViewSet):
    queryset = TrainingType.objects.all()
    serializer_class = TrainingTypeSerializer


class TrainingViewSet(viewsets.ModelViewSet):
    queryset = Training.objects.all()
    serializer_class = TrainingSerializer
