import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import dayjs, { Dayjs } from "dayjs";
import { all_routes } from "../../../../routes/all_routes";
import PredefinedDatePicker from "../../../../../core/common/datePicker";
import Footer from "../../../../../core/common/footer/footer";
import {
  createCallLog,
  deleteCallLog,
  getCallStats,
  listCallLogs,
  updateCallLog,
} from "../../../../services/api/calls";
import type {
  CallDirection,
  CallLogRecord,
  CallStats,
  CallStatus,
} from "../../../../services/api/calls";
import type { ContactListItem } from "../../../../services/api/contacts";
import { listContacts } from "../../../../services/api/contacts";

interface PaginatedResult<T> {
  results: T[];
  count: number;
  next: string | null;
  previous: string | null;
}

const DEFAULT_RANGE: [Dayjs, Dayjs] = [
  dayjs().subtract(29, "day"),
  dayjs(),
];

const directionOptions: { label: string; value: "" | CallDirection }[] = [
  { label: "Toutes", value: "" },
  { label: "Entrants", value: "incoming" },
  { label: "Sortants", value: "outgoing" },
];

const statusOptions: { label: string; value: "" | CallStatus }[] = [
  { label: "Tous", value: "" },
  { label: "Terminés", value: "completed" },
  { label: "Manqués", value: "missed" },
  { label: "Messagerie", value: "voicemail" },
  { label: "Rejetés", value: "rejected" },
];

const orderingOptions = [
  { label: "Les plus récents", value: "-started_at" },
  { label: "Les plus anciens", value: "started_at" },
  { label: "Durée la plus longue", value: "-duration_seconds" },
];

const statsDefinitions: { label: string; key: keyof CallStats }[] = [
  { label: "Total", key: "total" },
  { label: "Appels entrants", key: "incoming" },
  { label: "Appels sortants", key: "outgoing" },
  { label: "Manqués", key: "missed" },
  { label: "Terminés", key: "completed" },
  { label: "Durée moyenne", key: "averageDurationSeconds" },
];

const getModalInstance = (modalId: string) => {
  const element = document.getElementById(modalId);
  if (!element) {
    return null;
  }
  const bootstrap = (window as any).bootstrap;
  if (!bootstrap) {
    return null;
  }
  return bootstrap.Modal.getOrCreateInstance(element);
};

const showModal = (modalId: string) => {
  getModalInstance(modalId)?.show();
};

const hideModal = (modalId: string) => {
  const element = document.getElementById(modalId);
  if (!element) {
    return;
  }
  const bootstrap = (window as any).bootstrap;
  const instance = bootstrap?.Modal.getInstance(element);
  instance?.hide();
};

const formatDuration = (record: CallLogRecord) => {
  if (record.duration) {
    return record.duration;
  }
  if (record.duration_seconds != null) {
    const minutes = Math.floor(record.duration_seconds / 60);
    const seconds = record.duration_seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  }
  return "00:00";
};

const formatSecondsToDuration = (seconds?: number | null) => {
  if (seconds == null) {
    return "00:00";
  }
  const minutes = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
};

const formatDateTime = (value?: string | null) => {
  if (!value) {
    return "—";
  }
  try {
    return dayjs(value).format("DD MMM YYYY, HH:mm");
  } catch (error) {
    return "—";
  }
};

const statusLabelMap: Record<CallStatus, string> = {
  completed: "Terminé",
  missed: "Manqué",
  voicemail: "Messagerie",
  rejected: "Rejeté",
};

const statusBadgeMap: Record<CallStatus, string> = {
  completed: "bg-success text-white",
  missed: "bg-warning text-dark",
  voicemail: "bg-info text-white",
  rejected: "bg-danger text-white",
};

