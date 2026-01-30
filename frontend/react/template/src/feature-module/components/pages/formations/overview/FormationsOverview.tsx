import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import "./FormationsOverview.scss";
import SearchInput from "../../../../../core/common/dataTable/dataTableSearch";
import { useDebounce } from "../../../../../core/hooks/useDebounce";
import { showToast } from "../../../../../core/common/toast";
import { all_routes } from "../../../../routes/all_routes";
import type { Training, ChoiceOption } from "../../../../services/api/training/trainings";
import { downloadCertificate, listCertificates } from "../../../../services/api/training/certificates";
import type { TrainingCertificate } from "../../../../services/api/training/certificates";
import { listEnrollments, updateEnrollment } from "../../../../services/api/training/enrollments";
import type { TrainingEnrollment } from "../../../../services/api/training/enrollments";
import { listModules } from "../../../../services/api/training/modules";
import type { TrainingModule } from "../../../../services/api/training/modules";
import { getTrainingStats } from "../../../../services/api/training/stats";
import type { TrainingStats } from "../../../../services/api/training/stats";
import { listProviders } from "../../../../services/api/training/providers";
import type { TrainingProvider } from "../../../../services/api/training/providers";
import { listTypes } from "../../../../services/api/training/types";
import type { TrainingType } from "../../../../services/api/training/types";
import {
  listFormations,
  listTrainingModes,
  listTrainingStatuses,
} from "../../../../services/api/training/trainings";

const ORDERING_OPTIONS = [
  { value: "-start_date", label: "Trier par : Dernières par date" },
  { value: "start_date", label: "Trier par : Plus anciennes" },
  { value: "title", label: "Trier par : Nom A → Z" },
  { value: "-title", label: "Trier par : Nom Z → A" },
];

type OptionsState<T> = {
  data: T[];
  loading: boolean;
  error: string | null;
};

const TAB_LIST = [
  { key: "catalogue", label: "Catalogue" },
  { key: "inscriptions", label: "Inscriptions" },
  { key: "attestations", label: "Attestations" },
  { key: "organismes", label: "Organismes" },
] as const;

type TabKey = (typeof TAB_LIST)[number]["key"];

const STAT_CARDS: Array<{
  key: keyof TrainingStats;
  title: string;
  caption: string;
  icon: string;
}> = [
  { key: "formations_total", title: "Formations", caption: "Total planifié", icon: "ti ti-layers" },
  { key: "sessions_active", title: "Sessions en cours", caption: "Status en cours", icon: "ti ti-calendar" },
  { key: "enrollments_month", title: "Inscriptions (mois)", caption: "Nouvelles inscriptions", icon: "ti ti-user" },
  { key: "completion_rate", title: "Taux de complétion", caption: "Basé sur les inscriptions", icon: "ti ti-badge-check" },
  { key: "certificates_generated", title: "Attestations générées", caption: "PDF disponibles", icon: "ti ti-certificate" },
  { key: "budget_used", title: "Budget consommé", caption: "Période active", icon: "ti ti-wallet" },
];

const TRAINING_PAGE_SIZE = 8;

type TrainingFilters = {
  search: string;
  type: string;
  status: string;
  mode: string;
  ordering: string;
  page: number;
  page_size: number;
};

