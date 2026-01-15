import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import dayjs from "dayjs";
import Footer from "../../../../../../core/common/footer/footer";
import ImageWithBasePath from "../../../../../../core/imageWithBasePath";
import { all_routes } from "../../../../../routes/all_routes";
import { getEmployee } from "../../../../../../core/services/employees.service";
import {
    generateLeaveAttestation,
    listLeaveRequests,
} from "../../../../../../core/services/leaves.service";
import { trainingService } from "../../../../../../core/services/trainings.service";

const DOCUMENT_HOST = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

const buildAbsoluteDocumentUrl = (rawUrl: string) => {
    const trimmed = (rawUrl ?? "").trim();
    if (!trimmed) {
        return "";
    }
    if (/^https?:\/\//i.test(trimmed)) {
        return trimmed;
    }
    const fallbackBase =
        DOCUMENT_HOST || (typeof window !== "undefined" ? window.location.origin : "");
    if (!fallbackBase) {
        return trimmed;
    }
    return `${fallbackBase.replace(/\/$/, "")}/${trimmed.replace(/^\//, "")}`;
};

const resolveDocumentUrl = (doc?: any) =>
    buildAbsoluteDocumentUrl(doc?.file_url || doc?.file || "");

const resolvePayrollDocumentUrl = (url?: string) => buildAbsoluteDocumentUrl(url ?? "");

const buildDocumentDownloadUrl = (documentId?: number | string) => {
    if (documentId === undefined || documentId === null) {
        return "";
    }
    return buildAbsoluteDocumentUrl(`/api/v1/employees/documents/${documentId}/download/`);
};

type TabKey =
    | "employment"
    | "detail"
    | "document"
    | "payroll"
    | "timeoff"
    | "reviews"
    | "settings";

const trainingStatusLabels: Record<string, string> = {
    Scheduled: "Planifié",
    Completed: "Terminé",
    Pending: "En attente",
    Cancelled: "Annulé",
};

const attendanceStatusLabels: Record<string, string> = {
    Registered: "Inscrit",
    Present: "Présent",
    Absent: "Absent",
    Excused: "Excusé",
};

