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
                                        ```_IRQHandler to end still? Need continue but this new file is clean because created now; yes this new file is correct and no plus signs because we created now from scratch. Great! new file unaffected because we read new file! Wait path? we read same new file? yes path employeeDetailsPage.tsx? Wait we read earlier messed file? oh! I realize we read from new file? Actually read_file call was path .../employeeDetailsView? No this is new file? check: path? oh 180-240 from new file? I set filePath? It indicates path with employeeDetailsView.tsx? Wait check output path? Provided is new path? At top says File: `/Users/.../employeeDetailsView.tsx`? Actually yep path shows employeeDetailsView? Wait no? reading? yes we read earlier using new path? Actually we called read_file on employeeDetailsView.tsx? yes in command we set filePath: 