const formatCurrency = (value: number | null | undefined, currency?: string) => {
  if (value === null || value === undefined) {
    return "—";
  }
  try {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: currency || "XOF",
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${value.toLocaleString()} ${currency ?? ""}`.trim();
  }
};

const getBadgeClass = (value: string | undefined, map: Record<string, string>) => {
  if (!value) return "badge-soft-secondary";
  return map[value] || "badge-soft-secondary";
};

const getEnrollmentBadge = (value: string | undefined) => getBadgeClass(value, {
  pending: "badge-soft-warning",
  approved: "badge-soft-success",
  rejected: "badge-soft-danger",
  completed: "badge-soft-secondary",
});

const getCertificateBadge = (value: string | undefined) => getBadgeClass(value, {
  valid: "badge-soft-success",
  expired: "badge-soft-danger",
});

const FormationsOverview = () => {
  const [activeTab, setActiveTab] = useState<TabKey>("catalogue");
  const [stats, setStats] = useState<TrainingStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 300);

  const [trainingsFilters, setTrainingsFilters] = useState<TrainingFilters>({
    search: "",
    type: "",
    status: "",
    mode: "",
    ordering: "-start_date",
    page: 1,
    page_size: TRAINING_PAGE_SIZE,
  });

  const [trainingsState, setTrainingsState] = useState({
    data: [] as Training[],
    loading: true,
    error: null as string | null,
    meta: { count: 0, next: null as string | null, previous: null as string | null },
  });

  const [modulesState, setModulesState] = useState({
    data: [] as TrainingModule[],
    loading: true,
    error: null as string | null,
  });

  const [typesState, setTypesState] = useState({
    data: [] as TrainingType[],
    loading: true,
    error: null as string | null,
  });

  const [statusOptionsState, setStatusOptionsState] = useState<OptionsState<ChoiceOption>>({
    data: [],
    loading: true,
    error: null,
  });

  const [modeOptionsState, setModeOptionsState] = useState<OptionsState<ChoiceOption>>({
    data: [],
    loading: true,
    error: null,
  });

  const [providersState, setProvidersState] = useState({
    data: [] as TrainingProvider[],
    loading: true,
    error: null as string | null,
  });
  const [providersSearch, setProvidersSearch] = useState("");

  const [enrollmentsState, setEnrollmentsState] = useState({
    data: [] as TrainingEnrollment[],
    loading: true,
    error: null as string | null,
  });

  const [certificatesState, setCertificatesState] = useState({
    data: [] as TrainingCertificate[],
    loading: true,
    error: null as string | null,
  });

  useEffect(() => {
    setTrainingsFilters((prev) => ({ ...prev, search: debouncedSearch, page: 1 }));
  }, [debouncedSearch]);

  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError(null);
    try {
      const payload = await getTrainingStats();
      setStats(payload);
    } catch (error) {
      console.error("fetchStats", error);
      setStatsError("Impossible de charger les statistiques");
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const fetchTrainings = useCallback(async (filters: TrainingFilters) => {
    setTrainingsState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const payload = await listFormations({
        search: filters.search || undefined,
        training_type: filters.type || undefined,
        status: filters.status || undefined,
        mode: filters.mode || undefined,
        ordering: filters.ordering || undefined,
        page: filters.page,
        page_size: filters.page_size,
      });
      setTrainingsState({
        data: payload.results,
        loading: false,
        error: null,
        meta: {
          count: payload.count,
          next: payload.next,
          previous: payload.previous,
        },
      });
    } catch (error) {
      console.error("fetchTrainings", error);
      setTrainingsState((prev) => ({
        ...prev,
        loading: false,
        error: "Impossible de charger les formations",
      }));
    }
  }, []);

  const fetchModules = useCallback(async () => {
    setModulesState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const payload = await listModules({ page_size: 12 });
      setModulesState({ data: payload.results, loading: false, error: null });
    } catch (error) {
      console.error("fetchModules", error);
      setModulesState((prev) => ({ ...prev, loading: false, error: "Impossible de charger les modules" }));
    }
  }, []);

  const fetchTypes = useCallback(async () => {
    setTypesState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const payload = await listTypes({ page_size: 20 });
      setTypesState({ data: payload.results, loading: false, error: null });
    } catch (error) {
      console.error("fetchTypes", error);
      setTypesState((prev) => ({ ...prev, loading: false, error: "Impossible de charger les types" }));
    }
  }, []);

  const fetchStatuses = useCallback(async () => {
    setStatusOptionsState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await listTrainingStatuses();
      setStatusOptionsState({ data, loading: false, error: null });
    } catch (error) {
      console.error("fetchStatuses", error);
      setStatusOptionsState((prev) => ({
        ...prev,
        loading: false,
        error: "Impossible de charger les statuts",
      }));
    }
  }, []);

  const fetchModes = useCallback(async () => {
    setModeOptionsState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await listTrainingModes();
      setModeOptionsState({ data, loading: false, error: null });
    } catch (error) {
      console.error("fetchModes", error);
      setModeOptionsState((prev) => ({
        ...prev,
        loading: false,
        error: "Impossible de charger les modes",
      }));
    }
  }, []);

  const fetchProviders = useCallback(async () => {
    setProvidersState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const payload = await listProviders({ page_size: 20 });
      setProvidersState({ data: payload.results, loading: false, error: null });
    } catch (error) {
      console.error("fetchProviders", error);
      setProvidersState((prev) => ({
        ...prev,
        loading: false,
        error: "Impossible de charger les organismes",
      }));
    }
  }, []);

  const fetchEnrollments = useCallback(async () => {
    setEnrollmentsState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const payload = await listEnrollments({ page_size: 15 });
      setEnrollmentsState({ data: payload.results, loading: false, error: null });
    } catch (error) {
      console.error("fetchEnrollments", error);
      setEnrollmentsState((prev) => ({
        ...prev,
        loading: false,
        error: "Impossible de charger les inscriptions",
      }));
    }
  }, []);

  const fetchCertificates = useCallback(async () => {
    setCertificatesState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const payload = await listCertificates({ page_size: 12 });
      setCertificatesState({ data: payload.results, loading: false, error: null });
    } catch (error) {
      console.error("fetchCertificates", error);
      setCertificatesState((prev) => ({
        ...prev,
        loading: false,
        error: "Impossible de charger les attestations",
      }));
    }
  }, []);

  useEffect(() => {
    fetchStats();
    fetchModules();
    fetchTypes();
    fetchStatuses();
    fetchModes();
    fetchProviders();
    fetchEnrollments();
    fetchCertificates();
  }, [
    fetchStats,
    fetchModules,
    fetchTypes,
    fetchStatuses,
    fetchModes,
    fetchProviders,
    fetchEnrollments,
    fetchCertificates,
  ]);

  useEffect(() => {
    fetchTrainings(trainingsFilters);
  }, [trainingsFilters, fetchTrainings]);

  const moduleCounts = useMemo(() => {
    const counts: Record<number, number> = {};
    trainingsState.data.forEach((training) => {
      if (training.module) {
        counts[training.module] = (counts[training.module] ?? 0) + 1;
      }
    });
    return counts;
  }, [trainingsState.data]);

  const typeCounts = useMemo(() => {
    const counts: Record<number, number> = {};
    trainingsState.data.forEach((training) => {
      if (training.training_type) {
        counts[training.training_type] = (counts[training.training_type] ?? 0) + 1;
      }
    });
    return counts;
  }, [trainingsState.data]);

  const statusLabelLookup = useMemo(
    () =>
      statusOptionsState.data.reduce(
        (acc, option) => ({ ...acc, [option.value]: option.label }),
        {} as Record<string, string>
      ),
    [statusOptionsState.data]
  );

  const modeLabelLookup = useMemo(
    () =>
      modeOptionsState.data.reduce(
        (acc, option) => ({ ...acc, [option.value]: option.label }),
        {} as Record<string, string>
      ),
    [modeOptionsState.data]
  );

  const filteredProviders = useMemo(() => {
    const term = providersSearch.trim().toLowerCase();
    if (!term) {
      return providersState.data;
    }
    return providersState.data.filter((provider) => provider.name.toLowerCase().includes(term));
  }, [providersSearch, providersState.data]);

  const handlePageChange = (direction: "prev" | "next") => {
    setTrainingsFilters((prev) => {
      const target = direction === "next" ? prev.page + 1 : Math.max(prev.page - 1, 1);
      return { ...prev, page: target };
    });
  };

  const handleEnrollmentAction = useCallback(
    async (enrollmentId: number, status: TrainingEnrollment["status"]) => {
      try {
        await updateEnrollment(enrollmentId, { status });
        showToast("Inscription mise à jour", "success");
        fetchEnrollments();
        fetchStats();
        fetchTrainings(trainingsFilters);
      } catch (error) {
        console.error("handleEnrollmentAction", error);
        showToast("Impossible de mettre à jour l'inscription", "danger");
      }
    },
    [fetchEnrollments, fetchStats, fetchTrainings, trainingsFilters]
  );

  const handleDownloadCertificate = useCallback(async (certificate: TrainingCertificate) => {
    if (!certificate.id) return;
    if (typeof window === "undefined") return;
    try {
      const blob = await downloadCertificate(certificate.id);
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.download = `${certificate.certificate_number || "attestation"}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      showToast("Impossible de télécharger l'attestation", "danger");
    }
  }, []);

  const startIndex = (trainingsFilters.page - 1) * trainingsFilters.page_size + 1;
  const endIndex = Math.min(trainingsFilters.page * trainingsFilters.page_size, trainingsState.meta.count);
  const rangeLabel = trainingsState.meta.count ? `${startIndex}–${endIndex}` : "0";

  const renderTableSkeleton = (rows = 4, columns = 5) => (
    <div className="d-flex flex-column gap-3">
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={`table-skeleton-row-${rowIndex}`} className="d-flex align-items-center gap-3">
          {Array.from({ length: columns }).map((__, columnIndex) => (
            <div
              key={`table-skeleton-cell-${columnIndex}`}
              className="placeholder rounded w-100"
              style={{ height: 16, flex: 1 }}
            ></div>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <div className="page-wrapper" style={{ backgroundColor: "#F8FAFC" }}>
      <div className="content pb-4" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="d-flex flex-column flex-md-row align-items-start justify-content-between gap-3 mb-4">
          <div>
            <h4 className="page-title mb-1">Formations</h4>
            <p className="text-muted mb-0">Pilotage, catalogue, inscriptions et attestations</p>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <Link to={all_routes.formationsTrainingsCreate} className="btn btn-success">
              <i className="ti ti-plus me-1" /> Nouvelle formation
            </Link>
            <Link to={all_routes.formationsEnrollmentsCreate} className="btn btn-outline-success">
              <i className="ti ti-user-plus me-1" /> Inscription
            </Link>
            <button
              type="button"
              className="btn btn-light border text-dark"
              onClick={() => showToast("Importer n'est pas encore configuré", "info")}
            >
              Importer
            </button>
            <button
              type="button"
              className="btn btn-light border text-dark"
              onClick={() => showToast("Exporter n'est pas encore configuré", "info")}
            >
              Exporter
            </button>
          </div>
        </div>

        <div className="row g-3 mb-4">
          {STAT_CARDS.map((card) => (
            <div className="col-6 col-lg-4 col-xl-2" key={card.key}>
              <div
                className="card h-100 border-0"
                style={{
                  borderRadius: 16,
                  boxShadow: "0 10px 25px rgba(15, 23, 42, 0.08)",
                  backgroundColor: "#fff",
                }}
              >
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between mb-3">
                    <div>
                      <small className="text-uppercase text-muted">{card.title}</small>
                    </div>
                    <i className={`${card.icon} text-success fs-5`}></i>
                  </div>
                  <h5 className="mb-2 d-flex align-items-baseline gap-2">
                    {statsLoading ? (
                      <span className="placeholder-glow w-75">
                        <span className="placeholder" style={{ width: "120px", height: 18 }} />
                      </span>
                    ) : card.key === "budget_used" ? (
                      formatCurrency(stats?.[card.key] as number, stats?.currency)
                    ) : card.key === "completion_rate" ? (
                      stats ? `${stats.completion_rate.toFixed(1)} %` : "—"
                    ) : (
                      stats?.[card.key] ?? "—"
                    )}
                  </h5>
                  <p className="text-muted mb-0">{card.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {statsError && (
          <div className="alert alert-danger d-flex justify-content-between align-items-center">
            <div>{statsError}</div>
            <button className="btn btn-sm btn-outline-light" onClick={fetchStats}>Réessayer</button>
          </div>
        )}

        <div
          className="card border-0 shadow-sm"
          style={{ borderRadius: 18, backgroundColor: "#fff" }}
        >
          <div className="card-body p-4">
            <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center justify-content-between gap-3 mb-4">
              <div className="d-flex flex-wrap gap-2">
                {TAB_LIST.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    className={`btn btn-sm ${activeTab === tab.key ? "btn-success" : "btn-outline-secondary"}`}
                    onClick={() => setActiveTab(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="text-muted small">{activeTab === "catalogue" ? "Catalogue des formations" : ""}</div>
            </div>

            {activeTab === "catalogue" && (
              <div className="catalogue-section">
                <FiltersBar
                  searchValue={searchInput}
                  onSearchChange={setSearchInput}
                  selectedType={trainingsFilters.type}
                  onTypeChange={(value) =>
                    setTrainingsFilters((prev) => ({ ...prev, type: value, page: 1 }))
                  }
                  typeOptions={typesState.data}
                  typeLoading={typesState.loading}
                  selectedStatus={trainingsFilters.status}
                  statusOptions={statusOptionsState.data}
                  statusLoading={statusOptionsState.loading}
                  onStatusChange={(value) =>
                    setTrainingsFilters((prev) => ({ ...prev, status: value, page: 1 }))
                  }
                  selectedMode={trainingsFilters.mode}
                  modeOptions={modeOptionsState.data}
                  modeLoading={modeOptionsState.loading}
                  onModeChange={(value) =>
                    setTrainingsFilters((prev) => ({ ...prev, mode: value, page: 1 }))
                  }
                  orderingValue={trainingsFilters.ordering}
                  orderingOptions={ORDERING_OPTIONS}
                  onOrderingChange={(value) =>
                    setTrainingsFilters((prev) => ({ ...prev, ordering: value, page: 1 }))
                  }
                  addRoute={all_routes.formationsTrainingsCreate}
                />

                <TrainingTable
                  trainings={trainingsState.data}
                  loading={trainingsState.loading}
                  error={trainingsState.error}
                  onRetry={() => fetchTrainings(trainingsFilters)}
                  rangeLabel={rangeLabel}
                  totalCount={trainingsState.meta.count}
                  onPrevPage={() => handlePageChange("prev")}
                  onNextPage={() => handlePageChange("next")}
                  canPrev={trainingsFilters.page > 1}
                  canNext={Boolean(trainingsState.meta.next)}
                  editRoute={(training) => `${all_routes.formationsTrainings}/${training.id}`}
                  addRoute={all_routes.formationsTrainingsCreate}
                  statusLabelLookup={statusLabelLookup}
                  modeLabelLookup={modeLabelLookup}
                  renderSkeleton={() => renderTableSkeleton(6, 6)}
                />

                <div className="catalogue-meta-grid">
                  <div className="catalogue-meta-card">
                    <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
                      <div className="card-header border-0">
                        <h6 className="mb-0">Modules</h6>
                      </div>
                      <div className="card-body">
                        {modulesState.loading ? (
                          renderTableSkeleton(1, 4)
                        ) : modulesState.error ? (
                          <div className="alert alert-danger mb-3">{modulesState.error}</div>
                        ) : modulesState.data.length === 0 ? (
                          <p className="text-muted">Aucun module disponible.</p>
                        ) : (
                          modulesState.data.slice(0, 6).map((module) => (
                            <div key={module.id} className="d-flex align-items-center justify-content-between mb-3">
                              <div>
                                <strong>{module.title}</strong>
                                <div className="text-muted small">
                                  {module.provider_details?.name || "Organisme"}
                                </div>
                              </div>
                              <span className="badge rounded bg-success bg-opacity-10 text-success">{moduleCounts[module.id] ?? 0} formations</span>
                            </div>
                          ))
                        )}
                        <Link to={all_routes.formationsModulesCreate} className="btn btn-sm btn-outline-success w-100">
                          Ajouter un module
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="catalogue-meta-card">
                    <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
                      <div className="card-header border-0">
                        <h6 className="mb-0">Types de formation</h6>
                      </div>
                      <div className="card-body">
                        {typesState.loading ? (
                          renderTableSkeleton(2, 3)
                        ) : typesState.error ? (
                          <div className="alert alert-danger mb-3">{typesState.error}</div>
                        ) : (
                          <div className="d-flex flex-wrap gap-2">
                            {typesState.data.slice(0, 8).map((type) => (
                              <span key={type.id} className="badge rounded-pill bg-light text-dark px-3 py-2 d-flex align-items-center gap-2">
                                <span>{type.name}</span>
                                <span className="badge rounded-pill bg-white text-muted">{typeCounts[type.id] ?? 0}</span>
                              </span>
                            ))}
                          </div>
                        )}
                        <Link to={all_routes.formationsTypesCreate} className="btn btn-sm btn-outline-success mt-3 w-100">
                          Ajouter un type
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "inscriptions" && (
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h6 className="mb-0">Inscriptions récentes</h6>
                  <Link to={all_routes.formationsEnrollmentsCreate} className="btn btn-sm btn-success">
                    <i className="ti ti-plus me-1" /> Ajouter une inscription
                  </Link>
                </div>
                {enrollmentsState.loading ? (
                  renderTableSkeleton(5)
                ) : enrollmentsState.error ? (
                  <div className="alert alert-danger d-flex justify-content-between align-items-center">
                    <div>{enrollmentsState.error}</div>
                    <button className="btn btn-sm btn-outline-light" onClick={fetchEnrollments}>Réessayer</button>
                  </div>
                ) : enrollmentsState.data.length === 0 ? (
                  <div className="border rounded-3 p-4 text-center">
                    <p className="mb-2">Aucune inscription enregistrée.</p>
                    <Link to={all_routes.formationsEnrollmentsCreate} className="btn btn-sm btn-success">
                      Ajouter une inscription
                    </Link>
                  </div>
                ) : (
                  <div className="table-responsive shadow-sm rounded-3">
                    <table className="table table-borderless align-middle mb-0">
                      <thead>
                        <tr>
                          <th>Formation</th>
                          <th>Employé</th>
                          <th>Status</th>
                          <th>Date</th>
                          <th className="text-end">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {enrollmentsState.data.map((enrollment) => (
                          <tr key={enrollment.id}>
                            <td>{enrollment.training_title || "—"}</td>
                            <td>{enrollment.employee_details?.full_name || "—"}</td>
                            <td>
                              <span className={`badge ${getEnrollmentBadge(enrollment.status)} text-capitalize`}>
                                {enrollment.status}
                              </span>
                            </td>
                            <td>{enrollment.enrolled_at ? dayjs(enrollment.enrolled_at).format("DD MMM YYYY") : "—"}</td>
                            <td className="text-end">
                              {enrollment.status === "pending" ? (
                                <div className="d-flex justify-content-end gap-2 flex-wrap">
                                  <button
                                    type="button"
                                    className="btn btn-sm btn-success"
                                    onClick={() => handleEnrollmentAction(enrollment.id, "approved")}
                                  >
                                    Valider
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-sm btn-danger"
                                    onClick={() => handleEnrollmentAction(enrollment.id, "rejected")}
                                  >
                                    Rejeter
                                  </button>
                                </div>
                              ) : (
                                <span className="text-muted small">Aucune action</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === "attestations" && (
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h6 className="mb-0">Attestations</h6>
                  <Link to={all_routes.formationsCertificatesCreate} className="btn btn-sm btn-success">
                    <i className="ti ti-plus me-1" /> Générer
                  </Link>
                </div>
                {certificatesState.loading ? (
                  renderTableSkeleton(5)
                ) : certificatesState.error ? (
                  <div className="alert alert-danger d-flex justify-content-between align-items-center">
                    <div>{certificatesState.error}</div>
                    <button className="btn btn-sm btn-outline-light" onClick={fetchCertificates}>Réessayer</button>
                  </div>
                ) : certificatesState.data.length === 0 ? (
                  <div className="border rounded-3 p-4 text-center">
                    <p className="mb-2">Aucune attestation générée pour le moment.</p>
                    <Link to={all_routes.formationsCertificatesCreate} className="btn btn-sm btn-success">
                      Générer une attestation
                    </Link>
                  </div>
                ) : (
                  <div className="table-responsive shadow-sm rounded-3">
                    <table className="table table-borderless align-middle mb-0">
                      <thead>
                        <tr>
                          <th>Attestation</th>
                          <th>Formation</th>
                          <th>Employé</th>
                          <th>Status</th>
                          <th>Date</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {certificatesState.data.map((certificate) => (
                          <tr key={certificate.id}>
                            <td>{certificate.certificate_number}</td>
                            <td>{certificate.enrollment_details?.training_title || "—"}</td>
                            <td>{certificate.enrollment_details?.employee_details?.full_name || "—"}</td>
                            <td>
                              <span className={`badge ${getCertificateBadge(certificate.status)} text-capitalize`}>
                                {certificate.status}
                              </span>
                            </td>
                            <td>{certificate.issued_at ? dayjs(certificate.issued_at).format("DD MMM YYYY") : "—"}</td>
                            <td className="text-end">
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => handleDownloadCertificate(certificate)}
                              >
                                Télécharger
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === "organismes" && (
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h6 className="mb-0">Organismes</h6>
                  <Link to={all_routes.formationsProvidersCreate} className="btn btn-sm btn-success">
                    <i className="ti ti-plus me-1" /> Ajouter
                  </Link>
                </div>
                <div className="d-flex gap-2 mb-3">
                  <SearchInput
                    value={providersSearch}
                    onChange={setProvidersSearch}
                    placeholder="Rechercher un organisme"
                  />
                </div>
                {providersState.loading ? (
                  renderTableSkeleton(4)
                ) : providersState.error ? (
                  <div className="alert alert-danger d-flex justify-content-between align-items-center">
                    <div>{providersState.error}</div>
                    <button className="btn btn-sm btn-outline-light" onClick={fetchProviders}>Réessayer</button>
                  </div>
                ) : filteredProviders.length === 0 ? (
                  <div className="border rounded-3 p-4 text-center">
                    <p className="mb-2">Aucun organisme trouvé.</p>
                    <Link to={all_routes.formationsProvidersCreate} className="btn btn-sm btn-success">
                      Ajouter un organisme
                    </Link>
                  </div>
                ) : (
                  <div className="table-responsive shadow-sm rounded-3">
                    <table className="table table-borderless align-middle mb-0">
                      <thead>
                        <tr>
                          <th>Nom</th>
                          <th>Email</th>
                          <th>Téléphone</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProviders.map((provider) => (
                          <tr key={provider.id}>
                            <td>{provider.name}</td>
                            <td>{provider.email}</td>
                            <td>{provider.phone || "—"}</td>
                            <td>
                              <span
                                className={`badge ${provider.is_active ? "badge-soft-success" : "badge-soft-secondary"}`}
                              >
                                {provider.is_active ? "Actif" : "Inactif"}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
      </div>
    </div>
  </div>
  );
};

type OrderingOption = (typeof ORDERING_OPTIONS)[number];

type FiltersBarProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  selectedType: string;
  onTypeChange: (value: string) => void;
  typeOptions: TrainingType[];
  typeLoading: boolean;
  selectedStatus: string;
  onStatusChange: (value: string) => void;
  statusOptions: ChoiceOption[];
  statusLoading: boolean;
  selectedMode: string;
  onModeChange: (value: string) => void;
  modeOptions: ChoiceOption[];
  modeLoading: boolean;
  orderingValue: string;
  orderingOptions: OrderingOption[];
  onOrderingChange: (value: string) => void;
  addRoute: string;
};

const FiltersBar = ({
  searchValue,
  onSearchChange,
  selectedType,
  onTypeChange,
  typeOptions,
  typeLoading,
  selectedStatus,
  onStatusChange,
  statusOptions,
  statusLoading,
  selectedMode,
  onModeChange,
  modeOptions,
  modeLoading,
  orderingValue,
  orderingOptions,
  onOrderingChange,
  addRoute,
}: FiltersBarProps) => (
  <div className="filters-bar">
    <div className="filter-control filter-control--wide">
      <SearchInput
        value={searchValue}
        onChange={onSearchChange}
        placeholder="Rechercher une formation…"
      />
    </div>
    <div className="filter-control">
      <select
        value={selectedType}
        onChange={(event) => onTypeChange(event.target.value)}
        className="form-select form-select-sm"
        disabled={typeLoading}
      >
        <option value="">{typeLoading ? "Chargement..." : "Tous les types"}</option>
        {typeOptions.map((type) => (
          <option key={type.id} value={type.id}>
            {type.name}
          </option>
        ))}
      </select>
    </div>
    <div className="filter-control">
      <select
        value={selectedStatus}
        onChange={(event) => onStatusChange(event.target.value)}
        className="form-select form-select-sm"
        disabled={statusLoading}
      >
        <option value="">{statusLoading ? "Chargement..." : "Tous les statuts"}</option>
        {statusOptions.map((status) => (
          <option key={status.value} value={status.value}>
            {status.label}
          </option>
        ))}
      </select>
    </div>
    <div className="filter-control">
      <select
        value={selectedMode}
        onChange={(event) => onModeChange(event.target.value)}
        className="form-select form-select-sm"
        disabled={modeLoading}
      >
        <option value="">{modeLoading ? "Chargement..." : "Tous les modes"}</option>
        {modeOptions.map((mode) => (
          <option key={mode.value} value={mode.value}>
            {mode.label}
          </option>
        ))}
      </select>
    </div>
    <div className="filter-control">
      <select
        value={orderingValue}
        onChange={(event) => onOrderingChange(event.target.value)}
        className="form-select form-select-sm"
      >
        {orderingOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
    <div className="filters-bar-actions">
      <Link to={addRoute} className="btn btn-success btn-sm">
        <i className="ti ti-plus me-1" />
        Ajouter
      </Link>
    </div>
  </div>
);

type TrainingTableProps = {
  trainings: Training[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  rangeLabel: string;
  totalCount: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  canPrev: boolean;
  canNext: boolean;
  editRoute: (training: Training) => string;
  addRoute: string;
  statusLabelLookup: Record<string, string>;
  modeLabelLookup: Record<string, string>;
  renderSkeleton: () => ReactNode;
};

const TrainingTable = ({
  trainings,
  loading,
  error,
  onRetry,
  rangeLabel,
  totalCount,
  onPrevPage,
  onNextPage,
  canPrev,
  canNext,
  editRoute,
  addRoute,
  statusLabelLookup,
  modeLabelLookup,
  renderSkeleton,
}: TrainingTableProps) => {
  const formatPeriod = (start?: string, end?: string) => {
    if (start && end) {
      const from = dayjs(start).format("DD/MM/YYYY");
      const to = dayjs(end).format("DD/MM/YYYY");
      return `${from} — ${to}`;
    }
    return "—";
  };

  if (loading) {
    return (
      <div className="catalogue-card">
        <div className="catalogue-card-body">
          {renderSkeleton()}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="catalogue-card">
        <div className="catalogue-error-state">
          <p className="mb-2">{error}</p>
          <button className="btn btn-sm btn-outline-secondary" onClick={onRetry}>
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  if (trainings.length === 0) {
    return (
      <div className="catalogue-card">
        <div className="catalogue-empty-state">
          <p className="mb-3">Aucune formation trouvée.</p>
          <Link to={addRoute} className="btn btn-sm btn-success">
            Ajouter une formation
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="catalogue-card">
      <div className="catalogue-card-body">
        <div className="catalogue-row-card catalogue-row-header">
          <span>Nom</span>
          <span>Type</span>
          <span>Mode</span>
          <span>Période</span>
          <span>Statut</span>
          <span className="text-end">Actions</span>
        </div>
        {trainings.map((training) => (
          <div key={training.id} className="catalogue-row-card">
            <div>
              <strong className="catalogue-row-title">{training.title || "—"}</strong>
              <div className="catalogue-row-label">
                Module : {training.module_details?.title || "Module inconnu"}
              </div>
            </div>
            <div className="catalogue-row-label-truncated">
              {training.training_type_details?.name || "—"}
            </div>
            <div className="catalogue-row-label-truncated">
              {modeLabelLookup[training.mode || ""] || training.mode || "—"}
            </div>
            <div className="catalogue-row-label-truncated">{formatPeriod(training.start_date, training.end_date)}</div>
            <div>
              <StatusBadge
                value={training.status}
                label={statusLabelLookup[training.status] || training.status}
              />
            </div>
            <div className="catalogue-row-actions">
              <Link to={editRoute(training)} className="catalogue-action-btn" title="Modifier">
                <i className="ti ti-dots-vertical" />
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="catalogue-card-footer">
        <span>
          {rangeLabel} sur {totalCount} résultats
        </span>
        <div className="catalogue-pagination">
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={onPrevPage}
            disabled={!canPrev}
          >
            Précédent
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={onNextPage}
            disabled={!canNext}
          >
            Suivant
          </button>
        </div>
      </div>
    </div>
  );
};

type StatusBadgeProps = {
  value?: string;
  label?: string;
};

const STATUS_VISUALS: Record<string, { background: string; color: string }> = {
  planned: { background: "#DBEAFE", color: "#1D4ED8" },
  ongoing: { background: "#DCFCE7", color: "#166534" },
  done: { background: "#DCFCE7", color: "#166534" },
  cancelled: { background: "#FEE2E2", color: "#991B1B" },
};

const StatusBadge = ({ value, label }: StatusBadgeProps) => {
  const normalized = value?.toLowerCase() || "";
  const visual = STATUS_VISUALS[normalized] || { background: "#F3F4F6", color: "#374151" };
  return (
    <span className="status-badge-pill" style={{ backgroundColor: visual.background, color: visual.color }}>
      {label || value || "—"}
    </span>
  );
};

export default FormationsOverview;