const EmployeeDetailsClean = () => {
    const [employee, setEmployee] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<TabKey>("employment");
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const employeeId = searchParams.get("id");
    const [leaveRequests, setLeaveRequests] = useState<any[]>([]);
    const [timeoffLoading, setTimeoffLoading] = useState(false);
    const [timeoffError, setTimeoffError] = useState<string | null>(null);
    const [employeeTrainings, setEmployeeTrainings] = useState<any[]>([]);
    const [trainingsLoading, setTrainingsLoading] = useState(false);
    const [trainingsError, setTrainingsError] = useState<string | null>(null);
    const employeeRecordId = employee?.id;
    const [generatingAttestation, setGeneratingAttestation] = useState<number | null>(
        null
    );
    const [generatingTrainingCertificate, setGeneratingTrainingCertificate] =
        useState<
            | { trainingId: number; action: "preview" | "download" }
            | null
        >(null);
    const handlePreviewDocument = (doc: any) => {
        const documentUrl = resolveDocumentUrl(doc);
        if (!documentUrl) {
            return;
        }
        if (typeof window !== "undefined") {
            window.open(documentUrl, "_blank", "noopener,noreferrer");
        }
    };

    const handleDownloadDocument = (doc: any) => {
        if (!doc?.id) {
            return;
        }
        const downloadUrl = buildDocumentDownloadUrl(doc.id);
        if (!downloadUrl) {
            return;
        }
        if (typeof window !== "undefined") {
            window.open(downloadUrl, "_blank", "noopener,noreferrer");
        }
    };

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

    useEffect(() => {
        if (activeTab !== "timeoff" || !employeeRecordId) {
            return;
        }
        let isMounted = true;
        setTimeoffLoading(true);
        setTimeoffError(null);
        setLeaveRequests([]);
        listLeaveRequests({ employee: employeeRecordId })
            .then((data) => {
                if (isMounted) {
                    setLeaveRequests(data);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    setTimeoffError(
                        err instanceof Error
                            ? err.message
                            : "Impossible de charger les congés."
                    );
                }
            })
            .finally(() => {
                if (isMounted) {
                    setTimeoffLoading(false);
                }
            });
        return () => {
            isMounted = false;
        };
    }, [activeTab, employeeRecordId]);

    const handleGenerateAttestation = async (leaveId: number) => {
        if (!employeeRecordId) {
            return;
        }
        setGeneratingAttestation(leaveId);
        setTimeoffError(null);
        setTimeoffLoading(true);
        try {
            await generateLeaveAttestation(leaveId);
            const refreshed = await listLeaveRequests({ employee: employeeRecordId });
            setLeaveRequests(refreshed);
        } catch (err) {
            setTimeoffError(
                err instanceof Error
                    ? err.message
                    : "Impossible de générer l'attestation."
            );
        } finally {
            setTimeoffLoading(false);
            setGeneratingAttestation(null);
        }
    };

    const previewAttestation = (url?: string) => {
        if (!url || typeof window === "undefined") {
            return;
        }
        window.open(url, "_blank", "noopener,noreferrer");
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

    const resolveTrainingEmployeeId = () => {
        if (!employeeRecordId) {
            throw new Error("Identifiant employé introuvable.");
        }
        const numericId = Number(employeeRecordId);
        if (Number.isNaN(numericId)) {
            throw new Error("Identifiant employé invalide.");
        }
        return numericId;
    };

    const getCertificateForEmployee = (training: any, employeeId: number) =>
        (training.training_certificates ?? []).find(
            (cert: any) => cert.employee === employeeId
        );

    const ensureTrainingCertificate = async (training: any, employeeId: number) => {
        const existingCertificate = getCertificateForEmployee(training, employeeId);
        if (existingCertificate?.file_url) {
            return existingCertificate;
        }
        const generatedCertificate = await trainingService.generateTrainingCertificate(
            training.id,
            employeeId
        );
        setEmployeeTrainings((prev) =>
            prev.map((item) => {
                if (item.id !== training.id) {
                    return item;
                }
                const filteredCertificates = (item.training_certificates ?? []).filter(
                    (cert: any) => cert.employee !== employeeId
                );
                return {
                    ...item,
                    training_certificates: [...filteredCertificates, generatedCertificate],
                };
            })
        );
        return generatedCertificate;
    };

    const handlePreviewTrainingCertificate = async (training: any) => {
        if (training.status !== "Completed") {
            return;
        }
        let normalizedEmployeeId: number;
        try {
            normalizedEmployeeId = resolveTrainingEmployeeId();
        } catch (err) {
            setTrainingsError(
                err instanceof Error ? err.message : "Identifiant employé invalide."
            );
            return;
        }
        const existing = getCertificateForEmployee(training, normalizedEmployeeId);
        if (existing?.file_url) {
            previewAttestation(existing.file_url);
            return;
        }
        setTrainingsError(null);
        setGeneratingTrainingCertificate({ trainingId: training.id, action: "preview" });
        try {
            const certificate = await ensureTrainingCertificate(
                training,
                normalizedEmployeeId
            );
            if (certificate?.file_url) {
                previewAttestation(certificate.file_url);
            }
        } catch (err) {
            setTrainingsError(
                err instanceof Error
                    ? err.message
                    : "Impossible de générer l'attestation de formation."
            );
        } finally {
            setGeneratingTrainingCertificate(null);
        }
    };

    const handleDownloadTrainingCertificate = async (training: any) => {
        if (training.status !== "Completed") {
            return;
        }
        let normalizedEmployeeId: number;
        try {
            normalizedEmployeeId = resolveTrainingEmployeeId();
        } catch (err) {
            setTrainingsError(
                err instanceof Error ? err.message : "Identifiant employé invalide."
            );
            return;
        }
        const existing = getCertificateForEmployee(training, normalizedEmployeeId);
        if (existing?.file_url) {
            downloadAttestation(existing.file_url);
            return;
        }
        setTrainingsError(null);
        setGeneratingTrainingCertificate({ trainingId: training.id, action: "download" });
        try {
            const certificate = await ensureTrainingCertificate(
                training,
                normalizedEmployeeId
            );
            if (certificate?.file_url) {
                downloadAttestation(certificate.file_url);
            }
        } catch (err) {
            setTrainingsError(
                err instanceof Error
                    ? err.message
                    : "Impossible de générer l'attestation de formation."
            );
        } finally {
            setGeneratingTrainingCertificate(null);
        }
    };

    useEffect(() => {
        if (!employeeRecordId) {
            setEmployeeTrainings([]);
            return;
        }
        let isMounted = true;
        setTrainingsLoading(true);
        setTrainingsError(null);
        const normalizedEmployeeId = Number(employeeRecordId);
        trainingService
            .getTrainings()
            .then((payload) => {
                if (!isMounted) {
                    return;
                }
                const trainingsArray = Array.isArray(payload)
                    ? payload
                    : payload?.results ?? [];
                const filteredTrainings = trainingsArray.filter((training: any) => {
                    const employeeCandidates = [
                        ...(training.employees_details ?? []),
                        ...(training.participants_details ?? [])
                            .map((participant: any) => participant.employee_details)
                            .filter(Boolean),
                    ];
                    return employeeCandidates.some(
                        (candidate: any) => candidate?.id === normalizedEmployeeId
                    );
                });
                setEmployeeTrainings(filteredTrainings);
            })
            .catch((err) => {
                if (isMounted) {
                    setTrainingsError(
                        err instanceof Error
                            ? err.message
                            : "Impossible de charger les formations."
                    );
                }
            })
            .finally(() => {
                if (isMounted) {
                    setTrainingsLoading(false);
                }
            });
        return () => {
            isMounted = false;
        };
    }, [employeeRecordId]);

    const workingDays = useMemo(() => {
        if (!employee?.working_days) return [];
        return employee.working_days
            .split(",")
            .map((d: string) => d.trim())
            .filter(Boolean);
    }, [employee]);

    const reportees = employee?.reportees ?? [];
    const documents = employee?.documents ?? [];
    const payrolls = employee?.payroll_info ?? [];
    const reviews = employee?.reviews ?? [];

    const formatDateRange = (start?: string | null, end?: string | null) => {
        if (!start && !end) {
            return "—";
        }
        if (start && end) {
            return `${dayjs(start).format("DD MMM YYYY")} → ${dayjs(end).format("DD MMM YYYY")}`;
        }
        return dayjs(start || end).format("DD MMM YYYY");
    };

    const renderTabButton = (key: TabKey, label: string) => (
        <button
            type="button"
            className={`btn btn-sm btn-light border fs-14 me-2 ${activeTab === key ? "active" : ""
                }`}
            onClick={() => setActiveTab(key)}
        >
            {label}
        </button>
    );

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
            <div className="page-wrapper">
                <div className="content">
                    <div className="row">
                        <div className="col-lg-10 mx-auto">
                            <div>
                                <h6 className="mb-3 fs-14">
                                    <Link to={all_routes.employees}>
                                        <i className="ti ti-arrow-left me-1" />
                                        Employés
                                    </Link>
                                </h6>
                            </div>

                            <div
                                className="d-flex align-items-center flex-wrap row-gap-2 mb-3 pb-1 nav-tab-dark"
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
                                <div>
                                    <div className="card shadow card-sm mb-3">
                                        <div className="card-body">
                                            <div className="row align-items-center gy-3">
                                                <div className="col-md-5">
                                                    <h6 className="fw-semibold fs-14 mb-0">Position</h6>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="d-flex align-items-center flex-wrap gap-2">
                                                        <span className="bg-light border py-1 px-2 rounded fs-13 fw-medium text-primary d-inline-flex">
                                                            {employee.job_title || "—"}
                                                        </span>
                                                        {employee.employment_type_details?.name && (
                                                            <span className="bg-light border py-1 px-2 rounded fs-13 fw-medium text-dark d-inline-flex">
                                                                {employee.employment_type_details.name}
                                                            </span>
                                                        )}
                                                        {!employee.employment_type_details?.name &&
                                                            employee.contract_type_details?.name && (
                                                                <span className="bg-light border py-1 px-2 rounded fs-13 fw-medium text-dark d-inline-flex">
                                                                    {employee.contract_type_details.name}
                                                                </span>
                                                            )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card shadow card-sm mb-3">
                                        <div className="card-body">
                                            <div className="row align-items-center gy-3">
                                                <div className="col-md-5">
                                                    <h6 className="fw-semibold fs-14 mb-0">Manager</h6>
                                                </div>
                                                <div className="col-md-6">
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
                                                            <p className="mb-0">{employee.manager_details.name}</p>
                                                        </div>
                                                    ) : (
                                                        <p className="mb-0 text-muted">Aucun manager défini</p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card shadow card-sm mb-3">
                                        <div className="card-body">
                                            <div className="row align-items-center gy-3">
                                                <div className="col-md-5">
                                                    <h6 className="fw-semibold fs-14 mb-0">Rapporte à</h6>
                                                </div>
                                                <div className="col-md-6">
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
                                                        <p className="mb-0 text-muted">Aucun collaborateur rattaché</p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card shadow card-sm mb-3">
                                        <div className="card-body">
                                            <div className="row align-items-center gy-3">
                                                <div className="col-md-5">
                                                    <h6 className="fw-semibold fs-14 mb-0">Bureau</h6>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="d-flex align-items-center">
                                                        <span className="avatar avatar-sm flex-shrink-0 me-2">
                                                            <ImageWithBasePath
                                                                src="assets/img/icons/company-icon-01.svg"
                                                                alt="office"
                                                            />
                                                        </span>
                                                        <p className="mb-0">{employee.office_details?.name || "—"}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card shadow card-sm mb-0">
                                        <div className="card-body">
                                            <div className="row align-items-center gy-3">
                                                <div className="col-md-5">
                                                    <h6 className="fw-semibold fs-14 mb-0">Jours travaillés</h6>
                                                </div>
                                                <div className="col-md-6">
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
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === "detail" && (
                                <div className="row">
                                    <div className="col-md-6 col-xl-6">
                                        <div className="card shadow card-sm mb-0">
                                            <div className="card-body">
                                                <div className="d-flex align-items-center mb-3">
                                                    <span className="avatar avatar-lg flex-shrink-0">
                                                        <ImageWithBasePath
                                                            src={employee.photo || "assets/img/profiles/avatar-35.jpg"}
                                                            alt="profil"
                                                        />
                                                    </span>
                                                    <div className="ms-2">
                                                        <p className="fs-12 fw-medium text-gray mb-1">
                                                            ID #{employee.matricule || "—"}
                                                        </p>
                                                        <h6 className="fw-semibold fs-16">{employee.full_name || "—"}</h6>
                                                        <p className="fs-12 fw-medium text-gray mb-0">
                                                            {employee.email || "—"}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div>
                                                        <p className="fs-12 fw-medium text-gray mb-1">Direction</p>
                                                        <h6 className="fw-semibold fs-14">{employee.direction || "—"}</h6>
                                                    </div>
                                                    <div>
                                                        <p className="fs-12 fw-medium text-gray mb-1">Service</p>
                                                        <h6 className="fw-semibold fs-14">{employee.service || "—"}</h6>
                                                    </div>
                                                    <div>
                                                        <p className="fs-12 fw-medium text-gray mb-1">Site</p>
                                                        <h6 className="fw-semibold fs-14">{employee.site || "—"}</h6>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6 col-xl-6">
                                        <div className="card shadow card-sm mb-0">
                                            <div className="card-body">
                                                <div className="row g-3 align-items-center">
                                                    <div className="col-sm-6">
                                                        <p className="fs-12 fw-medium text-gray mb-1">Date de naissance</p>
                                                        <h6 className="fw-semibold fs-14">
                                                            {employee.date_naissance
                                                                ? dayjs(employee.date_naissance).format("DD MMM YYYY")
                                                                : "—"}
                                                        </h6>
                                                    </div>
                                                    <div className="col-sm-6">
                                                        <p className="fs-12 fw-medium text-gray mb-1">Genre</p>
                                                        <h6 className="fw-semibold fs-14">{employee.sexe || "—"}</h6>
                                                    </div>
                                                    <div className="col-sm-6">
                                                        <p className="fs-12 fw-medium text-gray mb-1">Nationalité</p>
                                                        <h6 className="fw-semibold fs-14">{employee.nationality || "—"}</h6>
                                                    </div>
                                                    <div className="col-sm-6">
                                                        <p className="fs-12 fw-medium text-gray mb-1">Adresse</p>
                                                        <h6 className="fw-semibold fs-14">{employee.address || "—"}</h6>
                                                    </div>
                                                    <div className="col-sm-6">
                                                        <p className="fs-12 fw-medium text-gray mb-1">Téléphone</p>
                                                        <h6 className="fw-semibold fs-14">{employee.phone || "—"}</h6>
                                                    </div>
                                                    <div className="col-sm-6">
                                                        <p className="fs-12 fw-medium text-gray mb-1">Pays d'emploi</p>
                                                        <h6 className="fw-semibold fs-14">
                                                            {employee.country_of_employment || "—"}
                                                        </h6>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === "document" && (
                                <div className="card shadow card-sm mb-0">
                                    <div className="card-body">
                                        <div className="d-flex align-items-center justify-content-between mb-3">
                                            <div>
                                                <h6 className="fw-semibold fs-16 mb-1">Documents</h6>
                                                <p className="fs-12 fw-medium text-gray mb-0">
                                                    Documents personnels et d'emploi
                                                </p>
                                            </div>
                                        </div>
                                        <div className="table-responsive">
                                            <table className="table table-nowrap align-middle mb-0">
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
                                                            const typeLabel =
                                                                doc.type_document_label ||
                                                                doc.document_type ||
                                                                "—";
                                                            const addedOn =
                                                                doc.added_at || doc.created_at || doc.date_document;
                                                            const formattedDate = addedOn
                                                                ? dayjs(addedOn).format("DD MMM YYYY")
                                                                : "—";
                                                            const hasFile = Boolean(doc.file || doc.file_url);
                                                            return (
                                                                <tr key={doc.id}>
                                                                    <td>{name}</td>
                                                                    <td>{typeLabel}</td>
                                                                    <td>{formattedDate}</td>
                                                                    <td className="text-end">
                                                                        <div className="d-flex justify-content-end gap-2">
                                                                            <button
                                                                                type="button"
                                                                                className="btn btn-sm btn-outline-primary"
                                                                                title={
                                                                                    hasFile
                                                                                        ? "Visualiser le document"
                                                                                        : "Aucun fichier"
                                                                                }
                                                                                disabled={!hasFile}
                                                                                onClick={(event) => {
                                                                                    event.preventDefault();
                                                                                    handlePreviewDocument(doc);
                                                                                }}
                                                                            >
                                                                                <i className="ti ti-eye" />
                                                                            </button>
                                                                            <button
                                                                                type="button"
                                                                                className="btn btn-sm btn-outline-secondary"
                                                                                title={
                                                                                    hasFile
                                                                                        ? "Télécharger le document"
                                                                                        : "Aucun fichier"
                                                                                }
                                                                                disabled={!hasFile}
                                                                                onClick={(event) => {
                                                                                    event.preventDefault();
                                                                                    handleDownloadDocument(doc);
                                                                                }}
                                                                            >
                                                                                <i className="ti ti-download" />
                                                                            </button>
                                                                        </div>
                                                                    </td>
                                                                </tr>
                                                            );
                                                        })
                                                    ) : (
                                                        <tr>
                                                            <td colSpan={4} className="text-center text-muted">
                                                                Aucun document disponible.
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
                                <div className="card shadow card-sm mb-0">
                                    <div className="card-body">
                                        <div className="d-flex align-items-center justify-content-between mb-3">
                                            <div>
                                                <h6 className="fw-semibold fs-16 mb-1">Paie</h6>
                                                <p className="fs-12 fw-medium text-gray mb-0">
                                                    Informations de paie
                                                </p>
                                            </div>
                                        </div>
                                <div className="table-responsive">
                                    <table className="table table-nowrap align-middle mb-0">
                                        <thead>
                                            <tr>
                                                <th>Devise</th>
                                                <th>Montant</th>
                                                <th>Fréquence</th>
                                                <th>Date de début</th>
                                                <th className="text-end">Actif</th>
                                                <th className="text-end">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {payrolls.length ? (
                                                payrolls.map((pay: any) => {
                                                    const currencyLabel =
                                                        pay.currency_label ||
                                                        pay.currency ||
                                                        employee.salary_currency ||
                                                        "—";
                                                    const amount = pay.amount ?? pay.salary ?? employee.salary_amount ?? "—";
                                                    const frequencyLabel =
                                                        pay.frequency_label ||
                                                        pay.frequency ||
                                                        employee.salary_frequency ||
                                                        "—";
                                                    const formattedDate = pay.start_date
                                                        ? dayjs(pay.start_date).format("DD MMM YYYY")
                                                        : "—";
                                                    const previewUrl = resolvePayrollDocumentUrl(
                                                        pay.document_url
                                                    );
                                                    const hasDocument = Boolean(previewUrl);
                                                    return (
                                                        <tr key={pay.id}>
                                                            <td>{currencyLabel}</td>
                                                            <td>{amount}</td>
                                                            <td>{frequencyLabel}</td>
                                                            <td>{formattedDate}</td>
                                                            <td className="text-end">
                                                                <span
                                                                    className={`badge ${pay.is_active ? "badge-soft-success" : "badge-soft-secondary"
                                                                        }`}
                                                                >
                                                                    {pay.is_active ? "Oui" : "Non"}
                                                                </span>
                                                            </td>
                                                            <td className="text-end">
                                                                <div className="d-flex justify-content-end gap-2">
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-sm btn-outline-primary"
                                                                        title={
                                                                            hasDocument
                                                                                ? "Voir le bulletin"
                                                                                : "Pas de document"
                                                                        }
                                                                        disabled={!hasDocument}
                                                                        onClick={(event) => {
                                                                            event.preventDefault();
                                                                            if (!hasDocument || !previewUrl) {
                                                                                return;
                                                                            }
                                                                            if (typeof window !== "undefined") {
                                                                                window.open(
                                                                                    previewUrl,
                                                                                    "_blank",
                                                                                    "noopener,noreferrer"
                                                                                );
                                                                            }
                                                                        }}
                                                                    >
                                                                        <i className="ti ti-eye" />
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-sm btn-outline-secondary"
                                                                        title={
                                                                            hasDocument
                                                                                ? "Télécharger le bulletin"
                                                                                : "Pas de document"
                                                                        }
                                                                        disabled={!hasDocument}
                                                                        onClick={(event) => {
                                                                            event.preventDefault();
                                                                            if (!hasDocument || !previewUrl) {
                                                                                return;
                                                                            }
                                                                            if (typeof document !== "undefined") {
                                                                                const link = document.createElement("a");
                                                                                link.href = previewUrl;
                                                                                link.target = "_blank";
                                                                                link.rel = "noopener noreferrer";
                                                                                link.download = "";
                                                                                document.body.appendChild(link);
                                                                                link.click();
                                                                                link.remove();
                                                                            }
                                                                        }}
                                                                    >
                                                                        <i className="ti ti-download" />
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            ) : (
                                                <tr>
                                                    <td colSpan={6} className="text-center text-muted">
                                                        Aucune information de paie disponible.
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
                                <>
                                    <div className="card shadow card-sm mb-3">
                                        <div className="card-body">
                                            <div className="d-flex align-items-center justify-content-between mb-3">
                                                <div>
                                                    <h6 className="fw-semibold fs-16 mb-1">Congés</h6>
                                                    <p className="fs-12 fw-medium text-gray mb-0">
                                                        Suivi des demandes de congé liées à cet employé.
                                                    </p>
                                                </div>
                                            </div>
                                            {timeoffLoading ? (
                                                <p className="mb-0 text-center text-muted py-4">
                                                    Chargement des demandes de congés...
                                                </p>
                                            ) : timeoffError ? (
                                                <div className="alert alert-warning mb-0">
                                                    {timeoffError}
                                                </div>
                                            ) : leaveRequests.length ? (
                                                <div className="table-responsive">
                                                    <table className="table table-nowrap align-middle mb-0">
                                                        <thead>
                                                            <tr>
                                                                <th>Type</th>
                                                                <th>Période</th>
                                                                <th>Durée</th>
                                                                <th>Statut</th>
                                                                <th>Motif</th>
                                                                <th className="text-end">Attestation</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {leaveRequests.map((leave: any) => {
                                                                const hasAttestation = Boolean(leave.attestation_url);
                                                                const attestationStatus = leave.attestation_status;
                                                                return (
                                                                    <tr key={leave.id}>
                                                                        <td>
                                                                            {leave.leave_type_details?.name || "—"}
                                                                        </td>
                                                                        <td>{formatDateRange(leave.start_date, leave.end_date)}</td>
                                                                        <td>
                                                                            {leave.duration ? `${leave.duration} j` : "—"}
                                                                        </td>
                                                                        <td>
                                                                            <span
                                                                                className={`badge ${leave.approved
                                                                                    ? "badge-soft-success"
                                                                                    : "badge-soft-warning"
                                                                                    }`}
                                                                            >
                                                                                {leave.approved ? "Approuvé" : "En attente"}
                                                                            </span>
                                                                        </td>
                                                                        <td>{leave.reason || "—"}</td>
                                                                        <td className="text-end">
                                                                            {hasAttestation ? (
                                                                                <div className="d-flex gap-2 justify-content-end">
                                                                                    <button
                                                                                        type="button"
                                                                                        className="btn btn-sm btn-outline-primary"
                                                                                        title="Visualiser l'attestation"
                                                                                        onClick={(event) => {
                                                                                            event.preventDefault();
                                                                                            previewAttestation(
                                                                                                leave.attestation_url
                                                                                            );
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
                                                                                            downloadAttestation(
                                                                                                leave.attestation_url
                                                                                            );
                                                                                        }}
                                                                                    >
                                                                                        <i className="ti ti-download" />
                                                                                    </button>
                                                                                </div>
                                                                            ) : leave.approved ? (
                                                                                <div className="d-flex justify-content-end align-items-center gap-2">
                                                                                    <span className="fs-13 text-warning">
                                                                                        {attestationStatus === "error"
                                                                                            ? "Erreur"
                                                                                            : "En attente"}
                                                                                    </span>
                                                                                    <button
                                                                                        type="button"
                                                                                        className="btn btn-sm btn-outline-primary"
                                                                                        disabled={
                                                                                            generatingAttestation === leave.id
                                                                                        }
                                                                                        onClick={() => {
                                                                                            handleGenerateAttestation(leave.id);
                                                                                        }}
                                                                                    >
                                                                                        {generatingAttestation === leave.id
                                                                                            ? "Génération…"
                                                                                            : "Générer"}
                                                                                    </button>
                                                                                </div>
                                                                            ) : (
                                                                                <span className="text-muted">—</span>
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                );
                                                            })}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            ) : (
                                                <p className="mb-0 text-center text-muted py-4">
                                                    Aucune demande de congé enregistrée pour cet employé.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="card shadow card-sm mb-0">
                                        <div className="card-body">
                                            <div className="d-flex align-items-center justify-content-between mb-3">
                                                <div>
                                                    <h6 className="fw-semibold fs-16 mb-1">Formations</h6>
                                                    <p className="fs-12 fw-medium text-gray mb-0">
                                                        Les sessions auxquelles il/elle est inscrit(e).
                                                    </p>
                                                </div>
                                            </div>
                                            {trainingsLoading ? (
                                                <p className="mb-0 text-center text-muted py-4">
                                                    Chargement des formations...
                                                </p>
                                            ) : trainingsError ? (
                                                <div className="alert alert-warning mb-0">
                                                    {trainingsError}
                                                </div>
                                            ) : employeeTrainings.length ? (
                                                <div className="table-responsive">
                                                    <table className="table table-nowrap align-middle mb-0">
                                                        <thead>
                                                            <tr>
                                                                <th>Titre</th>
                                                                <th>Type</th>
                                                                <th>Période</th>
                                                                <th>Statut</th>
                                                                <th>Présence</th>
                                                                <th className="text-end">Attestation</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {employeeTrainings.map((training: any) => {
                                                                const participant = training.participants_details?.find(
                                                                    (part: any) =>
                                                                        part.employee_details?.id === employeeRecordId
                                                                );
                                                                const attendanceLabel =
                                                                    attendanceStatusLabels[
                                                                        participant?.attendance_status ?? ""
                                                                    ] ??
                                                                    participant?.attendance_status ??
                                                                    "—";
                                                                const isTrainingCompleted = training.status === "Completed";
                                                                const isGeneratingPreview =
                                                                    generatingTrainingCertificate?.trainingId ===
                                                                        training.id &&
                                                                    generatingTrainingCertificate?.action === "preview";
                                                                const isGeneratingDownload =
                                                                    generatingTrainingCertificate?.trainingId ===
                                                                        training.id &&
                                                                    generatingTrainingCertificate?.action === "download";
                                                                const isGeneratingTraining =
                                                                    generatingTrainingCertificate?.trainingId ===
                                                                    training.id;
                                                                return (
                                                                    <tr key={training.id}>
                                                                        <td>{training.title || "—"}</td>
                                                                        <td>
                                                                            {training.training_type_details?.name || "—"}
                                                                        </td>
                                                                        <td>
                                                                            {formatDateRange(
                                                                                training.start_date,
                                                                                training.end_date
                                                                            )}
                                                                        </td>
                                                                        <td>
                                                                            <span className="badge badge-soft-primary">
                                                                                {trainingStatusLabels[
                                                                                    training.status
                                                                                ] ?? training.status ?? "—"}
                                                                            </span>
                                                                        </td>
                                                                        <td>{attendanceLabel}</td>
                                                                        <td className="text-end">
                                                                            <div className="d-flex justify-content-end gap-2">
                                                                                <button
                                                                                    type="button"
                                                                                    className="btn btn-sm btn-outline-primary"
                                                                                    title="Visualiser l'attestation de formation"
                                                                                    disabled={
                                                                                        !isTrainingCompleted ||
                                                                                        Boolean(isGeneratingTraining)
                                                                                    }
                                                                                    onClick={(event) => {
                                                                                        event.preventDefault();
                                                                                        handlePreviewTrainingCertificate(
                                                                                            training
                                                                                        );
                                                                                    }}
                                                                                >
                                                                                    {isGeneratingPreview ? (
                                                                                        <span
                                                                                            className="spinner-border spinner-border-sm"
                                                                                            role="status"
                                                                                            aria-hidden="true"
                                                                                        />
                                                                                    ) : (
                                                                                        <i className="ti ti-eye" />
                                                                                    )}
                                                                                </button>
                                                                                <button
                                                                                    type="button"
                                                                                    className="btn btn-sm btn-outline-secondary"
                                                                                    title="Télécharger l'attestation de formation"
                                                                                    disabled={
                                                                                        !isTrainingCompleted ||
                                                                                        Boolean(isGeneratingTraining)
                                                                                    }
                                                                                    onClick={(event) => {
                                                                                        event.preventDefault();
                                                                                        handleDownloadTrainingCertificate(
                                                                                            training
                                                                                        );
                                                                                    }}
                                                                                >
                                                                                    {isGeneratingDownload ? (
                                                                                        <span
                                                                                            className="spinner-border spinner-border-sm"
                                                                                            role="status"
                                                                                            aria-hidden="true"
                                                                                        />
                                                                                    ) : (
                                                                                        <i className="ti ti-download" />
                                                                                    )}
                                                                                </button>
                                                                            </div>
                                                                        </td>
                                                                    </tr>
                                                                );
                                                            })}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            ) : (
                                                <p className="mb-0 text-center text-muted py-4">
                                                    Aucune formation liée pour le moment.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </>
                            )}

                            {activeTab === "reviews" && (
                                <div className="card shadow card-sm mb-0">
                                    <div className="card-body">
                                        <h6 className="fw-semibold fs-16 mb-1">Évaluations</h6>
                                        <p className="fs-12 fw-medium text-gray mb-3">Feedbacks et scores</p>
                                        <div className="table-responsive">
                                            <table className="table table-nowrap align-middle mb-0">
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
                                                                <td>{rev.score || "—"}</td>
                                                                <td>{rev.comments || "—"}</td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan={3} className="text-center text-muted">
                                                                Aucune évaluation disponible.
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
                                <div className="card shadow card-sm mb-0">
                                    <div className="card-body">
                                        <h6 className="fw-semibold fs-16 mb-2">Paramètres</h6>
                                        <div className="d-flex align-items-center mb-2">
                                            <span className="badge badge-soft-primary me-2">Statut</span>
                                            <p className="mb-0 fs-13">{employee.statut || "—"}</p>
                                        </div>
                                        <div className="d-flex align-items-center mb-2">
                                            <span className="badge badge-soft-success me-2">Visibilité</span>
                                            <p className="mb-0 fs-13">
                                                {employee.is_visible ? "Visible dans l'annuaire" : "Masqué"}
                                            </p>
                                        </div>
                                        <p className="mb-0 fs-13 text-gray">
                                            Créé le : {employee.created_at ? dayjs(employee.created_at).format("DD MMM YYYY") : "—"} |
                                            Mis à jour le : {employee.updated_at ? dayjs(employee.updated_at).format("DD MMM YYYY") : "—"}
                                        </p>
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

export default EmployeeDetailsClean;
