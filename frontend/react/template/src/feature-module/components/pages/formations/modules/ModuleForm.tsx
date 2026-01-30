import type { FormEvent } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormLayout from "../shared/FormLayout";
import { modulesApi } from "../../../../services/api/training/modules";
import { typesApi } from "../../../../services/api/training/types";
import { providersApi } from "../../../../services/api/training/providers";
import { all_routes } from "../../../../routes/all_routes";
import { showToast } from "../../../../../core/common/toast";
import type { TrainingType } from "../../../../services/api/training/types";
import type { TrainingProvider } from "../../../../services/api/training/providers";

const ModuleForm = () => {
  const { moduleId } = useParams<{ moduleId?: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(moduleId);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState<number | undefined>(undefined);
  const [trainingType, setTrainingType] = useState<number | null>(null);
  const [provider, setProvider] = useState<number | null>(null);
  const [isActive, setIsActive] = useState(true);
  const [types, setTypes] = useState<TrainingType[]>([]);
  const [providers, setProviders] = useState<TrainingProvider[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOptions = useCallback(async () => {
    try {
      const [typesPayload, providersPayload] = await Promise.all([
        typesApi.listTrainingTypes(),
        providersApi.listTrainingProviders(),
      ]);
      setTypes(typesPayload.results);
      setProviders(providersPayload.results);
    } catch (err) {
      setError("Impossible de charger les données de référence");
    }
  }, []);

  const loadModule = useCallback(async () => {
    if (!isEdit || !moduleId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const payload = await modulesApi.getTrainingModule(Number(moduleId));
      setTitle(payload.title);
      setDescription(payload.description || "");
      setDuration(payload.duration_hours ?? undefined);
      setTrainingType(payload.training_type ?? null);
      setProvider(payload.provider ?? null);
      setIsActive(payload.is_active);
    } catch (err) {
      setError("Impossible de charger le module");
    } finally {
      setLoading(false);
    }
  }, [isEdit, moduleId]);

  useEffect(() => {
    Promise.all([fetchOptions(), loadModule()]).finally(() => {
      if (!isEdit) {
        setLoading(false);
      }
    });
  }, [fetchOptions, loadModule, isEdit]);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setError(null);
      setSaving(true);
      try {
        const payload = {
          title,
          description,
          duration_hours: duration || null,
          training_type: trainingType,
          provider,
          is_active: isActive,
        };
        if (isEdit && moduleId) {
          await modulesApi.updateTrainingModule(Number(moduleId), payload);
          showToast("Module mis à jour", "success");
        } else {
          await modulesApi.createTrainingModule(payload);
          showToast("Module ajouté", "success");
        }
        navigate(all_routes.formationsModules, { replace: true });
      } catch (err) {
        setError("Impossible d'enregistrer le module");
      } finally {
        setSaving(false);
      }
    },
    [description, duration, isActive, isEdit, moduleId, navigate, provider, trainingType, title]
  );

  const loadingState = loading || saving;

  const trainingTypeOptions = useMemo(
    () => types.map((type) => ({ value: type.id, label: type.name })),
    [types]
  );

  const providerOptions = useMemo(
    () => providers.map((provider) => ({ value: provider.id, label: provider.name })),
    [providers]
  );

  return (
    <FormLayout
      title={isEdit ? "Modifier un module" : "Ajouter un module"}
      description="Gérer les modules de formation"
      submitLabel={isEdit ? "Enregistrer" : "Créer"}
      backRoute={all_routes.formationsModules}
      loading={loadingState}
      error={error}
      onSubmit={handleSubmit}
    >
      <div className="row">
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">
              Intitulé <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
          </div>
        </div>
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Type</label>
            <select
              className="form-select"
              value={trainingType ?? ""}
              onChange={(event) => setTrainingType(event.target.value ? Number(event.target.value) : null)}
            >
              <option value="">-- Sélectionner --</option>
              {trainingTypeOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Organisme</label>
            <select
              className="form-select"
              value={provider ?? ""}
              onChange={(event) => setProvider(event.target.value ? Number(event.target.value) : null)}
            >
              <option value="">-- Sélectionner --</option>
              {providerOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Durée (heures)</label>
            <input
              type="number"
              className="form-control"
              min={0}
              value={duration ?? ""}
              onChange={(event) => setDuration(event.target.value ? Number(event.target.value) : undefined)}
            />
          </div>
        </div>
        <div className="col-12">
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>
        </div>
        <div className="col-12">
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              id="module-status"
              checked={isActive}
              onChange={(event) => setIsActive(event.target.checked)}
            />
            <label className="form-check-label" htmlFor="module-status">
              Actif
            </label>
          </div>
        </div>
      </div>
    </FormLayout>
  );
};

export default ModuleForm;
