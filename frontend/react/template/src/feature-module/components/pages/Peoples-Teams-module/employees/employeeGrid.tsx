import { Link } from "react-router";
import Footer from "../../../../../core/common/footer/footer";
import { all_routes } from "../../../../routes/all_routes";
import ImageWithBasePath from "../../../../../core/imageWithBasePath";

const EmployeeGrid = () => {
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
              <h5 className="fw-bold">Employees</h5>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                  <li className="breadcrumb-item d-flex align-items-center">
                    <Link to={all_routes.dashboard}>
                      <i className="ti ti-home me-1" />
                      Home
                    </Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Employees
                  </li>
                </ol>
              </nav>
            </div>
            <div>
              <Link to={all_routes.addEmployee} className="btn btn-primary">
                <i className="ti ti-circle-plus me-1" />
                New Employee
              </Link>
            </div>
          </div>
          {/* End Page Header */}
          <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
            <div className="input-group w-auto input-group-flat">
              <span className="input-group-text bg-white">
                <i className="ti ti-search" />
              </span>
              <input
                type="text"
                className="form-control form-control-sm bg-white ps-1"
                placeholder="Search"
              />
            </div>
            <div className="d-flex align-items-center">
              <div className="d-flex align-items-center border rounded table-grid me-2">
                <Link to={all_routes.employees} className="btn p-1">
                  <i className="ti ti-list" />
                </Link>
                <Link
                  to={all_routes.employeesGrid}
                  className="btn p-1 btn-primary"
                >
                  <i className="ti ti-layout-grid" />
                </Link>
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
                    <Link to="#" className="dropdown-item rounded-1">
                      Newest
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      Oldest
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      Desending
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      Last Month
                    </Link>
                  </li>
                  <li>
                    <Link to="#" className="dropdown-item rounded-1">
                      Last 7 Days
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-xl-4 col-sm-6">
              <div className="card rounded-4 shadow">
                <div className="card-body">
                  <div className="bg-primary-geadient rounded-top-4 text-center mb-4">
                    <div className="avatar avatar-rounded grid-img">
                      <Link to={all_routes.employeeDetails}>
                        <ImageWithBasePath
                          src="assets/img/employees/employee-01.jpg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                  <div className="text-center mb-3 pt-3">
                    <h6 className="fw-bold mb-1">
                      <Link to={all_routes.employeeDetails}>John Carter</Link>
                    </h6>
                    <p className="mb-0">
                      <i className="ti ti-mail text-dark me-1" />
                      john@example.com
                    </p>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Team</h6>
                      <span className="fs-13">Design</span>
                    </div>
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Postion</h6>
                      <span className="fs-13">Team Lead</span>
                    </div>
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Phone</h6>
                      <span className="fs-13">+1 56598 98956</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-sm-6">
              <div className="card rounded-4 shadow">
                <div className="card-body">
                  <div className="bg-primary-geadient rounded-top-4 text-center mb-4">
                    <div className="avatar avatar-rounded grid-img">
                      <Link to={all_routes.employeeDetails}>
                        <ImageWithBasePath
                          src="assets/img/employees/employee-02.jpg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                  <div className="text-center mb-3 pt-3">
                    <h6 className="fw-bold mb-1">
                      <Link to={all_routes.employeeDetails}>Sophia White</Link>
                    </h6>
                    <p className="mb-0">
                      <i className="ti ti-mail text-dark me-1" />
                      sophia@example.com
                    </p>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Team</h6>
                      <span className="fs-13">Android</span>
                    </div>
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Postion</h6>
                      <span className="fs-13">Team Lead</span>
                    </div>
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Phone</h6>
                      <span className="fs-13">+1 63497 89136</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-sm-6">
              <div className="card rounded-4 shadow">
                <div className="card-body">
                  <div className="bg-primary-geadient rounded-top-4 text-center mb-4">
                    <div className="avatar avatar-rounded grid-img">
                      <Link to={all_routes.employeeDetails}>
                        <ImageWithBasePath
                          src="assets/img/employees/employee-03.jpg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                  <div className="text-center mb-3 pt-3">
                    <h6 className="fw-bold mb-1">
                      <Link to={all_routes.employeeDetails}>
                        Michael Johnson
                      </Link>
                    </h6>
                    <p className="mb-0">
                      <i className="ti ti-mail text-dark me-1" />
                      michael@example.com
                    </p>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Team</h6>
                      <span className="fs-13">Testing</span>
                    </div>
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Postion</h6>
                      <span className="fs-13">Team Lead</span>
                    </div>
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Phone</h6>
                      <span className="fs-13">+1 80175 37982</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-sm-6">
              <div className="card rounded-4 shadow">
                <div className="card-body">
                  <div className="bg-primary-geadient rounded-top-4 text-center mb-4">
                    <div className="avatar avatar-rounded grid-img">
                      <Link to={all_routes.employeeDetails}>
                        <ImageWithBasePath
                          src="assets/img/employees/employee-04.jpg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                  <div className="text-center mb-3 pt-3">
                    <h6 className="fw-bold mb-1">
                      <Link to={all_routes.employeeDetails}>Emily Clark</Link>
                    </h6>
                    <p className="mb-0">
                      <i className="ti ti-mail text-dark me-1" />
                      emily@example.com
                    </p>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Team</h6>
                      <span className="fs-13">Business</span>
                    </div>
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Postion</h6>
                      <span className="fs-13">Team Lead</span>
                    </div>
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Phone</h6>
                      <span className="fs-13">+1 83785 42850</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-sm-6">
              <div className="card rounded-4 shadow">
                <div className="card-body">
                  <div className="bg-primary-geadient rounded-top-4 text-center mb-4">
                    <div className="avatar avatar-rounded grid-img">
                      <Link to={all_routes.employeeDetails}>
                        <ImageWithBasePath
                          src="assets/img/employees/employee-05.jpg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                  <div className="text-center mb-3 pt-3">
                    <h6 className="fw-bold mb-1">
                      <Link to={all_routes.employeeDetails}>
                        David Anderson
                      </Link>
                    </h6>
                    <p className="mb-0">
                      <i className="ti ti-mail text-dark me-1" />
                      david@example.com
                    </p>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Team</h6>
                      <span className="fs-13">IOS</span>
                    </div>
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Postion</h6>
                      <span className="fs-13">Team Lead</span>
                    </div>
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Phone</h6>
                      <span className="fs-13">+1 49385 10796</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-sm-6">
              <div className="card rounded-4 shadow">
                <div className="card-body">
                  <div className="bg-primary-geadient rounded-top-4 text-center mb-4">
                    <div className="avatar avatar-rounded grid-img">
                      <Link to={all_routes.employeeDetails}>
                        <ImageWithBasePath
                          src="assets/img/employees/employee-06.jpg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                  <div className="text-center mb-3 pt-3">
                    <h6 className="fw-bold mb-1">
                      <Link to={all_routes.employeeDetails}>Olivia Haris</Link>
                    </h6>
                    <p className="mb-0">
                      <i className="ti ti-mail text-dark me-1" />
                      olivia@example.com
                    </p>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Team</h6>
                      <span className="fs-13">PHP</span>
                    </div>
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Postion</h6>
                      <span className="fs-13">Team Lead</span>
                    </div>
                    <div>
                      <h6 className="fw-semibold mb-1 fs-14">Phone</h6>
                      <span className="fs-13">+1 79355 18648</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center">
            <Link to="#" className="btn btn-dark">
              <i className="ti ti-loader-3 me-1" />
              Load More
            </Link>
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

export default EmployeeGrid;
