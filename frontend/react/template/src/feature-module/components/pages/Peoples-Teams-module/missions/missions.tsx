import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import Footer from "../../../../../core/common/footer/footer";
import SearchInput from "../../../../../core/common/dataTable/dataTableSearch";
import { all_routes } from "../../../../routes/all_routes";
import { listEmployees } from "../../../../../core/services/employees.service";
import {
  createMission,
  generateMissionAttestation,
  getMissionAttestationUrl,
  listMissions,
} from "../../../../../core/services/missions.service";

type MissionFormState = {
  employeeId: string;
  title: string;
  mission_type: string;
  start_date: string;
  end_date: string;
  status: "planned" | "ongoing" | "done" | "cancelled";
  description: string;
};

const missionStatusLabels: Record<MissionFormState["status"], string> = {
  planned: "Planifiée",
  ongoing: "En cours",
  done: "Terminée",
  cancelled: "Annulée",
};

const missionStatusBadgeClasses: Record<MissionFormState["status"], string> = {
  planned: "badge-soft-blue",
  ongoing: "badge-soft-orange",
  done: "badge-soft-green",
  cancelled: "badge-soft-red",
};

const missionAttestationStatusLabels: Record<string, string> = {
  pending: "En attente",
  generated: "Généré",
  error: "Erreur",
};

const defaultMissionFormState: MissionFormState = {
  employeeId: "",
  title: "",
  mission_type: "",
  start_date: "",
  end_date: "",
  status: "planned",
  description: "",
};

const formatDateRange = (start?: string | null, end?: string | null) => {
  if (!start && !end) return "—";
  if (start && end) {
    return `${dayjs(start).format("DD MMM YYYY")} → ${dayjs(end).format("DD MMM YYYY")}`;
  }
  return dayjs(start || end).format("DD MMM YYYY");
};

const extractMissionAttestationUrl = (payload: unknown) => {
  if (!payload) return null;
  if (typeof payload === "string") return payload;
  if (typeof payload === "object" && payload !== null) {
    return (payload as { attestation_url?: string }).attestation_url ?? null;
  }
  return null;
};

const downloadAttestation = (url?: string) => {
  if (!url || typeof document === "undefined") {
    return;
  }
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.download = "";
  document.body.appendChild(link);
  link.click();
  link.remove();
};

