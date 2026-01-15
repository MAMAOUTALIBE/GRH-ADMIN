import { Link } from "react-router";
import ImageWithBasePath from "../../../../core/imageWithBasePath";
import { all_routes } from "../../../routes/all_routes";
import CircleChart2 from "../../../../core/common/chart/circleChart2";
import CircleChart3 from "../../../../core/common/chart/circleChart3";
import CircleChart7 from "../../../../core/common/chart/circleChart7";
import CircleChart4 from "../../../../core/common/chart/circleChart4";
import CircleChart5 from "../../../../core/common/chart/circleChart5";
import CircleChart6 from "../../../../core/common/chart/circleChart6";
import ApplicationsChart from "../../../../core/common/chart/applicationsChart";
import PolarAreaChart from "../../../../core/common/chart/polarAreaChart";
import ChartFemale from "../../../../core/common/chart/chartFemale";
import ChartMale from "../../../../core/common/chart/chartMale";
import TotalSalaryChart from "../../../../core/common/chart/totalSalaryChart";
import CircleChart1 from "../../../../core/common/chart/circleChart1";

const Dashboard = () => {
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
                    <h5 className="fw-bold mb-0">Admin Dashboard</h5>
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
                <div className="col-md-6 col-xl-4 d-flex">
                  <div className="card flex-fill">
                    <div className="card-body">
                      <div className="d-flex align-items-center justify-content-between">
                        <div>
                          <div className="mb-1">
                            <p className="mb-1 text-dark">Total Applications</p>
                            <h6 className="fs-16 fw-semibold mb-1">5,358</h6>
                          </div>
                          <p className="fs-12 text-truncate text-dark mb-0">
                            <span className="text-success me-1">
                              <i className="ti ti-trending-up" />
                            </span>
                            +1.4% from last week
                          </p>
                        </div>
                        <div id="circle_chart_4">
                          <CircleChart4 />
                        </div>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                  {/* end card */}
                </div>
                {/* end col */}
                <div className="col-md-6 col-xl-4 d-flex">
                  <div className="card flex-fill">
                    <div className="card-body">
                      <div className="d-flex align-items-center justify-content-between">
                        <div>
                          <div className="mb-1">
                            <p className="mb-1 text-dark">Total Shortlisted</p>
                            <h6 className="fs-16 fw-semibold mb-1">4,280</h6>
                          </div>
                          <p className="fs-12 text-truncate text-dark mb-0">
                            <span className="text-success me-1">
                              <i className="ti ti-trending-up" />
                            </span>
                            +1.4% from last week
                          </p>
                        </div>
                        <div id="circle_chart_5">
                          <CircleChart5 />
                        </div>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                  {/* end card */}
                </div>
                {/* end col */}
                <div className="col-md-6 col-xl-4 d-flex">
                  <div className="card flex-fill">
                    <div className="card-body">
                      <div className="d-flex align-items-center justify-content-between">
                        <div>
                          <div className="mb-1">
                            <p className="mb-1 text-dark">Total Rejected</p>
                            <h6 className="fs-16 fw-semibold mb-1">1078</h6>
                          </div>
                          <p className="fs-12 text-truncate tex-dark mb-0">
                            <span className="text-success me-1">
                              <i className="ti ti-trending-up" />
                            </span>
                            +1.4% from last week
                          </p>
                        </div>
                        <div id="circle_chart_6">
                          <CircleChart6 />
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
                      <h5 className="fw-bold mb-1">Welcome Admin</h5>
                      <p className="mb-0">17 Apr 2025</p>
                    </div>
                  </div>
                  <div className="index-profile-links">
                    <Link
                      to={all_routes.dashboard}
                      className="dashboard-toggle active"
                    >
                      Admin Dashboard
                    </Link>
                    <Link
                      to={all_routes.employeeDashboard}
                      className="dashboard-toggle"
                    >
                      Employee Dashboard
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            {/* end col */}
          </div>
          {/* end row */}
          {/* start row */}
          <div className="row">
            <div className="col-md-6 col-xl-4 d-flex">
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
            <div className="col-md-6 col-xl-5 d-flex">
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
            <div className="col-md-12 col-xl-3 d-flex">
              <div className="card flex-fill">
                <div className="card-header">
                  <h5 className="fw-bold mb-0">Employee Strucuture</h5>
                </div>
                <div className="card-body">
                  <div className="d-flex d-xl-block align-items-center justify-content-center flex-wrap text-center">
                    <div>
                      <div id="chart_male">
                        <ChartMale />
                      </div>
                      <p className="text-center fw-semibold text-dark mb-0">
                        Male
                      </p>
                    </div>
                    <div>
                      <div id="chart_female">
                        <ChartFemale />
                      </div>
                      <p className="text-center fw-semibold text-dark mb-0">
                        Female
                      </p>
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
            <div className="col-lg-5 d-flex">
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
            </div>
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
                </div>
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
                            <span className="badge badge-md badge-soft-teal">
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
            <div className="col-lg-7 d-flex">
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
            <div className="col-lg-5 d-flex">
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
                      <p className="mb-0">Madison Andrew is off sick today</p>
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
                      <p className="mb-0">Daniel Patrick is off sick today</p>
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
                      <p className="mb-0">Jessica Renee is off sick today</p>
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
            <div className="col-xl-5 d-flex">
              <div className="card shadow flex-fill">
                <div className="card-header d-flex align-items-center justify-content-between">
                  <h6 className="fw-bold mb-0">To Do List</h6>
                  <Link
                    to={all_routes.todoList}
                    className="btn btn-sm btn-outline-white"
                  >
                    View All
                  </Link>
                </div>
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                    <div className="d-flex align-items-center">
                      <input
                        type="checkbox"
                        id="check_1"
                        className="form-check-input me-2"
                        defaultChecked
                      />
                      <label htmlFor="check_1">
                        <span className="d-flex align-items-center mb-1">
                          <span className="fs-14 fw-semibold text-dark text-decoration-line-through me-2">
                            New Employee Intro
                          </span>
                          <span className="badge badge-md badge-soft-danger">
                            High
                          </span>
                        </span>
                        <span className="fs-13 mb-0">
                          Scheduled for 04:00 PM on 18 Apr 2025
                        </span>
                      </label>
                    </div>
                    <Link
                      to="#"
                      className="btn btn-icon btn-sm btn-outline-white"
                      data-bs-toggle="modal"
                      data-bs-target="#delete_modal"
                    >
                      <i className="ti ti-trash" />
                    </Link>
                  </div>
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                    <div className="d-flex align-items-center">
                      <input
                        type="checkbox"
                        id="check_2"
                        className="form-check-input me-2"
                      />
                      <label htmlFor="check_2">
                        <span className="d-flex align-items-center mb-1">
                          <span className="fs-14 fw-semibold text-dark me-2">
                            New Employee Intro
                          </span>
                          <span className="badge badge-md badge-soft-info">
                            Medium
                          </span>
                        </span>
                        <span className="fs-13 mb-0">
                          Scheduled for 04:00 PM on 18 Apr 2025
                        </span>
                      </label>
                    </div>
                    <Link
                      to="#"
                      className="btn btn-icon btn-sm btn-outline-white"
                      data-bs-toggle="modal"
                      data-bs-target="#delete_modal"
                    >
                      <i className="ti ti-trash" />
                    </Link>
                  </div>
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                    <div className="d-flex align-items-center">
                      <input
                        type="checkbox"
                        id="check_3"
                        className="form-check-input me-2"
                      />
                      <label htmlFor="check_3">
                        <span className="d-flex align-items-center mb-1">
                          <span className="fs-14 fw-semibold text-dark me-2">
                            New Employee Intro
                          </span>
                          <span className="badge badge-md badge-soft-success">
                            Low
                          </span>
                        </span>
                        <span className="fs-13 mb-0">
                          Scheduled for 04:00 PM on 18 Apr 2025
                        </span>
                      </label>
                    </div>
                    <Link
                      to="#"
                      className="btn btn-icon btn-sm btn-outline-white"
                      data-bs-toggle="modal"
                      data-bs-target="#delete_modal"
                    >
                      <i className="ti ti-trash" />
                    </Link>
                  </div>
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                    <div className="d-flex align-items-center">
                      <input
                        type="checkbox"
                        id="check_4"
                        className="form-check-input me-2"
                      />
                      <label htmlFor="check_4">
                        <span className="d-flex align-items-center mb-1">
                          <span className="fs-14 fw-semibold text-dark me-2">
                            New Employee Intro
                          </span>
                          <span className="badge badge-md badge-soft-danger">
                            High
                          </span>
                        </span>
                        <span className="fs-13 mb-0">
                          Scheduled for 04:00 PM on 18 Apr 2025
                        </span>
                      </label>
                    </div>
                    <Link
                      to="#"
                      className="btn btn-icon btn-sm btn-outline-white"
                      data-bs-toggle="modal"
                      data-bs-target="#delete_modal"
                    >
                      <i className="ti ti-trash" />
                    </Link>
                  </div>
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <div className="d-flex align-items-center">
                      <input
                        type="checkbox"
                        id="check_5"
                        className="form-check-input me-2"
                      />
                      <label htmlFor="check_5">
                        <span className="d-flex align-items-center mb-1">
                          <span className="fs-14 fw-semibold text-dark me-2">
                            New Employee Intro
                          </span>
                          <span className="badge badge-md badge-soft-info">
                            Medium
                          </span>
                        </span>
                        <span className="fs-13 mb-0">
                          Scheduled for 04:00 PM on 18 Apr 2025
                        </span>
                      </label>
                    </div>
                    <Link
                      to="#"
                      className="btn btn-icon btn-sm btn-outline-white"
                      data-bs-toggle="modal"
                      data-bs-target="#delete_modal"
                    >
                      <i className="ti ti-trash" />
                    </Link>
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>
            {/* end col */}
            <div className="col-xl-7">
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
      <>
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
                <p className="mb-3">Are you sure want to delete todo?</p>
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

export default Dashboard;
