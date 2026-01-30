import { Link } from "react-router-dom";
import Footer from "../../../../../core/common/footer/footer";
import { all_routes } from "../../../../routes/all_routes";
import { useState } from "react";
import SearchInput from "../../../../../core/common/dataTable/dataTableSearch";
import { TeamReportData } from "../../../../../core/json/teamReportData";
import ImageWithBasePath from "../../../../../core/imageWithBasePath";
import { StatusActive } from "../../../../../core/common/selectOption";
import CommonSelect from "../../../../../core/common/common-select/commonSelect";
import Datatable from "../../../../../core/common/dataTable";
import ReportCommonFilter from "../report-common-filter/reportCommonFilter";

const TeamReport = () => {
  const data = TeamReportData;
  const [searchText, setSearchText] = useState("");

  const getRowClassName = (record: any) => {
    // Determine class based on Team
    if (record.Team && record.Team !== "—") {
      const team = record.Team.toLowerCase().trim();
      if (team.includes("design")) return "row-accent row-accent-purple";
      if (team.includes("android")) return "row-accent row-accent-green";
      if (team.includes("testing")) return "row-accent row-accent-red";
      if (team.includes("business")) return "row-accent row-accent-blue";
      if (team.includes("ios")) return "row-accent row-accent-yellow";
      if (team.includes("php")) return "row-accent row-accent-gray";
      return "row-accent row-accent-default";
    }

    // Fallback to Status if no Team
    const status = record.Status?.toLowerCase() || "";
    if (status === "active" || status === "actif") return "row-accent row-accent-green";
    if (status === "inactive" || status === "inactif") return "row-accent row-accent-gray";

    return "row-accent row-accent-default";
  };


  // KPI Calculations
  const totalEmployees = data.length;
  const activeEmployees = data.filter((d: any) => d.Status === "Active").length;
  const permanentEmployees = data.filter((d: any) => d.EmploymentType === "Permanent").length;
  const teamLeads = data.filter((d: any) => d.Position === "Team Lead").length;

  const columns = [
    {
      title: "Nom",
      dataIndex: "Name",
      render: (text: string, render: any) => (
        <div className="d-flex align-items-center">
          <Link
            to={all_routes.employeeDetails}
            className="avatar avatar-sm avatar-rounded"
          >
            <ImageWithBasePath
              src={`assets/img/employees/${render.Image}`}
              alt="img"
            />
          </Link>
          <div className="ms-2">
            <h6 className="fs-14 mb-0">
              <Link to={all_routes.employeeDetails}>{text}</Link>
            </h6>
          </div>
        </div>
      ),
      sorter: (a: any, b: any) => a.Name.length - b.Name.length,
    },
    {
      title: "Bureau",
      dataIndex: "Office",

      sorter: (a: any, b: any) => a.Office.length - b.Office.length,
    },
    {
      title: "Email",
      dataIndex: "Email",
      sorter: (a: any, b: any) => a.Email.length - b.Email.length,
    },
    {
      title: "Type d'emploi",
      dataIndex: "EmploymentType",
      sorter: (a: any, b: any) =>
        a.EmploymentType.length - b.EmploymentType.length,
    },
    {
      title: "Poste",
      dataIndex: "Position",

      sorter: (a: any, b: any) => a.Position.length - b.Position.length,
    },
    {
      title: "Date de début",
      dataIndex: "StartDate",

      sorter: (a: any, b: any) => a.StartDate.length - b.StartDate.length,
    },
    {
      title: "Équipe",
      dataIndex: "Team",
      render: (text: string) => (
        <span
          className={`badge ${text == "Node JS"
            ? "badge-soft-teal"
            : text === "Design"
              ? "badge-soft-secondary"
              : text === "IOS"
                ? "badge-soft-warning"
                : text === "Business"
                  ? "badge-soft-info"
                  : text === "React JS"
                    ? "badge-soft-pink"
                    : text === "Testing"
                      ? "badge-soft-danger"
                      : text === "PHP"
                        ? "badge-soft-light text-dark"
                        : text === "HTML"
                          ? "badge-soft-orange"
                          : "badge-soft-success"
            }`}
        >
          {text}
        </span>
      ),
      sorter: (a: any, b: any) => a.Team.length - b.Team.length,
    },
    {
      title: "Statut",
      dataIndex: "Status",
      render: () => (
        <div>
          <CommonSelect
            options={StatusActive}
            className="select"
            defaultValue={StatusActive[1]}
          />
        </div>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
  ];

  const handleSearch = (value: string) => {
    setSearchText(value);
  };
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* Page Header */}
          <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-4">
            <div className="flex-grow-1">
              <h5 className="fw-bold">Rapports</h5>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                  <li className="breadcrumb-item d-flex align-items-center">
                    <Link to={all_routes.dashboard}>
                      <i className="ti ti-home me-1" />
                      Accueil
                    </Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Rapports
                  </li>
                </ol>
              </nav>
            </div>

            {/* Global Search in Header and Actions */}
            <div className="d-flex align-items-center flex-wrap row-gap-2">
              <div className="me-3">
                <SearchInput value={searchText} onChange={handleSearch} />
              </div>

              <div className="btn-group me-2" role="group">
                <button type="button" className="btn btn-white border" onClick={() => setSearchText("")} title="Réinitialiser">
                  <i className="ti ti-refresh text-muted" />
                </button>
                <button type="button" className="btn btn-white border" onClick={() => console.log("save filter")} title="Enregistrer filtre">
                  <i className="ti ti-star text-warning" />
                </button>
              </div>

              <div className="dropdown">
                <button
                  className="btn btn-primary d-inline-flex align-items-center dropdown-toggle"
                  type="button"
                  data-bs-toggle="dropdown"
                >
                  <i className="ti ti-file-import me-1" />
                  Exporter
                </button>
                <ul className="dropdown-menu dropdown-menu-end p-1">
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      <i className="ti ti-file-type-pdf me-2"></i> PDF
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      <i className="ti ti-file-spreadsheet me-2"></i> Excel
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      <i className="ti ti-file-text me-2"></i> CSV
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* End Page Header */}
          <ReportCommonFilter />
          {/* KPI Cards section (Compact Design) */}
          <div className="row mb-4">
            <div className="col-lg-3 col-md-6">
              <div className="card kpi-compact-card kpi-blue mb-3">
                <div className="card-body d-flex align-items-center gap-3 py-3">
                  <div className="kpi-icon">
                    <i className="ti ti-users"></i>
                  </div>
                  <div className="kpi-value">{totalEmployees}</div>
                  <div className="kpi-label">Effectif total</div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card kpi-compact-card kpi-green mb-3">
                <div className="card-body d-flex align-items-center gap-3 py-3">
                  <div className="kpi-icon">
                    <i className="ti ti-user-check"></i>
                  </div>
                  <div className="kpi-value">{activeEmployees}</div>
                  <div className="kpi-label">Employés Actifs</div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card kpi-compact-card kpi-cyan mb-3">
                <div className="card-body d-flex align-items-center gap-3 py-3">
                  <div className="kpi-icon">
                    <i className="ti ti-briefcase"></i>
                  </div>
                  <div className="kpi-value">{permanentEmployees}</div>
                  <div className="kpi-label">CDI / Permanent</div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card kpi-compact-card kpi-orange mb-3">
                <div className="card-body d-flex align-items-center gap-3 py-3">
                  <div className="kpi-icon">
                    <i className="ti ti-crown"></i>
                  </div>
                  <div className="kpi-value">{teamLeads}</div>
                  <div className="kpi-label">Team Leads</div>
                </div>
              </div>
            </div>
          </div>
          {/* End KPI Cards */}
          <div className="d-flex align-items-center flex-wrap row-gap-2 mb-3">
            <Link
              to={all_routes.teamReport}
              className="btn btn-sm btn-report-toggle btn-report-official fs-14 me-2"
            >
              Rapport Officiel
            </Link>
            <Link
              to={all_routes.teamPersonalReport}
              className="btn btn-sm btn-report-toggle btn-report-personal fs-14"
            >
              Rapport Personnel
            </Link>
          </div>

          <div className="d-flex align-items-center justify-content-end flex-wrap row-gap-3 mb-3">
            <div className="d-flex align-items-center">
              <div className="dropdown me-2">
                <Link
                  to="#"
                  className="btn fs-14 py-1 btn-outline-white d-inline-flex align-items-center"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                >
                  <i className="ti ti-filter me-1" />
                  Filtrer
                </Link>
                <div
                  className="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0 border-0"
                  id="filter-dropdown"
                >
                  <div className="card mb-0">
                    <div className="card-header">
                      <div className="d-flex align-items-center justify-content-between">
                        <h6 className="fw-bold mb-0">Filtre</h6>
                        <div className="d-flex align-items-center">
                          <Link
                            to="#"
                            className="link-danger text-decoration-underline"
                          >
                            Tout effacer
                          </Link>
                        </div>
                      </div>
                    </div>
                    <form action="#">
                      <div className="card-body">
                        <div className="mb-3">
                          <div className="d-flex align-items-center justify-content-between">
                            <label className="form-label">Nom</label>
                            <Link to="#" className="link-primary mb-1">
                              Réinitialiser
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
                              Sélectionner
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
                            <label className="form-label">Statut</label>
                            <Link to="#" className="link-primary mb-1">
                              Réinitialiser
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
                              Sélectionner
                            </Link>
                            <ul className="dropdown-menu dropdown-menu w-100">
                              <li>
                                <label className="dropdown-item px-2 d-flex align-items-center rounded-1">
                                  <input
                                    className="form-check-input m-0 me-2"
                                    type="checkbox"
                                  />
                                  Actif
                                </label>
                              </li>
                              <li>
                                <label className="dropdown-item px-2 d-flex align-items-center rounded-1">
                                  <input
                                    className="form-check-input m-0 me-2"
                                    type="checkbox"
                                  />
                                  Inactif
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
                          Fermer
                        </button>
                        <button type="submit" className="btn btn-primary">
                          Filtrer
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
                  Trier par : Plus récent
                </Link>
                <ul className="dropdown-menu dropdown-menu-end p-1">
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      Plus récent
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      Plus ancien
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      Décroissant
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      Dernier mois
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      7 derniers jours
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="card card-accent accent-primary shadow-sm border-0">
            <div className="card-body p-0">
              <div className="table-responsive custom-select">
                <Datatable
                  columns={columns}
                  dataSource={data}
                  Selection={false}
                  searchText={searchText}
                  rowClassName={getRowClassName}
                  className="team-report-table"
                />
              </div>
            </div>
          </div>
        </div>
        {/* End Content */}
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

export default TeamReport;
