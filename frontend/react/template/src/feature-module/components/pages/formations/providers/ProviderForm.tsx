import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormLayout from "../shared/FormLayout";
import { providersApi } from "../../../../services/api/training/providers";
import { all_routes } from "../../../../routes/all_routes";
import { showToast } from "../../../../../core/common/toast";

const ProviderForm = () => {
  const { providerId } = useParams<{ providerId?: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(providerId);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [website, setWebsite] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadProvider = useCallback(async () => {
    if (!isEdit || !providerId) {
      return;
    }
    setLoading(true);
    try {
      const payload = await providersApi.getTrainingProvider(Number(providerId));
      setName(payload.name);
      setEmail(payload.email);
      setPhone(payload.phone || "");
      setAddress(payload.address || "");
      setWebsite(payload.website || "");
      setIsActive(payload.is_active);
    } catch (err) {
      setError("Impossible de charger l'organisme");
    } finally {
      setLoading(false);
    }
  }, [isEdit, providerId]);

  useEffect(() => {
    loadProvider();
  }, [loadProvider]);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setError(null);
      setLoading(true);
      try {
        const payload = { name, email, phone, address, website, is_active: isActive };
        if (isEdit && providerId) {
          await providersApi.updateTrainingProvider(Number(providerId), payload);
          showToast("Organisme mis à jour", "success");
        } else {
          await providersApi.createTrainingProvider(payload);
          showToast("Organisme enregistré", "success");
        }
        navigate(all_routes.formationsProviders, { replace: true });
      } catch (err) {
        setError("Impossible d'enregistrer l'organisme");
      } finally {
        setLoading(false);
      }
    },
    [address, email, isActive, isEdit, name, navigate, phone, providerId, website]
  );

  return (
    <FormLayout
      title={isEdit ? "Modifier un organisme" : "Ajouter un organisme"}
      description="Coordonnées et statut de l'organisme"
      submitLabel={isEdit ? "Enregistrer" : "Créer"}
      backRoute={all_routes.formationsProviders}
      loading={loading}
      error={error}
      onSubmit={handleSubmit}
    >
      <div className="row">
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">
              Nom <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>
        </div>
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">
              Email <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
        </div>
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Téléphone</label>
            <input type="text" className="form-control" value={phone} onChange={(event) => setPhone(event.target.value)} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Site web</label>
            <input
              type="url"
              className="form-control"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>
        </div>
        <div className="col-12">
          <div className="mb-3">
            <label className="form-label">Adresse</label>
            <textarea
              className="form-control"
              rows={3}
              value={address}
              onChange={(event) => setAddress(event.target.value)}
            />
          </div>
        </div>
        <div className="col-12">
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              id="provider-status"
              checked={isActive}
              onChange={(event) => setIsActive(event.target.checked)}
            />
            <label className="form-check-label" htmlFor="provider-status">
              Actif
            </label>
          </div>
        </div>
      </div>
    </FormLayout>
  );
};

export default ProviderForm;
