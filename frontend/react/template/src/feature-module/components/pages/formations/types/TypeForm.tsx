import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormLayout from "../shared/FormLayout";
import { typesApi } from "../../../../services/api/training/types";
import { all_routes } from "../../../../routes/all_routes";
import { showToast } from "../../../../../core/common/toast";

const TypeForm = () => {
  const { typeId } = useParams<{ typeId?: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(typeId);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadType = useCallback(async () => {
    if (!isEdit || !typeId) {
      return;
    }
    setLoading(true);
    try {
      const payload = await typesApi.getTrainingType(Number(typeId));
      setName(payload.name);
      setDescription(payload.description || "");
      setIsActive(payload.is_active);
    } catch (err) {
      setError("Impossible de charger le type");
    } finally {
      setLoading(false);
    }
  }, [isEdit, typeId]);

  useEffect(() => {
    loadType();
  }, [loadType]);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setError(null);
      setLoading(true);
      try {
        const payload = { name, description, is_active: isActive };
        if (isEdit && typeId) {
          await typesApi.updateTrainingType(Number(typeId), payload);
          showToast("Type de formation mis à jour", "success");
        } else {
          await typesApi.createTrainingType(payload);
          showToast("Type de formation créé", "success");
        }
        navigate(all_routes.formationsTypes, { replace: true });
      } catch (err) {
        setError("Impossible d'enregistrer le type");
      } finally {
        setLoading(false);
      }
    },
    [description, isActive, isEdit, name, navigate, typeId]
  );

  return (
    <FormLayout
      title={isEdit ? "Modifier un type" : "Ajouter un type"}
      description="Définir les types de formation disponibles"
      submitLabel={isEdit ? "Enregistrer" : "Créer"}
      backRoute={all_routes.formationsTypes}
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
        <div className="col-md-6 align-items-center d-flex">
          <div className="form-check form-switch mt-4">
            <input
              className="form-check-input"
              type="checkbox"
              id="type-status"
              checked={isActive}
              onChange={(event) => setIsActive(event.target.checked)}
            />
            <label className="form-check-label" htmlFor="type-status">
              Actif
            </label>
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

export default TypeForm;
