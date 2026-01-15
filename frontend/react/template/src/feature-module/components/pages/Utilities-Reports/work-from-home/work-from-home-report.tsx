import { useState } from "react";
import { Link } from "react-router";
import { all_routes } from "../../../../routes/all_routes";
import ReportCommonFilter from "../report-common-filter/reportCommonFilter";
import { workFromHomeReportData } from "../../../../../core/json/workFromHomeReportData";
import ImageWithBasePath from "../../../../../core/imageWithBasePath";
import Datatable from "../../../../../core/common/dataTable";
import SearchInput from "../../../../../core/common/dataTable/dataTableSearch";

const WorkFromHomeReport = () => {
    const data = workFromHomeReportData;
    const columns = [
        {
            title: "Name",
            dataIndex: "Name",
            render: (text: string, render: any) => (
                <div className="d-flex align-items-center">
                    <Link to={all_routes.employeeDetails} className="avatar avatar-sm avatar-rounded" >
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
            title: "Email",
            dataIndex: "Email",
            sorter: (a: any, b: any) => a.Email.length - b.Email.length,
        },
        {
            title: "Work From Home",
            dataIndex: "WorkFromHome",
            sorter: (a: any, b: any) =>
            a.WorkFromHome.length - b.WorkFromHome.length,
        },
    ];

    const [searchText, setSearchText] = useState<string>("");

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
          <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
            <div className="flex-grow-1">
              <h5 className="fw-bold">Reports</h5>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                  <li className="breadcrumb-item d-flex align-items-center">
                    <Link to={all_routes.dashboard}>
                      <i className="ti ti-home me-1" />
                      Home
                    </Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Reports
                  </li>
                </ol>
              </nav>
            </div>
            <div className="dropdown">
              <Link
                to="#"
                className="btn btn-primary d-inline-flex align-items-center"
                data-bs-toggle="dropdown"
              >
                <i className="ti ti-file-import me-1" />
                Export
              </Link>
              <ul className="dropdown-menu dropdown-menu-end p-1">
                <li>
                  <Link
                    to="#"
                    className="dropdown-item rounded-1"
                  >
                    Download as PDF
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className="dropdown-item rounded-1"
                  >
                    Download as Excel
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          {/* End Page Header */}

          <ReportCommonFilter/>

          <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
            <div className="datatable-search">
              <SearchInput value={searchText} onChange={handleSearch} />
            </div>
            <div className="d-flex align-items-center">
              <div className="dropdown me-2">
                <Link
                  to="#"
                  className="btn fs-14 py-1 btn-outline-white d-inline-flex align-items-center"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                >
                  <i className="ti ti-filter me-1" />
                  Filter
                </Link>
                <div
                  className="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0 border-0"
                  id="filter-dropdown"
                >
                  <div className="card mb-0">
                    <div className="card-header">
                      <div className="d-flex align-items-center justify-content-between">
                        <h6 className="fw-bold mb-0">Filter</h6>
                        <div className="d-flex align-items-center">
                          <Link
                            to="#"
                            className="link-danger text-decoration-underline"
                          >
                            Clear All
                          </Link>
                        </div>
                      </div>
                    </div>
                    <form action="#">
                      <div className="card-body">
                        <div className="mb-3">
                          <div className="d-flex align-items-center justify-content-between">
                            <label className="form-label">Name</label>
                            <Link
                              to="#"
                              className="link-primary mb-1"
                            >
                              Reset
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
                              Select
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
                            <label className="form-label">Status</label>
                            <Link
                              to="#"
                              className="link-primary mb-1"
                            >
                              Reset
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
                              Select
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
                          Close
                        </button>
                        <button type="submit" className="btn btn-primary">
                          Filter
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
                  Sort By : Newest
                </Link>
                <ul className="dropdown-menu dropdown-menu-end p-1">
                  <li>
                    <Link
                      to="#"
                      className="dropdown-item rounded-1"
                    >
                      Newest
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="dropdown-item rounded-1"
                    >
                      Oldest
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="dropdown-item rounded-1"
                    >
                      Desending
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="dropdown-item rounded-1"
                    >
                      Last Month
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="dropdown-item rounded-1"
                    >
                      Last 7 Days
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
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
        {/* Footer Start */}
        <div className="footer d-flex align-items-center justify-content-between flex-column flex-sm-row row-gap-2 border-top py-2 px-3">
          <p className="text-dark mb-0">
            2025 ©{" "}
            <Link to="#" className="link-primary">
              Dleo HR
            </Link>
            , All Rights Reserved
          </p>
          <p className="text-dark mb-0">
            Design &amp; Developed by{" "}
            <Link
              to="https://dreamstechnologies.com/"
              target="_blank"
              className="link-primary"
            >
              Dreams Technologies
            </Link>
          </p>
        </div>
        {/* Footer End */}
      </div>
      {/* ========================
			End Page Content
		========================= */}
    </>
  );
};

export default WorkFromHomeReport;
