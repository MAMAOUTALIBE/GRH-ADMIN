from django.urls import path

from . import views

urlpatterns = [
    path("", views.list_absences, name="absence-list"),
]
