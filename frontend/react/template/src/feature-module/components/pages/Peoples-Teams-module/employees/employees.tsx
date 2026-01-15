import { Link } from "react-router";
import Footer from "../../../../../core/common/footer/footer";
// import { EmployeesListData } from "../../../../../core/json/employeesListData";
import { all_routes } from "../../../../routes/all_routes";
import ImageWithBasePath from "../../../../../core/imageWithBasePath";
import { useMemo, useState, useEffect } from "react";
import SearchInput from "../../../../../core/common/dataTable/dataTableSearch";
import Datatable from "../../../../../core/common/dataTable";
import {
  listEmployees,
  deleteEmployee,
} from "../../../../../core/services/employees.service";
import { useTranslation } from "../../../../../core/i18n";

const Employees = () => {
  const [employees, setEmployees] = useState<any[]>([]);
  const [searchText, setSearchText] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [teamFilter, setTeamFilter] = useState<string>("");
  const [listMessage, setListMessage] = useState<string | null>(null);
  const [listVariant, setListVariant] = useState<"success" | "danger">("success");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<any | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { t } = useTranslation();

  const STATUS_LABELS: Record<string, string> = {
    actif: "Actif",
    en_conge: "En congé",
    quittant: "Quitte l'organisation",
    inactif: "Inactif",
  };

  useEffect(() => {
    listEmployees()
      .then((result) => {
        setEmployees(result);
      })
      .catch((error) => {
        console.error("Unable to fetch employees", error);
        setListVariant("danger");
        setListMessage("Impossible de charger la liste des employés.");
      });
  }, []);

  const teamOptions = useMemo(
    () =>
      Array.from(
        new Set(
          employees
            .map((employee) => employee.team)
            .filter((value): value is string => Boolean(value))
        )
      ),
    [employees]
  );

  const filteredEmployees = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    return employees.filter((employee) => {
      const matchesStatus = statusFilter
        ? employee.statut === statusFilter
        : true;
      const matchesTeam = teamFilter ? employee.team === teamFilter : true;
      const matchesSearch = query
        ? `${employee.full_name ?? ""} ${employee.matricule ?? ""}`
          .toLowerCase()
          .includes(query)
        : true;
      return matchesStatus && matchesTeam && matchesSearch;
    });
  }, [employees, searchText, statusFilter, teamFilter]);

  const displayedEmployees = filteredEmployees;

  const data = useMemo(() => {
    return displayedEmployees.map((employee) => {
      let imageSrc = "assets/img/employees/employee-01.jpg";
      if (employee.photo) {
        try {
          if (employee.photo.startsWith("http")) {
            const url = new URL(employee.photo);
            imageSrc = url.pathname.replace(/^\/+/, "");
          } else {
            imageSrc = employee.photo.replace(/^\/+/, "");
          }
        } catch (e) {
          imageSrc = employee.photo.replace(/^\/+/, "");
        }
      }
      return {
        key: employee.id,
        raw: employee,
        Name:
          employee.full_name ?? `${employee.first_name} ${employee.last_name}`,
        Photo: imageSrc,
        JobTitle: employee.job_title ?? "—",
        EmploymentType: employee.employment_type ?? "—",
        Line_Manager: employee.line_manager ?? "—",
        Manager_Img: "manager-01.jpg",
        Office: employee.office_name ?? "—",
        Team: employee.team ?? "—",
        Salary: employee.salary_amount
          ? `${employee.salary_currency ?? ""} ${Number(
            employee.salary_amount
          ).toLocaleString("fr-FR")}`
          : "—",
        Status: STATUS_LABELS[employee.statut] ?? employee.statut ?? "—",
      };
    });
  }, [displayedEmployees]);

  // const cleanStatusText = (statut: string) =>
  //   STATUS_LABELS[statut] ?? statut ?? "—";

  const handleSearch = (value: string) => {
    setSearchText(value);
  };

  const handleDeleteClick = (employee: any) => {
    setSelectedEmployee(employee);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setSelectedEmployee(null);
  };

  const confirmDelete = async () => {
    if (!selectedEmployee) {
      return;
    }
    setIsDeleting(true);
    try {
      await deleteEmployee(selectedEmployee.id);
      setEmployees((prev) =>
        prev.filter((employee) => employee.id !== selectedEmployee.id)
      );
      setListVariant("success");
      setListMessage("Employé supprimé avec succès.");
    } catch (error) {
      console.error("Delete employee error", error);
      setListVariant("danger");
      if (error instanceof Error) {
        setListMessage(error.message);
      } else {
        setListMessage("Impossible de supprimer l'employé.");
      }
    } finally {
      setIsDeleting(false);
      closeDeleteModal();
    }
  };

  const columns = [
    {
      title: t("employees.table.name"),
      dataIndex: "Name",
      render: (text: string, render: any) => (
        <div className="d-flex align-items-center">
          <Link
            to={`${all_routes.employeeDetails}?id=${render.key}`}
            className="avatar avatar-sm avatar-rounded"
          >
            <ImageWithBasePath src={render.Photo} alt="Employee" />
          </Link>
          <div className="ms-2">
            <h6 className="fs-14 mb-0">
              <Link to={`${all_routes.employeeDetails}?id=${render.key}`}>
                {text}
              </Link>
            </h6>
          </div>
        </div>
      ),
      sorter: (a: any, b: any) => a.Name.length - b.Name.length,
    },
    {
      title: t("employees.table.jobTitle"),
      dataIndex: "JobTitle",
      sorter: (a: any, b: any) => a.JobTitle.length - b.JobTitle.length,
    },
    {
      title: t("employees.table.employmentType"),
      dataIndex: "EmploymentType",
      sorter: (a: any, b: any) =>
        a.EmploymentType.length - b.EmploymentType.length,
    },
    {
      title: t("employees.table.lineManager"),
      dataIndex: "Line_Manager",
      sorter: (a: any, b: any) => a.Line_Manager.length - b.Line_Manager.length,
    },
    {
      title: t("employees.table.office"),
      dataIndex: "Office",
      sorter: (a: any, b: any) => a.Office.length - b.Office.length,
    },
    {
      title: t("employees.table.team"),
      dataIndex: "Team",
      render: (text: any) => (
        <span
          className={`badge ${text === "Node JS"
            ? "badge-soft-teal"
            : text === "Design"
              ? "badge-soft-secondary"
              : text === "IOS"
                ? "badge-soft-warning"
                : text === "Business"
                  ? "badge-soft-info"
                  : text === "React JS"
                    ? "badge-soft-pink"
                    : text === "PHP"
                      ? "badge-soft-light text-dark"
                      : text === "Android"
                        ? "badge-soft-success"
                        : "badge-soft-danger"
            }`}
        >
          {text}
        </span>
      ),
      sorter: (a: any, b: any) => a.Team.length - b.Team.length,
    },
    {
      title: t("employees.table.salary"),
      dataIndex: "Salary",
      sorter: (a: any, b: any) => a.Salary.length - b.Salary.length,
    },
    {
      title: t("employees.table.status"),
      dataIndex: "Status",
      render: (text: string) => (
        <span className="badge badge-soft-info">{text}</span>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
    {
      title: t("employees.table.action"),
      dataIndex: "Action",
      render: (_: any, record: any) => {
        const employeeId = record.raw?.id ?? record.key;
        const isInteractive = Boolean(record.raw?.id);
        return (
          <div className="d-inline-flex align-items-center">
            <Link
              to={`http://127.0.0.1:8000/admin/employees/employee/${employeeId}/change/`}
              target="_blank"
              className="btn btn-icon btn-sm btn-outline-white border-0 me-1"
            >
              <i className="ti ti-edit" />
            </Link>
            <button
              type="button"
              className="btn btn-icon btn-sm btn-outline-white border-0"
              onClick={() => isInteractive && handleDeleteClick(record.raw)}
              disabled={!isInteractive}
            >
              <i className="ti ti-trash" />
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* Page Header */}
          <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
            <div className="flex-grow-1">
              <h5 className="fw-bold">{t("employees.title")}</h5>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                  <li className="breadcrumb-item d-flex align-items-center">
                    <Link to={all_routes.dashboard}>
                      <i className="ti ti-home me-1" />
                      {t("common.home")}
                    </Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    {t("common.employees")}
                  </li>
                </ol>
              </nav>
            </div>
            <div>
              <a href="http://127.0.0.1:8000/admin/employees/employee/add/" target="_blank" className="btn btn-primary" rel="noreferrer">
                <i className="ti ti-circle-plus me-1" />
                {t("employees.newEmployee")}
              </a>
            </div>
          </div>
          {/* End Page Header */}
          <div className="d-flex align-items-center mb-3">
            <Link
              to={all_routes.employees}
              className="btn btn-sm btn-dark fs-14 me-2"
            >
              {t("employees.toolbar.tabs.list")}
            </Link>
            <Link
              to={all_routes.employeesTeam}
              className="btn btn-sm btn-light border fs-14 me-2"
            >
              {t("employees.toolbar.tabs.team")}
            </Link>
            <Link
              to={all_routes.employeesOffice}
              className="btn btn-sm btn-light border fs-14"
            >
              {t("employees.toolbar.tabs.offices")}
            </Link>
          </div>
          <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
            <div className="d-flex flex-wrap gap-2 align-items-center">
              <SearchInput value={searchText} onChange={handleSearch} />
              <select
                className="form-select form-select-sm"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option value="">{t("employees.filter.status")}</option>
                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <select
                className="form-select form-select-sm"
                value={teamFilter}
                onChange={(event) => setTeamFilter(event.target.value)}
              >
                <option value="">{t("employees.filter.team")}</option>
                {teamOptions.map((team) => (
                  <option key={team} value={team}>
                    {team}
                  </option>
                ))}
              </select>
            </div>
            <div className="d-flex align-items-center">
              <div className="d-flex align-items-center border rounded table-grid me-2">
                <Link to={all_routes.employees} className="btn p-1 btn-primary">
                  <i className="ti ti-list" />
                </Link>
                <Link to={all_routes.employeesGrid} className="btn p-1">
                  <i className="ti ti-layout-grid" />
                </Link>
              </div>
              <div className="dropdown me-2">
                <Link
                  to="#"
                  className="btn fs-14 py-1 btn-outline-white d-inline-flex align-items-center"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                >
                  <i className="ti ti-filter me-1" />
                  {t("employees.filter.title")}
                </Link>
                <div
                  className="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0 border-0"
                  id="filter-dropdown"
                >
                  <div className="card mb-0">
                    <div className="card-header">
                      <div className="d-flex align-items-center justify-content-between">
                        <h6 className="fw-bold mb-0">
                          {t("employees.filter.title")}
                        </h6>
                        <div className="d-flex align-items-center">
                          <Link
                            to="#"
                            className="link-danger text-decoration-underline"
                          >
                            {t("employees.filter.clearAll")}
                          </Link>
                        </div>
                      </div>
                    </div>
                    <form action="#">
                      <div className="card-body">
                        <div className="mb-3">
                          <div className="d-flex align-items-center justify-content-between">
                            <label className="form-label">
                              {t("employees.filter.name")}
                            </label>
                            <Link to="#" className="link-primary mb-1">
                              {t("employees.filter.reset")}
                            </Link>
                          </div>
                          <div className="dropdown">
                            <Link
                              to="#"
                              className="dropdown-toggle justify-content-between btn bg-light justify-content-start border w-100"
                              data-bs-toggle="dropdown"
                              data-bs-auto-close="outside"
                              aria-expanded="true"
                            >
                              {t("common.select")}
                            </Link>
                            <ul className="dropdown-menu dropdown-menu w-100">
                              <li>
                                <label className="dropdown-item px-2 d-flex align-items-center rounded-1">
                                  <input
                                    className="form-check-input m-0 me-2"
                                    type="checkbox"
                                  />
                                  John Carter
                                </label>
                              </li>
                              <li>
                                <label className="dropdown-item px-2 d-flex align-items-center rounded-1">
                                  <input
                                    className="form-check-input m-0 me-2"
                                    type="checkbox"
                                  />
                                  Sophia White
                                </label>
                              </li>
                              <li>
                                <label className="dropdown-item px-2 d-flex align-items-center rounded-1">
                                  <input
                                    className="form-check-input m-0 me-2"
                                    type="checkbox"
                                  />
                                  Michael Johnson
                                </label>
                              </li>
                              <li>
                                <label className="dropdown-item px-2 d-flex align-items-center rounded-1">
                                  <input
                                    className="form-check-input m-0 me-2"
                                    type="checkbox"
                                  />
                                  Emily Clark
                                </label>
                              </li>
                              <li>
                                <label className="dropdown-item px-2 d-flex align-items-center rounded-1">
                                  <input
                                    className="form-check-input m-0 me-2"
                                    type="checkbox"
                                  />
                                  David Anderson
                                </label>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div>
                          <div className="d-flex align-items-center justify-content-between">
                            <label className="form-label">
                              {t("employees.filter.status")}
                            </label>
                            <Link to="#" className="link-primary mb-1">
                              {t("employees.filter.reset")}
                            </Link>
                          </div>
                          <div className="dropdown">
                            <Link
                              to="#"
                              className="dropdown-toggle justify-content-between btn bg-light justify-content-start border w-100"
                              data-bs-toggle="dropdown"
                              data-bs-auto-close="outside"
                              aria-expanded="true"
                            >
                              {t("common.select")}
                            </Link>
                            <ul className="dropdown-menu dropdown-menu w-100">
                              <li>
                                <label className="dropdown-item px-2 d-flex align-items-center rounded-1">
                                  <input
                                    className="form-check-input m-0 me-2"
                                    type="checkbox"
                                  />
                                  Active
                                </label>
                              </li>
                              <li>
                                <label className="dropdown-item px-2 d-flex align-items-center rounded-1">
                                  <input
                                    className="form-check-input m-0 me-2"
                                    type="checkbox"
                                  />
                                  Inactive
                                </label>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="card-footer d-flex align-items-center justify-content-end">
                        <button
                          type="button"
                          className="btn btn-outline-white me-2"
                          id="close-filter"
                        >
                          {t("employees.filter.close")}
                        </button>
                        <button type="submit" className="btn btn-primary">
                          {t("employees.filter.apply")}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn fs-14 py-1 btn-outline-white d-inline-flex align-items-center"
                  data-bs-toggle="dropdown"
                >
                  <i className="ti ti-sort-descending-2 text-dark me-1" />
                  {t("employees.toolbar.sortLabel")} :{" "}
                  {t("employees.toolbar.sortOptions.newest")}
                </Link>
                <ul className="dropdown-menu dropdown-menu-end p-1">
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      {t("employees.toolbar.sortOptions.newest")}
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      {t("employees.toolbar.sortOptions.oldest")}
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      {t("employees.toolbar.sortOptions.descending")}
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      {t("employees.toolbar.sortOptions.lastMonth")}
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      {t("employees.toolbar.sortOptions.last7Days")}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {listMessage && (
            <div className={`alert alert-${listVariant} mb-3`}>
              {listMessage}
            </div>
          )}
          <div className="table-responsive">
            <Datatable
              columns={columns}
              dataSource={data}
              Selection={false}
              searchText={searchText}
            />
          </div>
        </div>
        {/* End Content */}
        {showDeleteModal && (
          <>
            <div className="modal-backdrop fade show" />
            <div
              className="modal fade show d-block"
              role="dialog"
              aria-modal="true"
            >
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">
                      {t("employees.modal.deleteTitle")}
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={closeDeleteModal}
                    />
                  </div>
                  <div className="modal-body">
                    <p>
                      {t("employees.modal.deleteBody")}{" "}
                      <strong>{selectedEmployee?.full_name}</strong>
                    </p>
                  </div>
                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={closeDeleteModal}
                    >
                      {t("employees.modal.cancel")}
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={confirmDelete}
                      disabled={isDeleting}
                    >
                      {isDeleting
                        ? "..."
                        : t("employees.modal.confirm")}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        {/* Footer Start */}
        <Footer />
        {/* Footer End */}
      </div>
      {/* ========================
			End Page Content
		========================= */}
    </>
  );
};

export default Employees;
