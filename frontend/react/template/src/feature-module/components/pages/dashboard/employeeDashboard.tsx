import { Link } from "react-router";
import ImageWithBasePath from "../../../../core/imageWithBasePath";
import CircleChart1 from "../../../../core/common/chart/circleChart1";
import CircleChart2 from "../../../../core/common/chart/circleChart2";
import CircleChart3 from "../../../../core/common/chart/circleChart3";
import CircleChart7 from "../../../../core/common/chart/circleChart7";
import PolarAreaChart from "../../../../core/common/chart/polarAreaChart";
import ApplicationsChart from "../../../../core/common/chart/applicationsChart";
import { all_routes } from "../../../routes/all_routes";

const EmployeeDashboard = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content pb-0">
          {/* start row */}
          <div className="row">
            <div className="col-lg-8 col-xl-9">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                    <nav aria-label="breadcrumb">
                      <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                        <li className="breadcrumb-item d-flex align-items-center">
                          <Link to={all_routes.dashboard}>Home</Link>
                        </li>
                        <li
                          className="breadcrumb-item fw-medium active"
                          aria-current="page"
                        >
                          Dashboard
                        </li>
                      </ol>
                    </nav>
                    <h5 className="fw-bold mb-0">Employee Dashboard</h5>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
              {/* start row */}
              <div className="row">
                <div className="col-md-6 col-xl-3 d-flex">
                  <div className="card flex-fill">
                    <div className="card-body">
                      <div className="d-flex align-items-center justify-content-between">
                        <div>
                          <div className="avatar avtar-lg bg-teal mb-2">
                            <ImageWithBasePath
                              src="assets/img/icons/dashboard-card-icon-01.svg"
                              className="w-auto h-auto"
                              alt="Icon"
                            />
                          </div>
                          <h6 className="fs-14 fw-semibold mb-0">Employees</h6>
                        </div>
                        <div id="circle_chart_1">
                          <CircleChart1 />
                        </div>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                  {/* end card */}
                </div>
                {/* end col */}
                <div className="col-md-6 col-xl-3 d-flex">
                  <div className="card flex-fill">
                    <div className="card-body">
                      <div className="d-flex align-items-center justify-content-between">
                        <div>
                          <div className="avatar avtar-lg bg-warning mb-2">
                            <ImageWithBasePath
                              src="assets/img/icons/dashboard-card-icon-01.svg"
                              className="w-auto h-auto"
                              alt="Icon"
                            />
                          </div>
                          <h6 className="fs-14 fw-semibold mb-0">Companies</h6>
                        </div>
                        <div id="circle_chart_2">
                          <CircleChart2 />
                        </div>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                  {/* end card */}
                </div>
                {/* end col */}
                <div className="col-md-6 col-xl-3 d-flex">
                  <div className="card flex-fill">
                    <div className="card-body">
                      <div className="d-flex align-items-center justify-content-between">
                        <div>
                          <div className="avatar avtar-lg bg-orange mb-2">
                            <ImageWithBasePath
                              src="assets/img/icons/dashboard-card-icon-01.svg"
                              className="w-auto h-auto"
                              alt="Icon"
                            />
                          </div>
                          <h6 className="fs-14 fw-semibold mb-0">Leaves</h6>
                        </div>
                        <div id="circle_chart_3">
                          <CircleChart3 />
                        </div>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                  {/* end card */}
                </div>
                {/* end col */}
                <div className="col-md-6 col-xl-3 d-flex">
                  <div className="card flex-fill">
                    <div className="card-body">
                      <div className="d-flex align-items-center justify-content-between">
                        <div>
                          <div className="avatar avtar-lg bg-teal mb-2">
                            <ImageWithBasePath
                              src="assets/img/icons/dashboard-card-icon-01.svg"
                              className="w-auto h-auto"
                              alt="Icon"
                            />
                          </div>
                          <h6 className="fs-14 fw-semibold mb-0">Salary</h6>
                        </div>
                        <div id="circle_chart_7">
                          <CircleChart7 />
                        </div>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                  {/* end card */}
                </div>
                {/* end col */}
              </div>
              {/* end row */}
              {/* start row */}
              <div className="row">
                <div className="col-xl-6 d-flex">
                  <div className="card flex-fill">
                    <div className="card-header">
                      <h5 className="fw-bold mb-0">Total Employees</h5>
                    </div>
                    <div className="card-body">
                      <div className="d-flex justify-content-center">
                        <div id="polarchart">
                          <PolarAreaChart />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-6">
                          <h6 className="fs-14 mb-3">
                            <i className="ti ti-square-filled text-indigo me-1" />
                            Design
                          </h6>
                          <h6 className="fs-14 mb-0">
                            <i className="ti ti-square-filled text-warning me-1" />
                            Development
                          </h6>
                        </div>
                        <div className="col-6">
                          <h6 className="fs-14 mb-3">
                            <i className="ti ti-square-filled text-success me-1" />
                            Business
                          </h6>
                          <h6 className="fs-14 mb-0">
                            <i className="ti ti-square-filled text-orange me-1" />
                            Testing
                          </h6>
                        </div>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                  {/* end card */}
                </div>
                {/* end col */}
                <div className="col-xl-6 d-flex">
                  <div className="card flex-fill">
                    <div className="card-header">
                      <h5 className="fw-bold mb-0">Total Applications</h5>
                    </div>
                    <div className="card-body">
                      <div className="mb-2">
                        <div id="applications_chart">
                          <ApplicationsChart />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-6">
                          <div className="d-flex align-items-center justify-content-between mb-3">
                            <h6 className="fs-14 mb-0">
                              <i className="ti ti-square-filled text-indigo me-1" />
                              Total
                            </h6>
                            <div className="d-flex">
                              <span className="span-divider me-3">5358</span>
                              <span>44%</span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <h6 className="fs-14 mb-0">
                              <i className="ti ti-square-filled text-warning me-1" />
                              Shortlisted
                            </h6>
                            <div className="d-flex">
                              <span className="span-divider me-3">857</span>
                              <span>16%</span>
                            </div>
                          </div>
                        </div>
                        <div className="col-6">
                          <div className="d-flex align-items-center justify-content-between mb-3">
                            <h6 className="fs-14 mb-0">
                              <i className="ti ti-square-filled text-success me-1" />
                              Selected{" "}
                            </h6>
                            <div className="d-flex">
                              <span className="span-divider me-3">1714</span>
                              <span>32%</span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <h6 className="fs-14 mb-0">
                              <i className="ti ti-square-filled text-orange me-1" />
                              Rejected
                            </h6>
                            <div className="d-flex">
                              <span className="span-divider me-3">428</span>
                              <span>08%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                  {/* end card */}
                </div>
                {/* end col */}
              </div>
              {/* end row */}
              {/* start row */}
              <div className="row">
                <div className="col-xl-6 d-flex">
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
                                <span className="badge badge-md badge-soft-teal">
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
                                <span className="badge badge-md badge-soft-primary">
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
                                <span className="badge badge-md badge-soft-orange">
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
                                <span className="badge badge-md badge-soft-teal">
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
                                <span className="badge badge-md badge-soft-primary">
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
                </div>
                {/* end col */}
                <div className="col-xl-6 d-flex">
                  <div className="card shadow flex-fill">
                    <div className="card-header d-flex align-items-center justify-content-between">
                      <h6 className="mb-0 fw-bold">Today</h6>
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
                    </div>
                  </div>
                </div>
                {/* end col */}
              </div>
              {/* end row */}
            </div>
            {/* end col */}
            <div className="col-lg-4 col-xl-3">
              <div className="card">
                <div className="card-body">
                  <div className="index-profile text-center">
                    <ImageWithBasePath
                      src="assets/img/users/user-05.jpg"
                      alt="img"
                      className="avatar avatar-xxl rounded-circle shadow"
                    />
                    <div className="text-center mb-0">
                      <h5 className="fw-bold mb-1">Welcome Adrian</h5>
                      <p className="mb-0">17 Apr 2025</p>
                    </div>
                  </div>
                  <div className="index-profile-links">
                    <Link
                      to={all_routes.dashboard}
                      className="dashboard-toggle"
                    >
                      Admin Dashboard
                    </Link>
                    <Link
                      to={all_routes.employeeDashboard}
                      className="dashboard-toggle active"
                    >
                      Employee Dashboard
                    </Link>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="card-header d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                  <h6 className="mb-0 fw-bold">Team Leads</h6>
                  <Link
                    to={all_routes.manageTeamLead}
                    className="btn btn-sm btn-outline-white"
                  >
                    Manage Team
                  </Link>
                </div>
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-nowrap border">
                      <thead>
                        <tr>
                          <th>Team Lead</th>
                          <th>Team</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.employeeDetails}
                                className="avatar avatar-sm"
                              >
                                <ImageWithBasePath
                                  src="assets/img/managers/manager-01.jpg"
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
                            <span className="badge badge-soft-secondary">
                              Design
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.employeeDetails}
                                className="avatar avatar-sm"
                              >
                                <ImageWithBasePath
                                  src="assets/img/managers/manager-02.jpg"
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
                            <span className="badge badge-soft-primary">
                              IOS
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.employeeDetails}
                                className="avatar avatar-sm"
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
                          <td>
                            <span className="badge badge-soft-success">
                              Android
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.employeeDetails}
                                className="avatar avatar-sm"
                              >
                                <ImageWithBasePath
                                  src="assets/img/managers/manager-04.jpg"
                                  alt="img"
                                />
                              </Link>
                              <div className="ms-2">
                                <h6 className="fs-14 mb-0">
                                  <Link to={all_routes.employeeDetails}>
                                    Emily Lauren
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="badge badge-soft-danger">
                              Testing
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.employeeDetails}
                                className="avatar avatar-sm"
                              >
                                <ImageWithBasePath
                                  src="assets/img/managers/manager-06.jpg"
                                  alt="img"
                                />
                              </Link>
                              <div className="ms-2">
                                <h6 className="fs-14 mb-0">
                                  <Link to={all_routes.employeeDetails}>
                                    Jessica Renee
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="badge badge-soft-info">PHP</span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.employeeDetails}
                                className="avatar avatar-sm"
                              >
                                <ImageWithBasePath
                                  src="assets/img/managers/manager-07.jpg"
                                  alt="img"
                                />
                              </Link>
                              <div className="ms-2">
                                <h6 className="fs-14 mb-0">
                                  <Link to={all_routes.employeeDetails}>
                                    Michael Johnson
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="badge badge-soft-success">
                              UI/UX
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.employeeDetails}
                                className="avatar avatar-sm"
                              >
                                <ImageWithBasePath
                                  src="assets/img/managers/manager-08.jpg"
                                  alt="img"
                                />
                              </Link>
                              <div className="ms-2">
                                <h6 className="fs-14 mb-0">
                                  <Link to={all_routes.employeeDetails}>
                                    Abigail Harper
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="badge badge-soft-orange">
                              HTML
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.employeeDetails}
                                className="avatar avatar-sm"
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
                          <td>
                            <span className="badge badge-soft-success">
                              UI/UX
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.employeeDetails}
                                className="avatar avatar-sm"
                              >
                                <ImageWithBasePath
                                  src="assets/img/managers/manager-10.jpg"
                                  alt="img"
                                />
                              </Link>
                              <div className="ms-2">
                                <h6 className="fs-14 mb-0">
                                  <Link to={all_routes.employeeDetails}>
                                    Victoria Celestie
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="badge badge-soft-orange">
                              HTML
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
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

export default EmployeeDashboard;