const CallHistory = () => {
  const [dateRange, setDateRange] = useState<[Dayjs, Dayjs]>(DEFAULT_RANGE);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const searchDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [directionFilter, setDirectionFilter] = useState<"" | CallDirection>("");
  const [statusFilter, setStatusFilter] = useState<"" | CallStatus>("");
  const [ordering, setOrdering] = useState<string>("-started_at");
  const [page, setPage] = useState(1);

  const [logsData, setLogsData] = useState<PaginatedResult<CallLogRecord>>({
    results: [],
    count: 0,
    next: null,
    previous: null,
  });
  const [logsLoading, setLogsLoading] = useState(false);
  const [logsError, setLogsError] = useState<string | null>(null);

  const [stats, setStats] = useState<CallStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState<string | null>(null);

  const [contactOptions, setContactOptions] = useState<ContactListItem[]>([]);
  const [contactsLoading, setContactsLoading] = useState(false);
  const [contactsError, setContactsError] = useState<string | null>(null);

  const [selectedCall, setSelectedCall] = useState<CallLogRecord | null>(null);
  const [detailStatus, setDetailStatus] = useState<CallStatus>("completed");
  const [detailNotes, setDetailNotes] = useState("");
  const [detailError, setDetailError] = useState<string | null>(null);
  const [detailSaving, setDetailSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [createValues, setCreateValues] = useState({
    contactId: "",
    phoneNumber: "",
    direction: "incoming" as CallDirection,
    status: "completed" as CallStatus,
    startedAtInput: dayjs().format("YYYY-MM-DDTHH:mm"),
    startedAtIso: dayjs().toISOString(),
    durationMinutes: "",
    notes: "",
  });

  const rangeIso = useMemo(
    () => ({
      from: dateRange[0].startOf("day").toISOString(),
      to: dateRange[1].endOf("day").toISOString(),
    }),
    [dateRange]
  );

  useEffect(() => {
    if (searchDebounce.current) {
      window.clearTimeout(searchDebounce.current);
    }
    searchDebounce.current = window.setTimeout(() => {
      setSearchQuery(searchInput);
    }, 400);
    return () => {
      if (searchDebounce.current) {
        window.clearTimeout(searchDebounce.current);
      }
    };
  }, [searchInput]);

  useEffect(() => {
    setPage(1);
    setLogsData({
      results: [],
      count: 0,
      next: null,
      previous: null,
    });
  }, [rangeIso.from, rangeIso.to, searchQuery, directionFilter, statusFilter, ordering]);

  const fetchCallLogs = useCallback(
    async (pageToLoad: number) => {
      setLogsLoading(true);
      setLogsError(null);
      try {
        const payload = await listCallLogs({
          from: rangeIso.from,
          to: rangeIso.to,
          search: searchQuery || undefined,
          direction: directionFilter || undefined,
          status: statusFilter || undefined,
          ordering,
          page: pageToLoad,
        });
        setLogsData((prev) => {
          const newResults =
            pageToLoad === 1 ? payload.results : [...prev.results, ...payload.results];
          return { ...payload, results: newResults };
        });
      } catch (error) {
        console.error(error);
        setLogsError("Impossible de charger les logs d'appels.");
      } finally {
        setLogsLoading(false);
      }
    },
    [rangeIso.from, rangeIso.to, searchQuery, directionFilter, statusFilter, ordering]
  );

  useEffect(() => {
    fetchCallLogs(page);
  }, [fetchCallLogs, page]);

  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError(null);
    try {
      const payload = await getCallStats({
        from: rangeIso.from,
        to: rangeIso.to,
      });
      setStats(payload);
    } catch (error) {
      console.error(error);
      setStatsError("Impossible de charger les statistiques.");
    } finally {
      setStatsLoading(false);
    }
  }, [rangeIso.from, rangeIso.to]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const fetchContacts = useCallback(async () => {
    setContactsLoading(true);
    setContactsError(null);
    try {
      const payload = await listContacts({ ordering: "name" });
      setContactOptions(payload.results);
    } catch (error) {
      console.error(error);
      setContactsError("Impossible de charger les contacts.");
    } finally {
      setContactsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const handleRangeChange = (value: [Dayjs, Dayjs]) => {
    setDateRange(value);
  };

  const handleRetryLogs = () => {
    fetchCallLogs(1);
  };

  const handleRetryStats = () => {
    fetchStats();
  };

  const handleShowDetails = (record: CallLogRecord) => {
    setSelectedCall(record);
    setDetailStatus(record.status);
    setDetailNotes(record.notes || "");
    setDetailError(null);
    hideModal("call_detail");
    showModal("call_detail");
  };

  const handleDetailSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedCall) {
      return;
    }
    setDetailSaving(true);
    setDetailError(null);
    try {
      await updateCallLog(selectedCall.id, {
        status: detailStatus,
        notes: detailNotes,
      });
      hideModal("call_detail");
      const shouldRefresh = page === 1;
      setPage(1);
      if (shouldRefresh) {
        fetchCallLogs(1);
      }
      fetchStats();
    } catch (error) {
      console.error(error);
      setDetailError("Impossible de mettre à jour ce log.");
    } finally {
      setDetailSaving(false);
    }
  };

  const handleDeleteInitiate = (record: CallLogRecord) => {
    setSelectedCall(record);
    setDeleteError(null);
    hideModal("call_detail");
    showModal("call_delete");
  };

  const handleDelete = async () => {
    if (!selectedCall) {
      return;
    }
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteCallLog(selectedCall.id);
      hideModal("call_delete");
      hideModal("call_detail");
      setPage(1);
      if (page === 1) {
        fetchCallLogs(1);
      }
      fetchStats();
    } catch (error) {
      console.error(error);
      setDeleteError("Impossible de supprimer ce log.");
    } finally {
      setDeleting(false);
    }
  };

  const handleCreateSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCreating(true);
    setCreateError(null);
    try {
      const durationSeconds =
        createValues.durationMinutes === ""
          ? undefined
          : Number(createValues.durationMinutes) * 60;
      await createCallLog({
        contact_id: createValues.contactId ? Number(createValues.contactId) : null,
        phone_number: createValues.phoneNumber || undefined,
        direction: createValues.direction,
        status: createValues.status,
        started_at: createValues.startedAtIso,
        duration_seconds: durationSeconds,
        notes: createValues.notes,
      });
      hideModal("call_create");
      setCreateValues((prev) => ({
        ...prev,
        phoneNumber: "",
        durationMinutes: "",
        notes: "",
      }));
      const shouldRefresh = page === 1;
      setPage(1);
      if (shouldRefresh) {
        fetchCallLogs(1);
      }
      fetchStats();
    } catch (error) {
      console.error(error);
      setCreateError("Impossible de créer le log.");
    } finally {
      setCreating(false);
    }
  };

  const handleCreateFieldChange = (
    field: keyof typeof createValues,
    value: string
  ) => {
    setCreateValues((prev) => {
      const next: typeof createValues = {
        ...prev,
        [field]: value,
      };
      if (field === "startedAtInput") {
        next.startedAtIso = value ? new Date(value).toISOString() : prev.startedAtIso;
      }
      return next;
    });
  };

  const logs = logsData.results;
  const hasMore = Boolean(logsData.next);

  const renderAvatar = (record: CallLogRecord) => {
    const initials =
      record.contact?.name?.charAt(0) ?? record.phone_number?.charAt(0) ?? "C";
    if (record.contact?.avatar_url) {
      return (
        <img
          src={record.contact.avatar_url}
          alt={record.contact.name || "contact"}
          className="img-fluid rounded-circle"
          style={{ width: 32, height: 32, objectFit: "cover" }}
        />
      );
    }
    return (
      <div className="avatar avatar-sm bg-secondary text-white d-flex align-items-center justify-content-center rounded-circle">
        {initials}
      </div>
    );
  };

  const getStatusBadge = (status: CallStatus) => (
    <span className={`badge ${statusBadgeMap[status]}`}>
      {statusLabelMap[status]}
    </span>
  );

  return (
    <>
      <div className="page-wrapper">
        <div className="content content-two">
          <div className="d-flex align-items-sm-center flex-sm-row flex-column gap-2 pb-3">
            <div className="flex-grow-1">
              <h5 className="fw-bold mb-0">Historique des appels</h5>
            </div>
          </div>
          <div className="row mb-3">
            <div className="col-sm-12">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                  <li className="breadcrumb-item d-flex align-items-center">
                    <Link to={all_routes.dashboard}>
                      <i className="ti ti-home me-1" />
                      Accueil
                    </Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Applications / Appels
                  </li>
                </ol>
              </nav>
            </div>
          </div>

          <div className="row g-3 mb-3">
            {statsDefinitions.map((card) => (
              <div className="col-sm-6 col-lg-2" key={card.key}>
                <div className="card h-100">
                  <div className="card-body">
                    <h6 className="fs-12 text-muted text-uppercase">{card.label}</h6>
                    {statsLoading ? (
                      <div className="spinner-border spinner-border-sm text-primary" role="status">
                        <span className="visually-hidden">Chargement...</span>
                      </div>
                    ) : stats ? (
                      <p className="fs-4 fw-bold mb-0 text-dark">
                        {card.key === "averageDurationSeconds"
                          ? formatSecondsToDuration(stats.averageDurationSeconds)
                          : stats[card.key] ?? 0}
                      </p>
                    ) : (
                      <p className="fs-4 fw-bold mb-0 text-dark">—</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {statsError && (
            <div className="alert alert-warning d-flex align-items-center justify-content-between">
              <span>{statsError}</span>
              <button className="btn btn-sm btn-link" onClick={handleRetryStats}>
                Réessayer
              </button>
            </div>
          )}

          <div className="card mb-3">
            <div className="card-body">
              <div className="row gy-2 gx-3 mb-3">
                <div className="col-lg-4">
                  <div className="d-flex align-items-center gap-2">
                    <i className="ti ti-calendar fs-5" />
                    <PredefinedDatePicker value={dateRange} onChange={handleRangeChange} />
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="input-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Rechercher"
                      value={searchInput}
                      onChange={(event) => setSearchInput(event.target.value)}
                    />
                    <span className="input-group-text">
                      <i className="ti ti-search" />
                    </span>
                  </div>
                </div>
                <div className="col-lg-2">
                  <select
                    className="form-select"
                    value={directionFilter}
                    onChange={(event) => setDirectionFilter(event.target.value as "" | CallDirection)}
                  >
                    {directionOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-lg-2">
                  <select
                    className="form-select"
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value as "" | CallStatus)}
                  >
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-lg-2 d-flex align-items-center gap-2">
                  <div className="dropdown me-auto">
                    <button
                      className="btn btn-outline-light border"
                      type="button"
                      data-bs-toggle="dropdown"
                    >
                      Trier : {orderingOptions.find((config) => config.value === ordering)?.label || orderingOptions[0].label}
                    </button>
                    <ul className="dropdown-menu">
                      {orderingOptions.map((config) => (
                        <li key={config.value}>
                          <button
                            type="button"
                            className="dropdown-item"
                            onClick={() => setOrdering(config.value)}
                          >
                            {config.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => showModal("call_create")}
                  >
                    <i className="ti ti-plus me-1" />
                    Nouveau log
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body position-relative">
              {logsLoading && (
                <div
                  className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                  style={{ background: "rgba(255,255,255,0.7)", zIndex: 10 }}
                >
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Chargement...</span>
                  </div>
                </div>
              )}
              {logsError && (
                <div className="alert alert-danger d-flex align-items-center justify-content-between">
                  <span>{logsError}</span>
                  <button className="btn btn-sm btn-light" onClick={handleRetryLogs}>
                    Réessayer
                  </button>
                </div>
              )}
              <div className="table-responsive">
                <table className="table table-nowrap border mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Contact</th>
                      <th>Téléphone</th>
                      <th>Direction</th>
                      <th>Durée</th>
                      <th>Date</th>
                      <th>Statut</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {!logsLoading && logs.length === 0 && (
                      <tr>
                        <td colSpan={7}>
                          <div className="text-center text-muted py-4">
                            Aucun log d'appel sur cette période.
                          </div>
                        </td>
                      </tr>
                    )}
                    {logs.map((record) => (
                      <tr key={record.id}>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="me-2">{renderAvatar(record)}</div>
                            <div>
                              <p className="text-dark fw-medium mb-0">
                                {record.contact?.name || record.phone_number || "—"}
                              </p>
                              <span className="fs-12 text-muted">
                                {record.contact?.email || record.contact?.phone || record.phone_number || "—"}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td>{record.phone_number || "—"}</td>
                        <td>
                          <div className="d-inline-flex align-items-center">
                            <i
                              className={`ti ${record.direction === "incoming"
                                ? "ti-phone-incoming text-success"
                                : "ti-phone-outgoing text-primary"
                                } me-2`}
                            />
                            <span>
                              {record.direction === "incoming" ? "Entrant" : "Sortant"}
                            </span>
                          </div>
                        </td>
                        <td>{formatDuration(record)}</td>
                        <td>{formatDateTime(record.started_at)}</td>
                        <td>{getStatusBadge(record.status)}</td>
                        <td>
                          <div className="d-inline-flex align-items-center gap-2">
                            <button
                              type="button"
                              className="btn btn-icon btn-sm btn-outline-secondary"
                              onClick={() => handleShowDetails(record)}
                            >
                              <i className="ti ti-eye" />
                            </button>
                            <button
                              type="button"
                              className="btn btn-icon btn-sm btn-outline-danger"
                              onClick={() => handleDeleteInitiate(record)}
                            >
                              <i className="ti ti-trash" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {hasMore && (
                <div className="d-flex justify-content-center mt-3">
                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    onClick={() => setPage((prev) => prev + 1)}
                    disabled={logsLoading}
                  >
                    Charger plus
                  </button>
                </div>
              )}
            </div>
          </div>
          <Footer />
        </div>
      </div>

      <div className="modal fade" id="call_detail">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h6 className="mb-0">Détails du log</h6>
              <button
                type="button"
                className="btn-close custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="ti ti-x" />
              </button>
            </div>
            <form onSubmit={handleDetailSave}>
              <div className="modal-body">
                {selectedCall && (
                  <div className="mb-3">
                    <p className="mb-1 fw-semibold">
                      {selectedCall.contact?.name || selectedCall.phone_number || "—"}
                    </p>
                    <p className="fs-12 text-muted">
                      {formatDateTime(selectedCall.started_at)} • {selectedCall.direction === "incoming" ? "Entrant" : "Sortant"}
                    </p>
                  </div>
                )}
                <div className="mb-3">
                  <label className="form-label">Statut</label>
                  <select
                    className="form-select"
                    value={detailStatus}
                    onChange={(event) => setDetailStatus(event.target.value as CallStatus)}
                  >
                    {statusOptions
                      .filter((option) => option.value !== "")
                      .map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Notes</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    value={detailNotes}
                    onChange={(event) => setDetailNotes(event.target.value)}
                    placeholder="Ajouter un commentaire"
                  />
                </div>
                {detailError && <div className="text-danger mb-2">{detailError}</div>}
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary" disabled={detailSaving}>
                  {detailSaving ? "Enregistrement..." : "Mettre à jour"}
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleDeleteInitiate(selectedCall!)}
                >
                  Supprimer
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="modal fade" id="call_delete">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h6 className="mb-0">Confirmer la suppression</h6>
              <button
                type="button"
                className="btn-close custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="ti ti-x" />
              </button>
            </div>
            <div className="modal-body">
              <p>Êtes-vous sûr de vouloir supprimer ce log d'appel ?</p>
              {deleteError && <div className="text-danger">{deleteError}</div>}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-light" data-bs-dismiss="modal">
                Annuler
              </button>
              <button type="button" className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
                {deleting ? "Suppression..." : "Supprimer"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="call_create">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h6 className="mb-0">Créer un log d'appel</h6>
              <button
                type="button"
                className="btn-close custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="ti ti-x" />
              </button>
            </div>
            <form onSubmit={handleCreateSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Contact</label>
                  <select
                    className="form-select"
                    value={createValues.contactId}
                    onChange={(event) =>
                      handleCreateFieldChange("contactId", event.target.value)
                    }
                    disabled={contactsLoading}
                  >
                    <option value="">Aucun contact</option>
                    {contactOptions.map((contact) => (
                      <option key={contact.id} value={contact.id}>
                        {contact.name}
                      </option>
                    ))}
                  </select>
                  {contactsError && <div className="text-danger">{contactsError}</div>}
                </div>
                <div className="mb-3">
                  <label className="form-label">Téléphone</label>
                  <input
                    type="tel"
                    className="form-control"
                    value={createValues.phoneNumber}
                    onChange={(event) =>
                      handleCreateFieldChange("phoneNumber", event.target.value)
                    }
                    placeholder="+33 1 23 45 67 89"
                  />
                </div>
                <div className="row g-3">
                  <div className="col-6">
                    <label className="form-label">Direction</label>
                    <select
                      className="form-select"
                      value={createValues.direction}
                      onChange={(event) =>
                        setCreateValues((prev) => ({
                          ...prev,
                          direction: event.target.value as CallDirection,
                        }))
                      }
                    >
                      {directionOptions
                        .filter((option) => option.value !== "")
                        .map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                    </select>
                  </div>
                  <div className="col-6">
                    <label className="form-label">Statut</label>
                    <select
                      className="form-select"
                      value={createValues.status}
                      onChange={(event) =>
                        setCreateValues((prev) => ({
                          ...prev,
                          status: event.target.value as CallStatus,
                        }))
                      }
                    >
                      {statusOptions
                        .filter((option) => option.value !== "")
                        .map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label">Date &amp; heure</label>
                  <input
                    type="datetime-local"
                    className="form-control"
                    value={createValues.startedAtInput}
                    onChange={(event) =>
                      handleCreateFieldChange("startedAtInput", event.target.value)
                    }
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Durée (minutes)</label>
                  <input
                    type="number"
                    min={0}
                    className="form-control"
                    value={createValues.durationMinutes}
                    onChange={(event) =>
                      handleCreateFieldChange("durationMinutes", event.target.value)
                    }
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Notes</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    value={createValues.notes}
                    onChange={(event) =>
                      handleCreateFieldChange("notes", event.target.value)
                    }
                  />
                </div>
                {createError && <div className="text-danger">{createError}</div>}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-light"
                  data-bs-dismiss="modal"
                >
                  Annuler
                </button>
                <button type="submit" className="btn btn-primary" disabled={creating}>
                  {creating ? "Création..." : "Créer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CallHistory;
