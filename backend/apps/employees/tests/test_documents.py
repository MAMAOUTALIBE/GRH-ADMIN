from datetime import date, timedelta

from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from apps.leaves.models import LeaveType, LeaveRequest
from apps.employees.models import DocumentRH, Employee


class DocumentAPITest(APITestCase):
    def setUp(self):
        self.admin = get_user_model().objects.create_superuser(
            username="admin",
            email="admin@example.com",
            password="secret123",
        )
        self.client.force_authenticate(self.admin)
        self.employee = Employee.objects.create(
            first_name="Test",
            last_name="User",
            matricule="EMP123",
        )

    def test_upload_document_for_employee(self):
        url = reverse("employee-documents", kwargs={"employee_id": self.employee.id})
        pdf_content = b"%PDF-1.4 simulated content"
        payload = {
            "title": "Contrat CDI",
            "type_document": DocumentRH.DocumentType.CONTRACT,
            "description": "Contrat signé",
            "date_document": date.today(),
            "file": SimpleUploadedFile("contrat.pdf", pdf_content, content_type="application/pdf"),
        }
        response = self.client.post(url, payload, format="multipart")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        document = DocumentRH.objects.get(employee=self.employee)
        self.assertEqual(document.source, DocumentRH.Source.UPLOAD_ADMIN)
        self.assertEqual(document.type_document, DocumentRH.DocumentType.CONTRACT)


class LeaveDocumentGenerationTest(APITestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_superuser(
            username="leave_admin",
            email="leave@example.com",
            password="secret123",
        )
        self.employee = Employee.objects.create(
            first_name="Amelie",
            last_name="Durand",
            matricule="EMP456",
        )
        self.leave_type = LeaveType.objects.create(name="Congé annuel")
        self.leave = LeaveRequest.objects.create(
            employee=self.employee,
            leave_type=self.leave_type,
            start_date=date.today(),
            end_date=date.today() + timedelta(days=5),
            approved=False,
        )

    def test_leave_approval_creates_document(self):
        self.leave.approved = True
        self.leave.save()
        self.assertTrue(
            DocumentRH.objects.filter(
                leave=self.leave,
                type_document=DocumentRH.DocumentType.LEAVE,
                source=DocumentRH.Source.AUTO_SYSTEM,
            ).exists()
        )
