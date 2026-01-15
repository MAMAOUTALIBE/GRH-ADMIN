import { Link } from "react-router";
import ImageWithBasePath from "../../../../core/imageWithBasePath";
import { all_routes } from "../../../routes/all_routes";
import StickyBox from "react-sticky-box";

const EmployeeDashboard4 = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper ms-0">
        {/* Start Content */}
        <div className="content pb-0">
          {/* start row */}
          <div className="row">
            <div className="col-lg-3 theiaStickySidebar">
              <StickyBox offsetTop={90} offsetBottom={30}>
                <div className="card">
                  <div className="card-body">
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb breadcrumb-divide p-0 mb-2">
                        <li className="breadcrumb-item d-flex align-items-center fw-medium">
                          <Link to={all_routes.dashboard}>Home</Link>
                        </li>
                        <li
                          className="breadcrumb-item active fw-medium"
                          aria-current="page"
                        >
                          Dashboard
                        </li>
                      </ol>
                    </nav>
                    <h5 className="fw-bold mb-0">Employees Dashboard</h5>
                  </div>{" "}
                  {/* end card body */}
                </div>{" "}
                {/* end card */}
                <div className="card">
                  <div className="card-body text-center">
                    <span className="avatar avatar-xxl avatar-rounded mb-2">
                      <ImageWithBasePath
                        src="assets/img/managers/manager-01.jpg"
                        alt=""
                      />
                    </span>
                    <h6 className="fw-bold mb-1">Welcome Adrian</h6>
                    <p className="mb-0">17 Apr 2025</p>
                  </div>{" "}
                  {/* end card body */}
                </div>{" "}
                {/* end card */}
                <div className="card">
                  <div className="card-body">
                    <div>
                      <Link
                        to={all_routes.dashboard4}
                        className="btn btn-outline-white w-100 mb-3"
                      >
                        Admin Dashboard
                      </Link>
                      <Link
                        to={all_routes.employeeDashboard4}
                        className="btn btn-primary w-100"
                      >
                        Employee Dashboard
                      </Link>
                    </div>
                  </div>{" "}
                  {/* end card body */}
                </div>{" "}
                {/* end card */}
                <div className="card">
                  <div className="card-header d-flex align-items-center justify-content-between">
                    <h6 className="fw-bold mb-0">Permission</h6>
                    <Link
                      to={all_routes.leaves}
                      className="btn btn-icon btn-sm btn-outline-white border-0"
                    >
                      <i className="ti ti-calendar-share" />
                    </Link>
                  </div>{" "}
                  {/* end card header */}
                  <div className="card-body">
                    <div className="row g-0">
                      <div className="col-6">
                        <div className="text-center border-end">
                          <span className="badge bg-light text-dark border fs-13 fw-medium mb-2">
                            09.00 Hrs
                          </span>
                          <p className="mb-0 text-dark">Approved Hours</p>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="text-center">
                          <span className="badge bg-light text-dark border fs-13 fw-medium mb-2">
                            11.00 Hrs
                          </span>
                          <p className="mb-0 text-dark">Remaining Hours</p>
                        </div>
                      </div>
                    </div>
                  </div>{" "}
                  {/* end card body */}
                </div>{" "}
                {/* end card */}
                <div className="card">
                  <div className="card-header d-flex align-items-center justify-content-between">
                    <h6 className="fw-bold mb-0">Leaves</h6>
                    <Link
                      to={all_routes.leaves}
                      className="btn btn-icon btn-sm btn-outline-white border-0"
                    >
                      <i className="ti ti-calendar-share" />
                    </Link>
                  </div>{" "}
                  {/* end card header */}
                  <div className="card-body">
                    <div className="row g-0">
                      <div className="col-6">
                        <div className="text-center border-end">
                          <span className="badge bg-light text-dark border fs-13 fw-medium mb-2">
                            4.5 Days
                          </span>
                          <p className="mb-0 text-dark">Days Taken</p>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="text-center">
                          <span className="badge bg-light text-dark border fs-13 fw-medium mb-2">
                            7.5 Days
                          </span>
                          <p className="mb-0 text-dark">Days Remaining</p>
                        </div>
                      </div>
                    </div>
                  </div>{" "}
                  {/* end card body */}
                </div>{" "}
                {/* end card */}
              </StickyBox>
            </div>{" "}
            {/* end col */}
            <div className="col-lg-9">
              {/* start row */}
              <div className="row">
                <div className="col-lg-3 col-sm-6">
                  <div className="card">
                    <div className="card-body d-flex align-items-center">
                      <span className="avatar bg-primary me-2">
                        <i className="ti ti-users-group fs-20" />
                      </span>
                      <div>
                        <p className="mb-1">Employees</p>
                        <h6 className="fw-semibold fs-16 mb-0">700</h6>
                      </div>
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                </div>{" "}
                {/* end col */}
                <div className="col-lg-3 col-sm-6">
                  <div className="card">
                    <div className="card-body d-flex align-items-center">
                      <span className="avatar bg-secondary me-2">
                        <i className="ti ti-building-community fs-20" />
                      </span>
                      <div>
                        <p className="mb-1">Companies</p>
                        <h6 className="fw-semibold fs-16 mb-0">30</h6>
                      </div>
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                </div>{" "}
                {/* end col */}
                <div className="col-lg-3 col-sm-6">
                  <div className="card">
                    <div className="card-body d-flex align-items-center">
                      <span className="avatar bg-orange me-2">
                        <i className="ti ti-calendar-star fs-20" />
                      </span>
                      <div>
                        <p className="mb-1">Leaves</p>
                        <h6 className="fw-semibold fs-16 mb-0">05</h6>
                      </div>
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                </div>{" "}
                {/* end col */}
                <div className="col-lg-3 col-sm-6">
                  <div className="card">
                    <div className="card-body d-flex align-items-center">
                      <span className="avatar bg-success me-2">
                        <i className="ti ti-user-dollar fs-20" />
                      </span>
                      <div>
                        <p className="mb-1">Salary</p>
                        <h6 className="fw-semibold fs-16 mb-0">$5.8M</h6>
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
                <div className="col-lg-5 d-flex">
                  <div className="card flex-fill">
                    <div className="card-header d-flex align-items-center justify-content-between">
                      <h6 className="mb-0 fw-bold">Today</h6>
                      <Link
                        to="#"
                        className="btn btn-sm btn-icon btn-outline-white border-0"
                      >
                        <i className="ti ti-refresh" />
                      </Link>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body">
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-sm bg-soft-primary rounded-circle text-primary flex-shrink-0 me-2">
                            <i className="ti ti-cake fs-16" />
                          </span>
                          <p className="mb-0">Daniel Martinz’s Birthday</p>
                        </div>
                        <span className="avatar avatar-sm avatar-rounded">
                          <ImageWithBasePath
                            src="assets/img/employees/employee-10.jpg"
                            alt=""
                          />
                        </span>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-sm bg-soft-primary rounded-circle text-primary flex-shrink-0 me-2">
                            <i className="ti ti-cake fs-16" />
                          </span>
                          <p className="mb-0">Amelia Curr’s Birthday</p>
                        </div>
                        <span className="avatar avatar-sm avatar-rounded">
                          <ImageWithBasePath
                            src="assets/img/employees/employee-09.jpg"
                            alt=""
                          />
                        </span>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-sm bg-soft-primary rounded-circle text-primary flex-shrink-0 me-2">
                            <i className="ti ti-cake fs-16" />
                          </span>
                          <p className="mb-0">Emma Lewis’s Birthday</p>
                        </div>
                        <span className="avatar avatar-sm avatar-rounded">
                          <ImageWithBasePath
                            src="assets/img/employees/employee-08.jpg"
                            alt=""
                          />
                        </span>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-sm bg-soft-secondary rounded-circle text-secondary flex-shrink-0 me-2">
                            <i className="ti ti-calendar-star fs-16" />
                          </span>
                          <p className="mb-0">
                            Madison Andrew is off sick today
                          </p>
                        </div>
                        <span className="avatar avatar-sm avatar-rounded">
                          <ImageWithBasePath
                            src="assets/img/managers/manager-09.jpg"
                            alt=""
                          />
                        </span>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-sm bg-soft-secondary rounded-circle text-secondary flex-shrink-0 me-2">
                            <i className="ti ti-calendar-star fs-16" />
                          </span>
                          <p className="mb-0">
                            Victoria Celestie is off sick today
                          </p>
                        </div>
                        <span className="avatar avatar-sm avatar-rounded">
                          <ImageWithBasePath
                            src="assets/img/managers/manager-10.jpg"
                            alt=""
                          />
                        </span>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-sm bg-soft-secondary rounded-circle text-secondary flex-shrink-0 me-2">
                            <i className="ti ti-calendar-star fs-16" />
                          </span>
                          <p className="mb-0">
                            Daniel Patrick is off sick today
                          </p>
                        </div>
                        <span className="avatar avatar-sm avatar-rounded">
                          <ImageWithBasePath
                            src="assets/img/managers/manager-03.jpg"
                            alt=""
                          />
                        </span>
                      </div>
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-sm bg-soft-secondary rounded-circle text-secondary flex-shrink-0 me-2">
                            <i className="ti ti-calendar-star fs-16" />
                          </span>
                          <p className="mb-0">
                            Jessica Renee is off sick today
                          </p>
                        </div>
                        <span className="avatar avatar-sm avatar-rounded">
                          <ImageWithBasePath
                            src="assets/img/managers/manager-06.jpg"
                            alt=""
                          />
                        </span>
                      </div>
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                </div>{" "}
                {/* end col */}
                <div className="col-lg-7 d-flex">
                  <div className="card shadow flex-fill">
                    <div className="card-header d-flex align-items-center justify-content-between">
                      <h6 className="fw-bold mb-0">Team Leads</h6>
                      <Link
                        to={all_routes.manageTeamLead}
                        className="btn btn-sm btn-outline-white"
                      >
                        Manage Team
                      </Link>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body">
                      <div className="table-responsive">
                        <table className="table table-nowrap border">
                          <thead>
                            <tr>
                              <th>Lead Name</th>
                              <th>Team</th>
                              <th>Email</th>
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
                                      src="assets/img/employees/employee-03.jpg"
                                      alt="img"
                                    />
                                  </Link>
                                  <div className="ms-2">
                                    <h6 className="fs-14 mb-0">
                                      <Link to={all_routes.employeeDetails}>
                                        Braun Kelton
                                      </Link>
                                    </h6>
                                  </div>
                                </div>
                              </td>
                              <td>
                                <span className="badge badge-md badge-soft-primary">
                                  PHP
                                </span>
                              </td>
                              <td>braun@example.com</td>
                            </tr>
                            <tr>
                              <td>
                                <div className="d-flex align-items-center">
                                  <Link
                                    to={all_routes.employeeDetails}
                                    className="avatar avatar-sm avatar-rounded"
                                  >
                                    <ImageWithBasePath
                                      src="assets/img/employees/employee-06.jpg"
                                      alt="img"
                                    />
                                  </Link>
                                  <div className="ms-2">
                                    <h6 className="fs-14 mb-0">
                                      <Link to={all_routes.employeeDetails}>
                                        Sarah Michelle
                                      </Link>
                                    </h6>
                                  </div>
                                </div>
                              </td>
                              <td>
                                <span className="badge badge-md badge-soft-pink">
                                  IOS
                                </span>
                              </td>
                              <td>sarah@example.com</td>
                            </tr>
                            <tr>
                              <td>
                                <div className="d-flex align-items-center">
                                  <Link
                                    to={all_routes.employeeDetails}
                                    className="avatar avatar-sm avatar-rounded"
                                  >
                                    <ImageWithBasePath
                                      src="assets/img/managers/manager-07.jpg"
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
                              <td>
                                <span className="badge badge-md badge-soft-orange">
                                  HTML
                                </span>
                              </td>
                              <td>daniel@example.com</td>
                            </tr>
                            <tr>
                              <td>
                                <div className="d-flex align-items-center">
                                  <Link
                                    to="#"
                                    className="avatar avatar-sm avatar-rounded"
                                  >
                                    <ImageWithBasePath
                                      src="assets/img/employees/employee-08.jpg"
                                      alt="img"
                                    />
                                  </Link>
                                  <div className="ms-2">
                                    <h6 className="fs-14 mb-0">
                                      <Link to="#">Emily Clark</Link>
                                    </h6>
                                  </div>
                                </div>
                              </td>
                              <td>
                                <span className="badge badge-md badge-soft-success">
                                  UI/UX
                                </span>
                              </td>
                              <td>emily@example.com</td>
                            </tr>
                            <tr>
                              <td>
                                <div className="d-flex align-items-center">
                                  <Link
                                    to={all_routes.employeeDetails}
                                    className="avatar avatar-sm avatar-rounded"
                                  >
                                    <ImageWithBasePath
                                      src="assets/img/managers/manager-05.jpg"
                                      alt="img"
                                    />
                                  </Link>
                                  <div className="ms-2">
                                    <h6 className="fs-14 mb-0">
                                      <Link to={all_routes.employeeDetails}>
                                        Ryan Christopher
                                      </Link>
                                    </h6>
                                  </div>
                                </div>
                              </td>
                              <td>
                                <span className="badge badge-md badge-soft-info">
                                  React
                                </span>
                              </td>
                              <td>ryan@example.com</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                </div>
                {/* end col */}
              </div>
              {/* end row */}
              {/* start row */}
              <div className="row">
                <div className="col-xl-5 d-flex">
                  <div className="card shadow flex-fill">
                    <div className="card-header d-flex align-items-center justify-content-between">
                      <h6 className="fw-bold mb-0">Recent Activities</h6>
                      <Link
                        to="#"
                        className="btn btn-sm btn-icon btn-outline-white border-0"
                      >
                        <i className="ti ti-refresh" />
                      </Link>
                    </div>{" "}
                    {/* end card header */}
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
                <div className="col-xl-7 d-flex">
                  <div className="card shadow flex-fill">
                    <div className="card-header d-flex align-items-center justify-content-between">
                      <h6 className="fw-bold mb-0">Upcoming Leaves</h6>
                      <Link
                        to={all_routes.leaves}
                        className="btn btn-sm btn-outline-white"
                      >
                        Manage Leave
                      </Link>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body">
                      <div className="table-responsive">
                        <table className="table table-nowrap border">
                          <thead>
                            <tr>
                              <th>Employee</th>
                              <th>Date</th>
                              <th>Type</th>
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
                              <td>
                                <span className="badge badge-soft-teal">
                                  Sick Leave
                                </span>
                              </td>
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
                              <td>
                                <span className="badge badge-soft-info">
                                  Casual Leave
                                </span>
                              </td>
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
                              <td>
                                <span className="badge badge-soft-orange">
                                  Annual Leave
                                </span>
                              </td>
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
                              <td>
                                <span className="badge badge-soft-teal">
                                  Sick Leave
                                </span>
                              </td>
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
                              <td>
                                <span className="badge badge-soft-info">
                                  Casual Leave
                                </span>
                              </td>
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
    </>
  );
};

export default EmployeeDashboard4;
