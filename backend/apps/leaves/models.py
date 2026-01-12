from django.db import models


class LeaveType(models.Model):
    name = models.CharField(max_length=120)
    description = models.TextField(blank=True)

    class Meta:
        verbose_name = "Type de congé"
        verbose_name_plural = "Types de congé"

    def __str__(self) -> str:
        return self.name


class LeaveRequest(models.Model):
    employee = models.ForeignKey("employees.Employee", on_delete=models.CASCADE)
    leave_type = models.ForeignKey(LeaveType, on_delete=models.SET_NULL, null=True)
    start_date = models.DateField()
    end_date = models.DateField()
    reason = models.TextField(blank=True)
    approved = models.BooleanField(default=False)

    class Meta:
        verbose_name = "Demande de congé"
        verbose_name_plural = "Demandes de congé"

    def __str__(self) -> str:
        return f"{self.employee} ({self.start_date} → {self.end_date})"
