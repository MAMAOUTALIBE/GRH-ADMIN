import type { FormEvent } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormLayout from "../shared/FormLayout";
import { enrollmentsApi } from "../../../../services/api/training/enrollments";
import { trainingsApi } from "../../../../services/api/training/trainings";
import { listEmployees } from "../../../../../core/services/employees.service";
import { all_routes } from "../../../../routes/all_routes";
import { showToast } from "../../../../../core/common/toast";

import type { EnrollmentStatus } from "../../../../services/api/training/enrollments";
import type { Training } from "../../../../services/api/training/trainings";

const EnrollmentForm = () => {
  const { enrollmentId } = useParams<{ enrollmentId?: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(enrollmentId);

  const [training, setTraining] = useState<number | null>(null);
  const [employee, setEmployee] = useState<number | null>(null);
  const [status, setStatus] = useState<EnrollmentStatus>("pending");
  const [notes, setNotes] = useState("");
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOptions = useCallback(async () => {
    const [trainingPayload, employeesPayload] = await Promise.all([
      trainingsApi.listTrainings({ page_size: 100 }),
      listEmployees(),
    ]);
    setTrainings(trainingPayload.results);
    setEmployees(employeesPayload);
  }, []);

  const loadEnrollment = useCallback(async () => {
    if (!isEdit || !enrollmentId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const payload = await enrollmentsApi.getTrainingEnrollment(Number(enrollmentId));
      setTraining(payload.training);
      setEmployee(payload.employee);
      setStatus(payload.status);
      setNotes(payload.notes || "");
    } catch (err) {
      setError("Impossible de charger l'inscription");
    } finally {
      setLoading(false);
    }
  }, [enrollmentId, isEdit]);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchOptions(), loadEnrollment()]).finally(() => {
      if (!isEdit) {
        setLoading(false);
      }
    });
  }, [fetchOptions, isEdit, loadEnrollment]);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setError(null);
      setSaving(true);
      try {
        const payload = {
          training: training ?? 0,
          employee: employee ?? 0,
          status,
          notes,
        };
        if (isEdit && enrollmentId) {
          await enrollmentsApi.updateTrainingEnrollment(Number(enrollmentId), payload);
          showToast("Inscription mise à jour", "success");
        } else {
          await enrollmentsApi.createTrainingEnrollment(payload);
          showToast("Inscription enregistrée", "success");
        }
        navigate(all_routes.formationsEnrollments, { replace: true });
      } catch (err) {
        setError("Impossible de sauvegarder l'inscription");
      } finally {
        setSaving(false);
      }
    },
    [employee, enrollmentId, isEdit, navigate, notes, status, training]
  );

  const loadingState = loading || saving;

  const trainingOptions = useMemo(
    () => trainings.map((item) => ({ value: item.id, label: item.title })),
    [trainings]
  );
  const employeeOptions = useMemo(
    () =>
      employees.map((emp) => ({
        value: emp.id,
        label: emp.full_name || `${emp.first_name || ""} ${emp.last_name || ""}`.trim() || "—",
      })),
    [employees]
  );

  return (
    <FormLayout
      title={isEdit ? "Modifier une inscription" : "Ajouter une inscription"}
      description="Affecter un employé à une formation"
      submitLabel={isEdit ? "Enregistrer" : "Créer"}
      backRoute={all_routes.formationsEnrollments}
      loading={loadingState}
      error={error}
      onSubmit={handleSubmit}
    >
      <div className="row">
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">
              Formation <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              value={training ?? ""}
              onChange={(event) => setTraining(event.target.value ? Number(event.target.value) : null)}
              required
            >
              <option value="">-- Sélectionner --</option>
              {trainingOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">
              Employé <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              value={employee ?? ""}
              onChange={(event) => setEmployee(event.target.value ? Number(event.target.value) : null)}
              required
            >
              <option value="">-- Sélectionner --</option>
              {employeeOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Statut</label>
            <select
              className="form-select"
              value={status}
              onChange={(event) => setStatus(event.target.value as EnrollmentStatus)}
            >
              {enrollmentsApi.ENROLLMENT_STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="col-12">
          <div className="mb-3">
            <label className="form-label">Notes</label>
            <textarea className="form-control" rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} />
          </div>
        </div>
      </div>
    </FormLayout>
  );
};

export default EnrollmentForm;
