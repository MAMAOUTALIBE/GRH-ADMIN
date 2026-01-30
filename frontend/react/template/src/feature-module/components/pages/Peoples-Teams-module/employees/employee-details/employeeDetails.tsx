import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import dayjs from "dayjs";
import Footer from "../../../../../../core/common/footer/footer";
import ImageWithBasePath from "../../../../../../core/imageWithBasePath";
import { all_routes } from "../../../../../routes/all_routes";
import { getEmployee } from "../../../../../../core/services/employees.service";
type TabKey =
  | "employment"
  | "detail"
  | "document"
  | "payroll"
  | "timeoff"
  | "reviews"
  | "settings";

const EmployeeDetails = () => {
  const documentHost = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");
  const buildAbsoluteDocumentUrl = (rawUrl: string) => {
    const trimmed = rawUrl.trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    const fallbackBase =
      documentHost ||
      (typeof window !== "undefined" ? window.location.origin : "");
    if (!fallbackBase) return trimmed;
    return `${fallbackBase.replace(/\/$/, "")}/${trimmed.replace(/^\//, "")}`;
  };
  const resolveDocumentUrl = (doc: any) =>
    buildAbsoluteDocumentUrl(doc?.file_url || doc?.file || "");

  const [employee, setEmployee] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("employment");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const employeeId = searchParams.get("id");

  useEffect(() => {
    if (!employeeId) {
      navigate(all_routes.employees);
      return;
    }
    setLoading(true);
    setError(null);
    getEmployee(employeeId)
      .then((data) => setEmployee(data))
      .catch((e) =>
        setError(
          e instanceof Error ? e.message : "Impossible de charger l'employé."
        )
      )
      .finally(() => setLoading(false));
  }, [employeeId, navigate]);

  const workingDays = useMemo(() => {
    if (!employee?.working_days) return [];
    return employee.working_days
      .split(",")
      .map((d: string) => d.trim())
      .filter(Boolean);
  }, [employee]);

  const reportees = employee?.reportees ?? [];
  const documents = employee?.documents ?? [];
  useEffect(() => {
    if (documents.length) {
      console.log("doc example", documents[0]);
    }
  }, [documents]);
  const payrolls = employee?.payroll_info ?? [];
  const reviews = employee?.reviews ?? [];

  const renderTabButton = (key: TabKey, label: string) => {
    let count = 0;
    if (key === "document" && documents.length) count = documents.length;
    if (key === "reviews" && reviews.length) count = reviews.length;
    // if (key === "timeoff" && employee.leaves?.length) count = employee.leaves.length;

    return (
      <button
        type="button"
        className={`nav-link ${activeTab === key ? "active" : ""}`}
        onClick={() => setActiveTab(key)}
        role="tab"
        aria-selected={activeTab === key}
      >
        {label}
        {count > 0 && <span className="badge rounded-pill">{count}</span>}
      </button>
    );
  };

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="content">
          <p>Chargement des informations employé...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-wrapper">
        <div className="content">
          <div className="alert alert-warning">{error}</div>
        </div>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="page-wrapper">
        <div className="content">
          <div className="alert alert-info">Employé introuvable.</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="page-wrapper employee-details-page">
        <div className="content">
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <div className="page-header-ui">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div>
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb mb-1">
                        <li className="breadcrumb-item"><Link to={all_routes.employees}>Accueil</Link></li>
                        <li className="breadcrumb-item"><Link to={all_routes.employees}>Employés</Link></li>
                        <li className="breadcrumb-item active" aria-current="page">Détails</li>
                      </ol>
                    </nav>
                    <h4 className="fw-bold mb-0">Détails de l'employé</h4>
                  </div>
                  <Link to={all_routes.employees} className="btn btn-sm btn-light border">
                    <i className="ti ti-arrow-left me-1" /> Retour
                  </Link>
                </div>
              </div>

              <div
                className="nav nav-pills nav-pills-custom"
                role="tablist"
              >
                {renderTabButton("employment", "Emploi")}
                {renderTabButton("detail", "Détails")}
                {renderTabButton("document", "Documents")}
                {renderTabButton("payroll", "Paie")}
                {renderTabButton("timeoff", "Congés")}
                {renderTabButton("reviews", "Évaluations")}
                {renderTabButton("settings", "Paramètres")}
              </div>

              {activeTab === "employment" && (
                (() => {
                  const getAccentColor = () => {
                    if (employee?.team_details?.name) {
                      const team = employee.team_details.name;
                      if (team.includes("Design")) return "#7367F0"; // Vibrant Purple
                      if (team.includes("Android")) return "#28C76F"; // Vibrant Green
                      if (team.includes("Testing")) return "#EA5455"; // Vibrant Red
                      if (team.includes("Business")) return "#00CFE8"; // Vibrant Cyan
                      if (team.includes("IOS")) return "#FF9F43"; // Vibrant Orange
                      if (team.includes("PHP")) return "#4e73df"; // Vibrant Blue
                      return "#7367F0";
                    }
                    if (employee?.status === "Active") return "#28C76F";
                    if (employee?.status === "Inactive") return "#82868b";
                    if (employee?.status === "Suspended") return "#FF9F43";
                    return "#7367F0";
                  };
                  const accentColor = getAccentColor();

                  return (
                    <div className="row justify-content-center">
                      <div className="col-xl-10 col-lg-12">
                        <div
                          className="card shadow-md accent-card mb-4"
                          style={{ "--accent-color": accentColor } as React.CSSProperties}
                        >
                          <div className="card-header-lite">
                            <div className="header-bg-tint"></div>
                            <h5 className="fw-bold mb-0 text-dark">
                              <i className="ti ti-briefcase me-2" style={{ color: accentColor }}></i>
                              Informations professionnelles
                            </h5>
                          </div>
                          <div className="card-body p-0">
                            <div className="p-4">
                              <table className="table-custom-fiche">
                                <tbody>
                                  {/* Position */}
                                  <tr>
                                    <td width="35%">
                                      <div className="detail-cell">
                                        <span className="accent-bar"></span> Position
                                      </div>
                                    </td>
                                    <td>
                                      <div className="d-flex align-items-center flex-wrap gap-2">
                                        <span className="badge badge-soft-primary fs-13 d-inline-flex">
                                          {employee.job_title || "—"}
                                        </span>
                                        {employee.employment_type_details?.name && (
                                          <span className="badge badge-soft-dark border fs-13 d-inline-flex">
                                            {employee.employment_type_details.name}
                                          </span>
                                        )}
                                        {!employee.employment_type_details?.name &&
                                          employee.contract_type_details?.name && (
                                            <span className="badge badge-soft-dark border fs-13 d-inline-flex">
                                              {employee.contract_type_details.name}
                                            </span>
                                          )}
                                      </div>
                                    </td>
                                  </tr>

                                  {/* Manager */}
                                  <tr>
                                    <td>
                                      <div className="detail-cell">
                                        <span className="accent-bar"></span> Manager
                                      </div>
                                    </td>
                                    <td>
                                      {employee.manager_details ? (
                                        <div className="d-flex align-items-center">
                                          <span className="avatar avatar-sm avatar-rounded flex-shrink-0 me-2">
                                            <ImageWithBasePath
                                              src={
                                                employee.manager_details.photo ||
                                                "assets/img/managers/manager-01.jpg"
                                              }
                                              alt="manager"
                                            />
                                          </span>
                                          <span className="value-cell">{employee.manager_details.name}</span>
                                        </div>
                                      ) : (
                                        <span className="text-muted">Aucun manager défini</span>
                                      )}
                                    </td>
                                  </tr>

                                  {/* Rapporte à */}
                                  <tr>
                                    <td>
                                      <div className="detail-cell">
                                        <span className="accent-bar"></span> Rapporte à
                                      </div>
                                    </td>
                                    <td>
                                      {reportees.length ? (
                                        <div className="avatar-list-stacked">
                                          {reportees.slice(0, 5).map((rep: any) => (
                                            <span className="avatar avatar-sm avatar-rounded" key={rep.id}>
                                              <ImageWithBasePath
                                                src={rep.photo || "assets/img/employees/employee-01.jpg"}
                                                alt={rep.full_name || rep.first_name}
                                              />
                                            </span>
                                          ))}
                                          {reportees.length > 5 && (
                                            <span className="avatar avatar-sm bg-info avatar-rounded">
                                              <div className="avatar-title">+{reportees.length - 5}</div>
                                            </span>
                                          )}
                                        </div>
                                      ) : (
                                        <span className="text-muted">Aucun collaborateur rattaché</span>
                                      )}
                                    </td>
                                  </tr>

                                  {/* Bureau */}
                                  <tr>
                                    <td>
                                      <div className="detail-cell">
                                        <span className="accent-bar"></span> Bureau
                                      </div>
                                    </td>
                                    <td>
                                      <div className="d-flex align-items-center">
                                        <span className="avatar avatar-sm flex-shrink-0 me-2 p-1 bg-light rounded">
                                          <ImageWithBasePath
                                            src="assets/img/icons/company-icon-01.svg"
                                            alt="office"
                                          />
                                        </span>
                                        <span className="value-cell">{employee.office_details?.name || "—"}</span>
                                      </div>
                                    </td>
                                  </tr>

                                  {/* Jours travaillés */}
                                  <tr>
                                    <td style={{ borderBottom: 'none' }}>
                                      <div className="detail-cell">
                                        <span className="accent-bar"></span> Jours travaillés
                                      </div>
                                    </td>
                                    <td style={{ borderBottom: 'none' }}>
                                      <div className="d-flex align-items-center flex-wrap gap-2">
                                        {workingDays.length ? (
                                          workingDays.map((day: string) => (
                                            <span
                                              key={day}
                                              className="badge badge-soft-success d-inline-flex align-items-center py-1"
                                            >
                                              {day}
                                            </span>
                                          ))
                                        ) : (
                                          <span className="text-muted">Non renseigné</span>
                                        )}
                                      </div>
                                    </td>
                                  </tr>

                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()
              )}

              {activeTab === "detail" && (
                (() => {
                  const getAccentColor = () => {
                    if (employee?.team_details?.name) {
                      const team = employee.team_details.name;
                      if (team.includes("Design")) return "#6f42c1"; // violet
                      if (team.includes("Android")) return "#28c76f"; // vert
                      if (team.includes("Testing")) return "#ea5455"; // rouge
                      if (team.includes("Business")) return "#00cfe8"; // bleu
                      if (team.includes("IOS")) return "#ff9f43"; // jaune
                      if (team.includes("PHP")) return "#a1aab2"; // gris
                      return "#6f42c1"; // default team color
                    }
                    // Fallback status
                    if (employee?.status === "Active") return "#28c76f";
                    if (employee?.status === "Inactive") return "#82868b";
                    if (employee?.status === "Suspended") return "#ff9f43";
                    return "#6f42c1"; // default purple
                  };

                  const accentColor = getAccentColor();

                  // Data rows configuration
                  const proDetails = [
                    { label: "Direction", value: employee.direction },
                    { label: "Service", value: employee.service },
                    { label: "Site", value: employee.site },
                  ];

                  const personalDetails = [
                    { label: "Date de naissance", value: employee.date_naissance ? dayjs(employee.date_naissance).format("DD MMM YYYY") : null },
                    { label: "Genre", value: employee.sexe },
                    { label: "Nationalité", value: employee.nationality },
                    { label: "Adresse", value: employee.address },
                    { label: "Téléphone", value: employee.phone },
                    { label: "Pays d'emploi", value: employee.country_of_employment },
                  ];

                  return (
                    <div className="row justify-content-center">
                      <div className="col-xl-10 col-lg-12">
                        <div
                          className="card shadow-sm accent-card mb-4"
                          style={{ "--accent-color": accentColor } as React.CSSProperties}
                        >
                          {/* Header Premium */}
                          <div className="card-header-lite">
                            <div className="header-bg-tint"></div>
                            <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
                              <div className="d-flex align-items-center text-center text-md-start flex-column flex-md-row">
                                <span className="avatar avatar-xl rounded-circle border border-2 border-white shadow-sm mb-2 mb-md-0">
                                  <ImageWithBasePath
                                    src={employee.photo || "assets/img/profiles/avatar-02.jpg"}
                                    alt="Profil"
                                    className="img-fluid rounded-circle"
                                  />
                                </span>
                                <div className="ms-md-4">
                                  <h4 className="fw-bold mb-1 text-dark">{employee.full_name || "Employé"}</h4>
                                  <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-2 flex-wrap">
                                    <span className="badge bg-white text-dark border fw-medium px-2 shadow-sm rounded-pill">
                                      ID: {employee.matricule || "—"}
                                    </span>
                                    <span className="text-muted fs-13 d-flex align-items-center">
                                      <i className="ti ti-mail fs-15 align-middle me-1"></i>
                                      {employee.email || "—"}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              {employee.team_details?.name && (
                                <div className="text-end">
                                  <span
                                    className="badge rounded-pill px-3 py-2 fs-12 shadow-sm"
                                    style={{ backgroundColor: accentColor, color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}
                                  >
                                    {employee.team_details.name}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Body: Tables Fiche */}
                          <div className="card-body p-0">
                            <div className="row g-0">

                              {/* Professionnel Column */}
                              <div className="col-md-12">
                                <div className="p-4">
                                  <div className="row">
                                    <div className="col-lg-6 mb-4 mb-lg-0">
                                      <h6 className="fw-bold text-uppercase text-muted fs-11 ls-1 mb-3 bg-light d-inline-block px-2 py-1 rounded">
                                        <i className="ti ti-briefcase me-1"></i> Informations Professionnelles
                                      </h6>
                                      <table className="table-custom-fiche">
                                        <tbody>
                                          {proDetails.map((item, idx) => (
                                            <tr key={idx}>
                                              <td width="40%">
                                                <div className="detail-cell">
                                                  <span className="accent-bar"></span> {item.label}
                                                </div>
                                              </td>
                                              <td><span className="value-cell">{item.value || "—"}</span></td>
                                            </tr>
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>

                                    <div className="col-lg-6">
                                      <h6 className="fw-bold text-uppercase text-muted fs-11 ls-1 mb-3 bg-light d-inline-block px-2 py-1 rounded">
                                        <i className="ti ti-user me-1"></i> Informations Personnelles
                                      </h6>
                                      <table className="table-custom-fiche">
                                        <tbody>
                                          {personalDetails.map((item, idx) => (
                                            <tr key={idx}>
                                              <td width="40%">
                                                <div className="detail-cell">
                                                  <span className="accent-bar"></span> {item.label}
                                                </div>
                                              </td>
                                              <td><span className="value-cell">{item.value || "—"}</span></td>
                                            </tr>
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                </div>
                              </div>

                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()
              )}

              {activeTab === "document" && (
                <div className="card shadow card-sm card-accent accent-purple mb-0">
                  <div className="card-header-mini">
                    <h6><i className="ti ti-file-text" /> Documents</h6>
                  </div>
                  <div className="card-body">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div>
                        <h6 className="fw-semibold fs-16 mb-1">Liste des documents</h6>
                        <p className="fs-12 fw-medium text-gray mb-0">
                          Documents personnels et d'emploi
                        </p>
                      </div>
                    </div>
                    <div className="table-responsive table-custom-wrapper">
                      <table className="table table-custom align-middle mb-0">
                        <thead>
                          <tr>
                            <th>Nom</th>
                            <th>Type</th>
                            <th>Ajouté le</th>
                            <th className="text-end">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {documents.length ? (
                            documents.map((doc: any) => {
                              const name = doc.title || doc.name || "Document";
                              const typeLabel = doc.type_document || doc.document_type || "—";
                              const dateValue =
                                doc.created_at || doc.added_at || doc.date_document;
                              const formattedDate = dateValue
                                ? dayjs(dateValue).format("DD MMM YYYY")
                                : "—";
                              const documentUrl = resolveDocumentUrl(doc);
                              const hasFile = Boolean(documentUrl);

                              return (
                                <tr key={doc.id}>
                                  <td className="fw-medium text-dark">{name}</td>
                                  <td><span className="badge badge-soft-light text-dark border">{typeLabel}</span></td>
                                  <td>{formattedDate}</td>
                                  <td className="text-end">
                                    <button
                                      type="button"
                                      className="btn btn-sm btn-icon btn-light border-0 rounded-circle shadow-sm"
                                      title={
                                        hasFile
                                          ? "Visualiser le document"
                                          : "Aucun fichier"
                                      }
                                      disabled={!hasFile}
                                      aria-label={hasFile ? "Visualiser le document" : "Aucun fichier"}
                                      onClick={(event) => {
                                        event.preventDefault();
                                        if (!hasFile || !documentUrl) return;
                                        if (typeof window !== "undefined") {
                                          window.open(
                                            documentUrl,
                                            "_blank",
                                            "noopener,noreferrer"
                                          );
                                        }
                                      }}
                                    >
                                      <i className="ti ti-eye text-primary" />
                                    </button>
                                  </td>
                                </tr>
                              );
                            })
                          ) : (
                            <tr>
                              <td colSpan={4}>
                                <div className="text-center py-5">
                                  <div className="mb-3">
                                    <i className="ti ti-file-off fs-36 text-muted opacity-50" />
                                  </div>
                                  <p className="text-muted mb-0">Aucun document disponible.</p>
                                </div>
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "payroll" && (
                <div className="card shadow card-sm card-accent accent-green mb-0">
                  <div className="card-header-mini">
                    <h6><i className="ti ti-cash" /> Paie et Rémunération</h6>
                  </div>
                  <div className="card-body">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div>
                        <h6 className="fw-semibold fs-16 mb-1">Informations de paie</h6>
                        <p className="fs-12 fw-medium text-gray mb-0">
                          Salaires et fréquences
                        </p>
                      </div>
                    </div>
                    <div className="table-responsive table-custom-wrapper">
                      <table className="table table-custom align-middle mb-0">
                        <thead>
                          <tr>
                            <th>Devise</th>
                            <th>Montant</th>
                            <th>Fréquence</th>
                            <th>Date de début</th>
                            <th className="text-end">Actif</th>
                          </tr>
                        </thead>
                        <tbody>
                          {payrolls.length ? (
                            payrolls.map((pay: any) => (
                              <tr key={pay.id}>
                                <td>{pay.currency || employee.salary_currency || "—"}</td>
                                <td className="fw-bold text-dark">{pay.salary || employee.salary_amount || "—"}</td>
                                <td>{pay.frequency || employee.salary_frequency || "—"}</td>
                                <td>
                                  {pay.start_date
                                    ? dayjs(pay.start_date).format("DD MMM YYYY")
                                    : "—"}
                                </td>
                                <td className="text-end">
                                  <span
                                    className={`badge ${pay.is_active ? "badge-soft-success" : "badge-soft-danger"
                                      }`}
                                  >
                                    {pay.is_active ? "Oui" : "Non"}
                                  </span>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan={5}>
                                <div className="text-center py-4">
                                  <p className="text-muted mb-0">Aucune information de paie disponible.</p>
                                </div>
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "timeoff" && (
                <div className="card shadow card-sm card-accent accent-cyan mb-0">
                  <div className="card-header-mini">
                    <h6><i className="ti ti-calendar-off" /> Gestion des Congés</h6>
                  </div>
                  <div className="card-body">
                    <h6 className="fw-semibold fs-16 mb-1">Historique des congés</h6>
                    <p className="fs-12 fw-medium text-gray mb-2">
                      Connexion à l'API des congés à prévoir.
                    </p>

                    <div className="empty-state text-center py-4 bg-light rounded-3 border border-dashed">
                      <div className="mb-3">
                        <i className="ti ti-calendar-stats fs-36 text-muted opacity-50" />
                      </div>
                      <h6 className="text-muted mb-1">Aucune donnée disponible</h6>
                      <p className="text-muted small mb-0">Aucune donnée de congés n'est encore reliée.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <div className="card shadow card-sm card-accent accent-orange mb-0">
                  <div className="card-header-mini">
                    <h6><i className="ti ti-star" /> Évaluations & Feedbacks</h6>
                  </div>
                  <div className="card-body">
                    <h6 className="fw-semibold fs-16 mb-1">Liste des évaluations</h6>
                    <p className="fs-12 fw-medium text-gray mb-3">
                      Historique des scores et commentaires
                    </p>
                    <div className="table-responsive table-custom-wrapper">
                      <table className="table table-custom align-middle mb-0">
                        <thead>
                          <tr>
                            <th>Date</th>
                            <th>Score</th>
                            <th>Commentaires</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reviews.length ? (
                            reviews.map((rev: any) => (
                              <tr key={rev.id}>
                                <td>
                                  {rev.review_date
                                    ? dayjs(rev.review_date).format("DD MMM YYYY")
                                    : "—"}
                                </td>
                                <td>
                                  <span className="badge badge-soft-warning fs-13">
                                    <i className="ti ti-star-filled me-1"></i>
                                    {rev.score || "—"}
                                  </span>
                                </td>
                                <td className="text-wrap" style={{ maxWidth: '300px' }}>
                                  <span className="text-truncate-2">{rev.comments || "—"}</span>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan={3}>
                                <div className="text-center py-4">
                                  <p className="text-muted mb-0">Aucune évaluation disponible.</p>
                                </div>
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "settings" && (
                <div className="card shadow card-sm card-accent accent-blue mb-0">
                  <div className="card-header-mini">
                    <h6><i className="ti ti-settings" /> Paramètres du compte</h6>
                  </div>
                  <div className="card-body">
                    <h6 className="fw-semibold fs-16 mb-3">Configuration</h6>

                    <div className="row g-3">
                      <div className="col-md-6">
                        <div className="p-3 border rounded bg-light">
                          <label className="form-label text-muted small text-uppercase fw-bold mb-2">Statut du compte</label>
                          <div className="d-flex align-items-center">
                            <span className={`badge ${employee.statut === 'Actif' ? 'badge-soft-success' : 'badge-soft-secondary'} fs-14`}>
                              {employee.statut || "—"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="p-3 border rounded bg-light">
                          <label className="form-label text-muted small text-uppercase fw-bold mb-2">Visibilité Annuaire</label>
                          <div className="d-flex align-items-center">
                            <span className={`badge ${employee.is_visible ? 'badge-soft-success' : 'badge-soft-warning'} fs-14`}>
                              <i className={`ti ${employee.is_visible ? 'ti-eye' : 'ti-eye-off'} me-1`}></i>
                              {employee.is_visible
                                ? "Visible"
                                : "Masqué"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <hr className="my-4 border-light" />

                    <div className="d-flex align-items-center justify-content-between text-muted fs-12">
                      <div>
                        <i className="ti ti-calendar me-1"></i> Créé le :
                        {" "}
                        <span className="fw-medium text-dark">
                          {employee.created_at
                            ? dayjs(employee.created_at).format("DD MMM YYYY")
                            : "—"}
                        </span>
                      </div>
                      <div>
                        <i className="ti ti-edit me-1"></i> Mis à jour le :
                        {" "}
                        <span className="fw-medium text-dark">
                          {employee.updated_at
                            ? dayjs(employee.updated_at).format("DD MMM YYYY")
                            : "—"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};
export default EmployeeDetails;
