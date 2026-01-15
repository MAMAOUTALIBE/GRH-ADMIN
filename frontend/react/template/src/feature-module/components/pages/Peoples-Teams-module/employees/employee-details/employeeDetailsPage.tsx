import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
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

const EmployeeDetailsPage = () => {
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
    const payrolls = employee?.payroll_info ?? [];
    const reviews = employee?.reviews ?? [];

    const renderTabButton = (key: TabKey, label: string) => {
        let count = 0;
        if (key === "document") count = documents.length;
        if (key === "payroll") count = payrolls.length;
        if (key === "reviews") count = reviews.length;
        return (
            <button
                type="button"
                className={`btn btn-sm btn-light border fs-14 me-2 ${activeTab === key ? "active" : ""}`}
                onClick={() => setActiveTab(key)}
            >
                {label}
                {count > 0 && (
                    <span className="badge rounded-pill border border-1 bg-white text-muted ms-2">
                        {count}
                    </span>
                )}
            </button>
        );
    };

    const detailRows = useMemo(() => {
        if (!employee) return [];
        return [
            {
                label: "Date de naissance",
                value: employee.date_naissance
                    ? dayjs(employee.date_naissance).format("DD MMM YYYY")
                    : "—",
            },
            { label: "Genre", value: employee.sexe || "—" },
            { label: "Nationalité", value: employee.nationality || "—" },
            { label: "Adresse", value: employee.address || "—" },
            { label: "Téléphone", value: employee.phone || "—" },
            {
                label: "Pays d'emploi",
                value: employee.country_of_employment || "—",
            },
        ];
    }, [employee]);

    const getAccentColor = () => {
        const defaultColor = "#6f42c1";
        if (!employee) return defaultColor;
        const teamName = employee.team_details?.name?.toLowerCase() ?? "";
        if (teamName) {
            if (teamName.includes("design")) return "#6f42c1";
            if (teamName.includes("android")) return "#20c997";
            if (teamName.includes("testing")) return "#dc3545";
            if (teamName.includes("business")) return "#0d6efd";
            if (teamName.includes("ios")) return "#f3c623";
            if (teamName.includes("php")) return "#6c757d";
            return defaultColor;
        }
        const status = employee.status?.toLowerCase() ?? "";
        if (status.includes("active")) return "#198754";
        if (status.includes("inactive")) return "#6c757d";
        if (status.includes("suspended")) return "#fd7e14";
        return defaultColor;
    };

    const accentColor = useMemo(() => getAccentColor(), [employee]);
    const accentStyle = { ["--accent-color" as any]: accentColor };
    const headerPillLabel = employee
        ? employee.team_details?.name || employee.job_title || employee.service
        : null;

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
        <div className="page-wrapper employee-details-page">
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
                            <div className="row mt-4">
                                <div className="col-12">
                                    <div className="card shadow card-sm accent-card" style={accentStyle}>
                                        <div className="card-body p-0">
                                            <div className="card-header-lite">
                                                <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-3">
                                                    <div className="d-flex align-items-start gap-3 flex-grow-1">
                                                        <span className="avatar avatar-lg flex-shrink-0">
                                                            <ImageWithBasePath
                                                                src={employee.photo || "assets/img/profiles/avatar-35.jpg"}
                                                                alt="profil"
                                                            />
                                                        </span>
                                                        <div>
                                                            <p className="fs-12 fw-medium text-gray mb-1">
                                                                Matricule #{employee.matricule || "—"}
                                                            </p>
                                                            <h5 className="fw-semibold mb-1">{employee.full_name || "—"}</h5>
                                                            <p className="fs-12 text-muted mb-0">{employee.email || "—"}</p>
                                                        </div>
                                                    </div>
                                                    {headerPillLabel && (
                                                        <span className="badge rounded-pill border border-1 text-secondary text-uppercase px-3 py-2">
                                                            {headerPillLabel}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="d-flex flex-wrap gap-3">
                                                    <div>
                                                        <p className="fs-12 fw-medium text-gray mb-1">Direction</p>
                                                        <h6 className="fw-semibold fs-14 mb-0">{employee.direction || "—"}</h6>
                                                    </div>
                                                    <div>
                                                        <p className="fs-12 fw-medium text-gray mb-1">Service</p>
                                                        <h6 className="fw-semibold fs-14 mb-0">{employee.service || "—"}</h6>
                                                    </div>
                                                    <div>
                                                        <p className="fs-12 fw-medium text-gray mb-1">Site</p>
                                                        <h6 className="fw-semibold fs-14 mb-0">{employee.site || "—"}</h6>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="detail-table row g-3 px-4 pb-4 pt-0">
                                                {detailRows.map((row) => (
                                                    <div key={row.label} className="col-12 col-md-6">
                                                        <div className="detail-cell">
                                                            <p className="detail-label mb-0">{row.label}</p>
                                                            <p className="detail-value mb-0 fw-semibold">{row.value}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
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
    );
};

export default EmployeeDetailsPage;
