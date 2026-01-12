from django.db import models


class AbsenceRecord(models.Model):
    employee = models.ForeignKey("employees.Employee", on_delete=models.CASCADE)
    date = models.DateField()
    note = models.TextField(blank=True)
    is_excused = models.BooleanField(default=False)

    def __str__(self) -> str:
        return f"{self.employee} missed {self.date}"