const Missions = () => {
  const [missions, setMissions] = useState<any[]>([]);
  const [missionsLoading, setMissionsLoading] = useState(false);
  const [missionsError, setMissionsError] = useState<string | null>(null);
  const [employees, setEmployees] = useState<any[]>([]);
  const [searchText, setSearchText] = useState("");
  const [formVisible, setFormVisible] = useState(false);
  const [formData, setFormData] = useState<MissionFormState>(defaultMissionFormState);
  const [formError, setFormError] = useState<string | null>(null);
  const [creatingMission, setCreatingMission] = useState(false);
  const [missionActionError, setMissionActionError] = useState<string | null>(null);
  const [missionPreviewUrl, setMissionPreviewUrl] = useState<string | null>(null);
  const [generatingMissionAttestation, setGeneratingMissionAttestation] =
    useState<number | null>(null);

  const fetchMissions = async () => {
    setMissionsLoading(true);
    setMissionsError(null);
    try {
      const data = await listMissions();
      setMissions(data);
    } catch (err) {
      setMissionsError(
        err instanceof Error
          ? err.message
          : "Impossible de charger les missions."
      );
    } finally {
      setMissionsLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const data = await listEmployees();
      setEmployees(data);
    } catch (err) {
      console.error("Erreur lors du chargement des employés", err);
    }
  };

  useEffect(() => {
    fetchMissions();
    fetchEmployees();
  }, []);

  const handleSearch = (value: string) => {
    setSearchText(value);
  };

  const handleFormInputChange = (field: keyof MissionFormState, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCreateMission = async () => {
    if (!formData.employeeId) {
      setFormError("Veuillez sélectionner un employé.");
      return;
    }
    if (!formData.title.trim() || !formData.start_date || !formData.end_date) {
      setFormError("Le titre et les dates sont obligatoires.");
      return;
    }
    if (dayjs(formData.end_date).isBefore(formData.start_date)) {
      setFormError("La date de fin doit être postérieure ou égale à la date de début.");
      return;
    }
    setCreatingMission(true);
    setFormError(null);
    setMissionActionError(null);
    try {
      await createMission(formData.employeeId, {
        title: formData.title,
        mission_type: formData.mission_type,
        start_date: formData.start_date,
        end_date: formData.end_date,
        status: formData.status,
        description: formData.description,
      });
      setFormVisible(false);
      setFormData(defaultMissionFormState);
      await fetchMissions();
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Impossible de créer la mission."
      );
    } finally {
      setCreatingMission(false);
    }
  };

  const handleGenerateMissionAttestation = async (missionId: number) => {
    setMissionActionError(null);
    setGeneratingMissionAttestation(missionId);
    try {
      await generateMissionAttestation(missionId);
      await fetchMissions();
    } catch (err) {
      setMissionActionError(
        err instanceof Error
          ? err.message
          : "Impossible de générer l'attestation de mission."
      );
    } finally {
      setGeneratingMissionAttestation(null);
    }
  };

  const handlePreviewMissionAttestation = async (missionId: number) => {
    setMissionActionError(null);
    try {
      const payload = await getMissionAttestationUrl(missionId);
      const url = extractMissionAttestationUrl(payload);
      if (url) {
        setMissionPreviewUrl(url);
        return;
      }
      setMissionActionError("Aucune attestation disponible pour cette mission.");
    } catch (err) {
      setMissionActionError(
        err instanceof Error
          ? err.message
          : "Impossible de récupérer l'attestation."
      );
    }
  };

  const handleDownloadMissionAttestation = async (missionId: number) => {
    setMissionActionError(null);
    try {
      const payload = await getMissionAttestationUrl(missionId);
      const url = extractMissionAttestationUrl(payload);
      if (url) {
        downloadAttestation(url);
        return;
      }
      setMissionActionError("Aucune attestation à télécharger.");
    } catch (err) {
      setMissionActionError(
        err instanceof Error
          ? err.message
          : "Impossible de télécharger l'attestation."
      );
    }
  };

  const filteredMissions = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) {
      return missions;
    }
    return missions.filter((mission) => {
      const employeeName =
        mission.employee_details?.full_name ||
        `${mission.employee_details?.first_name ?? ""} ${mission.employee_details?.last_name ?? ""}`;
      return (
        mission.title?.toLowerCase().includes(query) ||
        mission.mission_type?.toLowerCase().includes(query) ||
        employeeName.toLowerCase().includes(query)
      );
    });
  }, [missions, searchText]);

  const employeeDetailLink = (mission: any) => {
    const employeeId = mission.employee_details?.id;
    if (!employeeId) {
      return all_routes.employeeDetails;
    }
    return `${all_routes.employeeDetails}?id=${employeeId}`;
  };

  return (
    <>
      <div className="page-wrapper">
        <div className="content">
          <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
            <div className="flex-grow-1">
              <h5 className="fw-bold">Missions</h5>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                  <li className="breadcrumb-item d-flex align-items-center">
                    <Link to={all_routes.dashboard}>
                      <i className="ti ti-home me-1" />
                      Accueil
                    </Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Missions
                  </li>
                </ol>
              </nav>
            </div>
            <div className="d-flex align-items-center gap-2">
              <SearchInput value={searchText} onChange={handleSearch} />
              <button
                type="button"
                className="btn btn-orange d-flex align-items-center gap-1"
                onClick={() => {
                  setFormVisible((prev) => !prev);
                  setFormError(null);
                }}
              >
                <i className="ti ti-plus" />
                Nouvelle Mission
              </button>
            </div>
          </div>

          {formVisible && (
            <div className="card shadow-sm border border-dashed rounded-3 mb-4">
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-6 col-lg-4">
                    <label className="form-label fs-12 text-uppercase text-muted mb-1">
                      Employé
                    </label>
                    <select
                      className="form-select form-select-sm"
                      value={formData.employeeId}
                      onChange={(event) =>
                        handleFormInputChange("employeeId", event.target.value)
                      }
                    >
                      <option value="">Choisir un employé</option>
                      {employees.map((employee) => (
                        <option key={employee.id} value={employee.id}>
                          {employee.full_name ||
                            `${employee.first_name ?? ""} ${employee.last_name ?? ""}`}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6 col-lg-4">
                    <label className="form-label fs-12 text-uppercase text-muted mb-1">
                      Titre
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="Intitulé de la mission"
                      value={formData.title}
                      onChange={(event) =>
                        handleFormInputChange("title", event.target.value)
                      }
                    />
                  </div>
                  <div className="col-md-6 col-lg-4">
                    <label className="form-label fs-12 text-uppercase text-muted mb-1">
                      Type
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="Audit, Support, etc."
                      value={formData.mission_type}
                      onChange={(event) =>
                        handleFormInputChange("mission_type", event.target.value)
                      }
                    />
                  </div>
                  <div className="col-md-6 col-lg-3">
                    <label className="form-label fs-12 text-uppercase text-muted mb-1">
                      Début
                    </label>
                    <input
                      type="date"
                      className="form-control form-control-sm"
                      value={formData.start_date}
                      onChange={(event) =>
                        handleFormInputChange("start_date", event.target.value)
                      }
                    />
                  </div>
                  <div className="col-md-6 col-lg-3">
                    <label className="form-label fs-12 text-uppercase text-muted mb-1">
                      Fin
                    </label>
                    <input
                      type="date"
                      className="form-control form-control-sm"
                      value={formData.end_date}
                      onChange={(event) =>
                        handleFormInputChange("end_date", event.target.value)
                      }
                    />
                  </div>
                  <div className="col-md-6 col-lg-3">
                    <label className="form-label fs-12 text-uppercase text-muted mb-1">
                      Statut
                    </label>
                    <select
                      className="form-select form-select-sm"
                      value={formData.status}
                      onChange={(event) =>
                        handleFormInputChange(
                          "status",
                          event.target.value as MissionFormState["status"]
                        )
                      }
                    >
                      <option value="planned">Planifiée</option>
                      <option value="ongoing">En cours</option>
                      <option value="done">Terminée</option>
                      <option value="cancelled">Annulée</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label fs-12 text-uppercase text-muted mb-1">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      className="form-control form-control-sm"
                      placeholder="Contexte ou livrables attendus"
                      value={formData.description}
                      onChange={(event) =>
                        handleFormInputChange("description", event.target.value)
                      }
                    />
                  </div>
                </div>
                <div className="d-flex flex-wrap gap-2 justify-content-end mt-3">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => {
                      setFormVisible(false);
                      setFormError(null);
                      setFormData(defaultMissionFormState);
                    }}
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-orange d-flex align-items-center gap-1"
                    disabled={creatingMission}
                    onClick={handleCreateMission}
                  >
                    {creatingMission ? (
                      <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                        aria-hidden="true"
                      />
                    ) : (
                      <i className="ti ti-check" />
                    )}
                    {creatingMission ? "Création..." : "Créer"}
                  </button>
                </div>
                {formError && (
                  <p className="text-danger fs-13 mb-0 mt-2">{formError}</p>
                )}
              </div>
            </div>
          )}

          {missionActionError && (
            <div className="alert alert-warning mb-3">{missionActionError}</div>
          )}

          <div className="card shadow card-sm mb-0">
            <div className="card-body">
              {missionsLoading ? (
                <p className="mb-0 text-center text-muted py-4">
                  Chargement des missions...
                </p>
              ) : missionsError ? (
                <div className="alert alert-warning mb-0">{missionsError}</div>
              ) : filteredMissions.length ? (
                <div className="table-responsive">
                  <table className="table table-sm table-borderless align-middle mb-0">
                    <thead>
                      <tr>
                        <th>Titre</th>
                        <th>Employé</th>
                        <th>Type</th>
                        <th>Période</th>
                        <th>Statut</th>
                        <th className="text-end">Attestation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMissions.map((mission) => (
                        <tr key={mission.id}>
                          <td>{mission.title || "—"}</td>
                          <td>
                            {mission.employee_details ? (
                              <Link
                                to={employeeDetailLink(mission)}
                                className="text-decoration-none fw-semibold"
                              >
                                {mission.employee_details.full_name ||
                                  `${mission.employee_details.first_name ?? ""} ${mission.employee_details.last_name ?? ""}`}
                              </Link>
                            ) : (
                              "—"
                            )}
                          </td>
                          <td>{mission.mission_type || "—"}</td>
                          <td>{formatDateRange(mission.start_date, mission.end_date)}</td>
                          <td>
                            <span
                              className={`badge ${missionStatusBadgeClasses[
                                mission.status as MissionFormState["status"]
                              ] ?? "badge-soft-secondary"}`}
                            >
                              {missionStatusLabels[
                                mission.status as MissionFormState["status"]
                              ] ?? mission.status ?? "—"}
                            </span>
                          </td>
                          <td className="text-end">
                            {mission.attestation_url ? (
                              <div className="d-flex justify-content-end gap-2">
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-primary"
                                  title="Visualiser l'attestation"
                                  onClick={(event) => {
                                    event.preventDefault();
                                    handlePreviewMissionAttestation(mission.id);
                                  }}
                                >
                                  <i className="ti ti-eye" />
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-secondary"
                                  title="Télécharger l'attestation"
                                  onClick={(event) => {
                                    event.preventDefault();
                                    handleDownloadMissionAttestation(mission.id);
                                  }}
                                >
                                  <i className="ti ti-download" />
                                </button>
                              </div>
                            ) : mission.status === "done" ? (
                              <div className="d-flex justify-content-end align-items-center gap-2">
                                <span className="fs-12 text-muted">
                                  {missionAttestationStatusLabels[
                                    mission.attestation_status
                                  ] ?? "En attente"}
                                </span>
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-primary"
                                  title="Générer l'attestation"
                                  disabled={generatingMissionAttestation === mission.id}
                                  onClick={() =>
                                    handleGenerateMissionAttestation(mission.id)
                                  }
                                >
                                  {generatingMissionAttestation === mission.id ? (
                                    <span
                                      className="spinner-border spinner-border-sm"
                                      role="status"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    "Générer"
                                  )}
                                </button>
                              </div>
                            ) : (
                              <span className="fs-12 text-muted">
                                {missionAttestationStatusLabels[
                                  mission.attestation_status
                                ] ?? "En attente"}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state text-center py-4 bg-light rounded-3 border border-dashed">
                  <div className="mb-3">
                    <i className="ti ti-briefcase fs-36 text-muted opacity-50" />
                  </div>
                  <h6 className="text-muted mb-1">Aucune mission enregistrée</h6>
                  <p className="text-muted small mb-0">
                    Créez une mission pour suivre les interventions par employé.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
        <Footer />
        {missionPreviewUrl && (
          <>
            <div
              className="modal-backdrop fade show mission-preview-backdrop"
              onClick={() => setMissionPreviewUrl(null)}
            />
            <div
              className="modal fade show d-block mission-preview-modal"
              role="dialog"
              aria-modal="true"
              onClick={() => setMissionPreviewUrl(null)}
            >
              <div
                className="modal-dialog modal-xl modal-fullscreen-sm-down"
                role="document"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Attestation de mission</h5>
                    <button
                      type="button"
                      className="btn-close"
                      aria-label="Fermer"
                      onClick={() => setMissionPreviewUrl(null)}
                    />
                  </div>
                  <div className="modal-body" style={{ minHeight: "60vh" }}>
                    <iframe
                      src={missionPreviewUrl}
                      title="Attestation de mission"
                      className="w-100 border-0"
                      style={{ minHeight: "60vh" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Missions;
