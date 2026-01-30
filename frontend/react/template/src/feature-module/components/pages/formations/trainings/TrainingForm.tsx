import type { FormEvent } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormLayout from "../shared/FormLayout";
import { trainingsApi } from "../../../../services/api/training/trainings";
import { typesApi } from "../../../../services/api/training/types";
import { providersApi } from "../../../../services/api/training/providers";
import { modulesApi } from "../../../../services/api/training/modules";
import { all_routes } from "../../../../routes/all_routes";
import { showToast } from "../../../../../core/common/toast";
import type { TrainingType } from "../../../../services/api/training/types";
import type { TrainingProvider } from "../../../../services/api/training/providers";
import type { TrainingModule } from "../../../../services/api/training/modules";
import type { TrainingStatus } from "../../../../services/api/training/trainings";

const TrainingForm = () => {
  const { trainingId } = useParams<{ trainingId?: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(trainingId);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [location, setLocation] = useState("");
  const [capacity, setCapacity] = useState<number | "">("");
  const [trainingType, setTrainingType] = useState<number | null>(null);
  const [provider, setProvider] = useState<number | null>(null);
  const [module, setModule] = useState<number | null>(null);
  const [status, setStatus] = useState<TrainingStatus>("planned");
  const [types, setTypes] = useState<TrainingType[]>([]);
  const [providers, setProviders] = useState<TrainingProvider[]>([]);
  const [modules, setModules] = useState<TrainingModule[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOptions = useCallback(async () => {
    const [typesPayload, providersPayload, modulesPayload] = await Promise.all([
      typesApi.listTrainingTypes(),
      providersApi.listTrainingProviders(),
      modulesApi.listTrainingModules(),
    ]);
    setTypes(typesPayload.results);
    setProviders(providersPayload.results);
    setModules(modulesPayload.results);
  }, []);

  const loadTraining = useCallback(async () => {
    if (!isEdit || !trainingId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const payload = await trainingsApi.getTraining(Number(trainingId));
      setTitle(payload.title);
      setDescription(payload.description || "");
      setStartDate(payload.start_date);
      setEndDate(payload.end_date);
      setLocation(payload.location || "");
      setCapacity(payload.capacity ?? "");
      setTrainingType(payload.training_type);
      setProvider(payload.provider);
      setModule(payload.module);
      setStatus(payload.status);
    } catch (err) {
      setError("Impossible de charger la formation");
    } finally {
      setLoading(false);
    }
  }, [isEdit, trainingId]);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchOptions(), loadTraining()]).finally(() => {
      if (!isEdit) {
        setLoading(false);
      }
    });
  }, [fetchOptions, loadTraining, isEdit]);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setError(null);
      setSaving(true);
      try {
        const payload = {
          title,
          training_type: trainingType,
          provider,
          module,
          start_date: startDate,
          end_date: endDate,
          location,
          capacity: capacity === "" ? null : Number(capacity),
          status,
          description,
        };
        if (isEdit && trainingId) {
          await trainingsApi.updateTraining(Number(trainingId), payload);
          showToast("Formation mise à jour", "success");
        } else {
          await trainingsApi.createTraining(payload);
          showToast("Formation enregistrée", "success");
        }
        navigate(all_routes.formationsTrainings, { replace: true });
      } catch (err) {
        setError("Impossible d'enregistrer la formation");
      } finally {
        setSaving(false);
      }
    },
    [capacity, description, endDate, isEdit, location, module, navigate, provider, startDate, status, trainingId, trainingType, title]
  );

  const loadingState = loading || saving;

  const typeOptions = useMemo(() => types.map((type) => ({ value: type.id, label: type.name })), [types]);
  const providerOptions = useMemo(
    () => providers.map((provider) => ({ value: provider.id, label: provider.name })),
    [providers]
  );
  const moduleOptions = useMemo(
    () => modules.map((moduleItem) => ({ value: moduleItem.id, label: moduleItem.title })),
    [modules]
  );

  return (
    <FormLayout
      title={isEdit ? "Modifier une formation" : "Ajouter une formation"}
      description="Planifier ou mettre à jour une session"
      submitLabel={isEdit ? "Enregistrer" : "Créer"}
      backRoute={all_routes.formationsTrainings}
      loading={loadingState}
      error={error}
      onSubmit={handleSubmit}
    >
      <div className="row">
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Intitulé</label>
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
              {typeOptions.map((opt) => (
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
            <label className="form-label">Module</label>
            <select
              className="form-select"
              value={module ?? ""}
              onChange={(event) => setModule(event.target.value ? Number(event.target.value) : null)}
            >
              <option value="">-- Sélectionner --</option>
              {moduleOptions.map((opt) => (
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
              Date de début <span className="text-danger">*</span>
            </label>
            <input
              type="date"
              className="form-control"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
              required
            />
          </div>
        </div>
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">
              Date de fin <span className="text-danger">*</span>
            </label>
            <input
              type="date"
              className="form-control"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
              required
            />
          </div>
        </div>
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Lieu</label>
            <input type="text" className="form-control" value={location} onChange={(event) => setLocation(event.target.value)} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Capacité</label>
            <input
              type="number"
              className="form-control"
              min={0}
              value={capacity}
              onChange={(event) => setCapacity(event.target.value ? Number(event.target.value) : "")}
            />
          </div>
        </div>
        <div className="col-md-12">
          <div className="mb-3">
            <label className="form-label">Statut</label>
            <select
              className="form-select"
              value={status}
              onChange={(event) => setStatus(event.target.value as TrainingStatus)}
            >
              {trainingsApi.TRAINING_STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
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
      </div>
    </FormLayout>
  );
};

export default TrainingForm;
