import type { FormEvent } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormLayout from "../shared/FormLayout";
import { certificatesApi } from "../../../../services/api/training/certificates";
import { enrollmentsApi } from "../../../../services/api/training/enrollments";
import { all_routes } from "../../../../routes/all_routes";
import { showToast } from "../../../../../core/common/toast";

import type { CertificateStatus } from "../../../../services/api/training/certificates";

const CertificateForm = () => {
  const { certificateId } = useParams<{ certificateId?: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(certificateId);

  const [enrollment, setEnrollment] = useState<number | null>(null);
  const [status, setStatus] = useState<CertificateStatus>("valid");
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchEnrollments = useCallback(async () => {
    try {
      const payload = await enrollmentsApi.listTrainingEnrollments({ page_size: 200 });
      setEnrollments(payload.results);
    } catch (err) {
      setError("Impossible de charger les inscriptions");
    }
  }, []);

  const loadCertificate = useCallback(async () => {
    if (!isEdit || !certificateId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const payload = await certificatesApi.getTrainingCertificate(Number(certificateId));
      setEnrollment(payload.enrollment ?? null);
      setStatus(payload.status);
    } catch (err) {
      setError("Impossible de charger l'attestation");
    } finally {
      setLoading(false);
    }
  }, [certificateId, isEdit]);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchEnrollments(), loadCertificate()]).finally(() => {
      if (!isEdit) {
        setLoading(false);
      }
    });
  }, [fetchEnrollments, isEdit, loadCertificate]);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!enrollment) {
        setError("Sélectionner une inscription");
        return;
      }
      setError(null);
      setSaving(true);
      try {
        const payload = { enrollment, status };
        if (isEdit && certificateId) {
          await certificatesApi.updateTrainingCertificate(Number(certificateId), payload);
          showToast("Attestation mise à jour", "success");
        } else {
          await certificatesApi.createTrainingCertificate(payload);
          showToast("Attestation créée", "success");
        }
        navigate(all_routes.formationsCertificates, { replace: true });
      } catch (err) {
        setError("Impossible d'enregistrer l'attestation");
      } finally {
        setSaving(false);
      }
    },
    [certificateId, enrollment, isEdit, navigate, status]
  );

  const loadingState = loading || saving;

  const enrollmentOptions = useMemo(
    () =>
      enrollments.map((item) => {
        const employee = item.employee_details?.full_name || `${item.employee_details?.first_name || ""} ${item.employee_details?.last_name || ""}`.trim();
        const label = employee ? `${employee} • Formation ${item.training_title || item.training}` : `#${item.id}`;
        return { value: item.id, label };
      }),
    [enrollments]
  );

  return (
    <FormLayout
      title={isEdit ? "Modifier une attestation" : "Ajouter une attestation"}
      description="Associer une attestation à une inscription"
      submitLabel={isEdit ? "Enregistrer" : "Créer"}
      backRoute={all_routes.formationsCertificates}
      loading={loadingState}
      error={error}
      onSubmit={handleSubmit}
    >
      <div className="row">
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">
              Inscription <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              value={enrollment ?? ""}
              onChange={(event) => setEnrollment(event.target.value ? Number(event.target.value) : null)}
              required
            >
              <option value="">-- Sélectionner --</option>
              {enrollmentOptions.map((opt) => (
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
              onChange={(event) => setStatus(event.target.value as CertificateStatus)}
            >
              {certificatesApi.CERTIFICATE_STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </FormLayout>
  );
};

export default CertificateForm;
