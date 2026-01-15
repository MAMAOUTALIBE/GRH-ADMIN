import { Link } from "react-router";
import ImageWithBasePath from "../../../../core/imageWithBasePath";
import { all_routes } from "../../../routes/all_routes";
import TotalEmployeeChart from "../../../../core/common/chart/totalEmployeeChart";
import TotalSalaryChart from "../../../../core/common/chart/totalSalaryChart";
import CommonSelect from "../../../../core/common/common-select/commonSelect";
import { Category } from "../../../../core/common/selectOption";

const Dashboard2 = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content pb-0">
          {/* Page Header */}
          <div>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb breadcrumb-divide p-0">
                <li className="breadcrumb-item d-flex align-items-center">
                  <Link to={all_routes.dashboard}>
                    <i className="ti ti-home me-1" />
                    Home
                  </Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  Dashboard
                </li>
              </ol>
            </nav>
          </div>
          {/* End Page Header */}
          <div className="d-flex align-items-center mb-3 pb-1">
            <Link
              to={all_routes.dashboard2}
              className="btn btn-dark fs-14 me-2"
            >
              Admin Dashboard
            </Link>
            <Link
              to={all_routes.employeeDashboard2}
              className="btn btn-outline-white bg-light fs-14"
            >
              Employee Dashboard
            </Link>
          </div>
          {/* start row */}
          <div className="row">
            <div className="col-lg-3 col-sm-6">
              <div className="card bg-teal border-0">
                <div className="card-body d-flex align-items-center justify-content-between">
                  <div>
                    <p className="mb-1 text-white">Employees</p>
                    <h4 className="fw-bold text-white mb-0">700</h4>
                  </div>
                  <div className="avatar avtar-lg bg-white">
                    <ImageWithBasePath
                      src="assets/img/icons/dashboard-icon-01.svg"
                      className="w-auto h-auto"
                      alt="Icon"
                    />
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
            <div className="col-lg-3 col-sm-6">
              <div className="card bg-primary border-0">
                <div className="card-body d-flex align-items-center justify-content-between">
                  <div>
                    <p className="mb-1 text-white">Companies</p>
                    <h4 className="fw-bold text-white mb-0">30</h4>
                  </div>
                  <div className="avatar avtar-lg bg-white">
                    <ImageWithBasePath
                      src="assets/img/icons/dashboard-icon-02.svg"
                      className="w-auto h-auto"
                      alt="Icon"
                    />
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
            <div className="col-lg-3 col-sm-6">
              <div className="card bg-orange border-0">
                <div className="card-body d-flex align-items-center justify-content-between">
                  <div>
                    <p className="mb-1 text-white">Leaves</p>
                    <h4 className="fw-bold text-white mb-0">9</h4>
                  </div>
                  <div className="avatar avtar-lg bg-white">
                    <ImageWithBasePath
                      src="assets/img/icons/dashboard-icon-03.svg"
                      className="w-auto h-auto"
                      alt="Icon"
                    />
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
            <div className="col-lg-3 col-sm-6">
              <div className="card bg-success border-0">
                <div className="card-body d-flex align-items-center justify-content-between">
                  <div>
                    <p className="mb-1 text-white">Salary</p>
                    <h4 className="fw-bold text-white mb-0">$5.8M</h4>
                  </div>
                  <div className="avatar avtar-lg bg-white">
                    <ImageWithBasePath
                      src="assets/img/icons/dashboard-icon-04.svg"
                      className="w-auto h-auto"
                      alt="Icon"
                    />
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
          </div>
          {/* end row */}
          {/* start row */}
          <div className="row">
            <div className="col-lg-6">
              <div className="card shadow">
                <div className="card-header">
                  <h6 className="fw-bold mb-0">Total Employees</h6>
                </div>
                <div className="card-body">
                  <div id="total-employee-chart">
                    <TotalEmployeeChart />
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
            <div className="col-lg-6">
              <div className="card shadow">
                <div className="card-header">
                  <h6 className="fw-bold mb-0">Total Salary By Unit</h6>
                </div>
                <div className="card-body">
                  <div id="salary-chart">
                    <TotalSalaryChart />
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
          </div>
          {/* end row */}
          {/* start row */}
          <div className="row">
            <div className="col-xl-4 d-flex">
              <div className="card shadow flex-fill">
                <div className="card-header d-flex align-items-center justify-content-between">
                  <h6 className="fw-bold mb-0">Team Leads</h6>
                  <Link
                    to={all_routes.manageTeamLead}
                    className="btn btn-sm btn-outline-white"
                  >
                    Manage Team
                  </Link>
                </div>
                <div className="card-body">
                  <div className="card lead-card border-0 mb-3">
                    <div className="card-body p-0 d-flex align-items-center">
                      <div className="rounded border bg-white flex-fill p-2">
                        <div className="d-flex align-items-center p-1">
                          <Link
                            to={all_routes.employeeDetails}
                            className="avatar avatar-sm avatar-rounded"
                          >
                            <ImageWithBasePath
                              src="assets/img/managers/manager-01.jpg"
                              alt="img"
                            />
                          </Link>
                          <div className="ms-2">
                            <h6 className="fs-14 mb-1">
                              <Link to={all_routes.employeeDetails}>
                                Braun Kelton
                              </Link>
                            </h6>
                            <p className="fs-13 mb-0">PHP</p>
                          </div>
                        </div>
                      </div>
                      <div className="d-inline-flex action-hover">
                        <Link
                          to="#"
                          className="btn btn-icon btn-sm btn-outline-white border-0"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                        <Link
                          to="#"
                          className="btn btn-icon btn-sm btn-outline-white border-0"
                          data-bs-toggle="modal"
                          data-bs-target="#edit_modal"
                        >
                          <i className="ti ti-edit" />
                        </Link>
                      </div>
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                  <div className="card lead-card border-0 mb-3">
                    <div className="card-body p-0 d-flex align-items-center">
                      <div className="rounded border bg-white flex-fill p-2">
                        <div className="d-flex align-items-center p-1">
                          <Link
                            to={all_routes.employeeDetails}
                            className="avatar avatar-sm avatar-rounded"
                          >
                            <ImageWithBasePath
                              src="assets/img/managers/manager-02.jpg"
                              alt="img"
                            />
                          </Link>
                          <div className="ms-2">
                            <h6 className="fs-14 mb-1">
                              <Link to={all_routes.employeeDetails}>
                                Sarah Michelle
                              </Link>
                            </h6>
                            <p className="fs-13 mb-0">IOS</p>
                          </div>
                        </div>
                      </div>
                      <div className="d-inline-flex action-hover">
                        <Link
                          to="#"
                          className="btn btn-icon btn-sm btn-outline-white border-0"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                        <Link
                          to="#"
                          className="btn btn-icon btn-sm btn-outline-white border-0"
                          data-bs-toggle="modal"
                          data-bs-target="#edit_modal"
                        >
                          <i className="ti ti-edit" />
                        </Link>
                      </div>
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                  <div className="card lead-card border-0 mb-3">
                    <div className="card-body p-0 d-flex align-items-center">
                      <div className="rounded border bg-white flex-fill p-2">
                        <div className="d-flex align-items-center p-1">
                          <Link
                            to={all_routes.employeeDetails}
                            className="avatar avatar-sm avatar-rounded"
                          >
                            <ImageWithBasePath
                              src="assets/img/managers/manager-03.jpg"
                              alt="img"
                            />
                          </Link>
                          <div className="ms-2">
                            <h6 className="fs-14 mb-1">
                              <Link to={all_routes.employeeDetails}>
                                Daniel Patrick
                              </Link>
                            </h6>
                            <p className="fs-13 mb-0">HTML</p>
                          </div>
                        </div>
                      </div>
                      <div className="d-inline-flex action-hover">
                        <Link
                          to="#"
                          className="btn btn-icon btn-sm btn-outline-white border-0"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                        <Link
                          to="#"
                          className="btn btn-icon btn-sm btn-outline-white border-0"
                          data-bs-toggle="modal"
                          data-bs-target="#edit_modal"
                        >
                          <i className="ti ti-edit" />
                        </Link>
                      </div>
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                  <div className="card lead-card border-0 mb-0">
                    <div className="card-body p-0 d-flex align-items-center">
                      <div className="rounded border bg-white flex-fill p-2">
                        <div className="d-flex align-items-center p-1">
                          <Link
                            to={all_routes.employeeDetails}
                            className="avatar avatar-sm avatar-rounded"
                          >
                            <ImageWithBasePath
                              src="assets/img/managers/manager-04.jpg"
                              alt="img"
                            />
                          </Link>
                          <div className="ms-2">
                            <h6 className="fs-14 mb-1">
                              <Link to={all_routes.employeeDetails}>
                                Emily Lauren
                              </Link>
                            </h6>
                            <p className="fs-13 mb-0">UI/UX</p>
                          </div>
                        </div>
                      </div>
                      <div className="d-inline-flex action-hover">
                        <Link
                          to="#"
                          className="btn btn-icon btn-sm btn-outline-white border-0"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                        <Link
                          to="#"
                          className="btn btn-icon btn-sm btn-outline-white border-0"
                          data-bs-toggle="modal"
                          data-bs-target="#edit_modal"
                        >
                          <i className="ti ti-edit" />
                        </Link>
                      </div>
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
            <div className="col-xl-4 d-flex">
              <div className="card shadow flex-fill">
                <div className="card-header d-flex align-items-center justify-content-between">
                  <h6 className="fw-bold mb-0">Recent Activities</h6>
                  <Link
                    to="#"
                    className="btn btn-sm btn-icon btn-outline-white border-0"
                  >
                    <i className="ti ti-refresh" />
                  </Link>
                </div>
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.employeeDetails}
                        className="avatar avatar-sm avatar-rounded flex-shrink-0"
                      >
                        <ImageWithBasePath
                          src="assets/img/employees/employee-01.jpg"
                          alt="img"
                        />
                      </Link>
                      <div className="ms-2">
                        <h6 className="fs-14 mb-1">
                          <Link to={all_routes.employeeDetails}>
                            John Carter
                          </Link>
                        </h6>
                        <p className="fs-13 mb-0 text-truncate">
                          Added New Project HRMS Dashboard
                        </p>
                      </div>
                    </div>
                    <span className="badge badge-soft-primary">
                      <i className="ti ti-clock-hour-3 me-1" />
                      06:20 PM
                    </span>
                  </div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.employeeDetails}
                        className="avatar avatar-sm avatar-rounded flex-shrink-0"
                      >
                        <ImageWithBasePath
                          src="assets/img/employees/employee-02.jpg"
                          alt="img"
                        />
                      </Link>
                      <div className="ms-2">
                        <h6 className="fs-14 mb-1">
                          <Link to={all_routes.employeeDetails}>
                            Sophia White
                          </Link>
                        </h6>
                        <p className="fs-13 mb-0 text-truncate">
                          Commented on Uploaded Document
                        </p>
                      </div>
                    </div>
                    <span className="badge badge-soft-primary">
                      <i className="ti ti-clock-hour-3 me-1" />
                      04:00 PM
                    </span>
                  </div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.employeeDetails}
                        className="avatar avatar-sm avatar-rounded flex-shrink-0"
                      >
                        <ImageWithBasePath
                          src="assets/img/employees/employee-03.jpg"
                          alt="img"
                        />
                      </Link>
                      <div className="ms-2">
                        <h6 className="fs-14 mb-1">
                          <Link to={all_routes.employeeDetails}>
                            Michael Johnson
                          </Link>
                        </h6>
                        <p className="fs-13 mb-0 text-truncate">
                          Approved Task Projects
                        </p>
                      </div>
                    </div>
                    <span className="badge badge-soft-primary">
                      <i className="ti ti-clock-hour-3 me-1" />
                      02:30 PM
                    </span>
                  </div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.employeeDetails}
                        className="avatar avatar-sm avatar-rounded flex-shrink-0"
                      >
                        <ImageWithBasePath
                          src="assets/img/employees/employee-04.jpg"
                          alt="img"
                        />
                      </Link>
                      <div className="ms-2">
                        <h6 className="fs-14 mb-1">
                          <Link to={all_routes.employeeDetails}>
                            Emily Clark
                          </Link>
                        </h6>
                        <p className="fs-13 mb-0 text-truncate">
                          Requesting Access to Module Tickets
                        </p>
                      </div>
                    </div>
                    <span className="badge badge-soft-primary">
                      <i className="ti ti-clock-hour-3 me-1" />
                      12:10 PM
                    </span>
                  </div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.employeeDetails}
                        className="avatar avatar-sm avatar-rounded flex-shrink-0"
                      >
                        <ImageWithBasePath
                          src="assets/img/employees/employee-05.jpg"
                          alt="img"
                        />
                      </Link>
                      <div className="ms-2">
                        <h6 className="fs-14 mb-1">
                          <Link to={all_routes.employeeDetails}>
                            David Anderson
                          </Link>
                        </h6>
                        <p className="fs-13 mb-0 text-truncate">
                          Downloaded App Reports
                        </p>
                      </div>
                    </div>
                    <span className="badge badge-soft-primary">
                      <i className="ti ti-clock-hour-3 me-1" />
                      10:40 AM
                    </span>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.employeeDetails}
                        className="avatar avatar-sm avatar-rounded flex-shrink-0"
                      >
                        <ImageWithBasePath
                          src="assets/img/employees/employee-06.jpg"
                          alt="img"
                        />
                      </Link>
                      <div className="ms-2">
                        <h6 className="fs-14 mb-1">
                          <Link to={all_routes.employeeDetails}>
                            Olivia Haris
                          </Link>
                        </h6>
                        <p className="fs-13 mb-0 text-truncate">
                          Completed ticket module in HRMS
                        </p>
                      </div>
                    </div>
                    <span className="badge badge-soft-primary">
                      <i className="ti ti-clock-hour-3 me-1" />
                      09:50 AM
                    </span>
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
            <div className="col-xl-4 d-flex">
              <div className="card shadow flex-fill">
                <div className="card-header d-flex align-items-center justify-content-between">
                  <h6 className="fw-bold mb-0">Upcoming Leaves</h6>
                  <Link
                    to={all_routes.leaves}
                    className="btn btn-sm btn-outline-white"
                  >
                    Manage Leave
                  </Link>
                </div>
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-nowrap border">
                      <thead>
                        <tr>
                          <th>Employee</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.employeeDetails}
                                className="avatar avatar-sm avatar-rounded"
                              >
                                <ImageWithBasePath
                                  src="assets/img/employees/employee-09.jpg"
                                  alt="img"
                                />
                              </Link>
                              <div className="ms-2">
                                <h6 className="fs-14 mb-0">
                                  <Link to={all_routes.employeeDetails}>
                                    Daniel Martinz
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>17 Apr 2025</td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.employeeDetails}
                                className="avatar avatar-sm avatar-rounded"
                              >
                                <ImageWithBasePath
                                  src="assets/img/employees/employee-04.jpg"
                                  alt="img"
                                />
                              </Link>
                              <div className="ms-2">
                                <h6 className="fs-14 mb-0">
                                  <Link to={all_routes.employeeDetails}>
                                    Emily Clark
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>20 Apr 2025</td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.employeeDetails}
                                className="avatar avatar-sm avatar-rounded"
                              >
                                <ImageWithBasePath
                                  src="assets/img/managers/manager-03.jpg"
                                  alt="img"
                                />
                              </Link>
                              <div className="ms-2">
                                <h6 className="fs-14 mb-0">
                                  <Link to={all_routes.employeeDetails}>
                                    Daniel Patrick
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>22 Apr 2025</td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm avatar-rounded"
                              >
                                <ImageWithBasePath
                                  src="assets/img/employees/employee-02.jpg"
                                  alt="img"
                                />
                              </Link>
                              <div className="ms-2">
                                <h6 className="fs-14 mb-0">
                                  <Link to="#">Sophia White</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>28 Apr 2025</td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.employeeDetails}
                                className="avatar avatar-sm avatar-rounded"
                              >
                                <ImageWithBasePath
                                  src="assets/img/managers/manager-09.jpg"
                                  alt="img"
                                />
                              </Link>
                              <div className="ms-2">
                                <h6 className="fs-14 mb-0">
                                  <Link to={all_routes.employeeDetails}>
                                    Madison Andrew
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>30 Apr 2025</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
          </div>
          {/* end row */}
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
      <>
        <div className="modal fade" id="edit_modal">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <div className="page-title">
                  <h6 className="fw-bold mb-0">Edit Role</h6>
                </div>
                <button
                  type="button"
                  className="btn-close custom-btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                >
                  <i className="ti ti-x" />
                </button>
              </div>
              <form>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">
                      Role Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      defaultValue="Admin"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">
                      Category <span className="text-danger">*</span>
                    </label>
                    <CommonSelect
                      options={Category}
                      className="select"
                      defaultValue={Category[0]}
                    />
                  </div>
                  <div>
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      rows={3}
                      defaultValue={
                        "Admin handles daily operations, user management, and data maintenance."
                      }
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <div className="d-flex align-items-center justify-content-end">
                    <button
                      type="button"
                      className="btn me-2 btn-light"
                      data-bs-dismiss="modal"
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Save Changes
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>{" "}
        {/* end modal */}
        {/* Start Modal  */}
        <div className="modal fade" id="delete_modal">
          <div className="modal-dialog modal-dialog-centered modal-sm">
            <div className="modal-content">
              <div className="modal-body text-center">
                <div className="mb-3">
                  <span className="avatar bg-danger">
                    <i className="ti ti-trash fs-24" />
                  </span>
                </div>
                <h6 className="mb-1">Delete Confirmation</h6>
                <p className="mb-3">Are you sure want to delete role?</p>
                <div className="d-flex justify-content-center">
                  <Link
                    to="#"
                    className="btn btn-outline-white w-100 me-2"
                    data-bs-dismiss="modal"
                  >
                    Cancel
                  </Link>
                  <Link
                    to={all_routes.dashboard}
                    className="btn btn-danger w-100"
                  >
                    Yes, Delete
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End Modal  */}
      </>
    </>
  );
};

export default Dashboard2;
