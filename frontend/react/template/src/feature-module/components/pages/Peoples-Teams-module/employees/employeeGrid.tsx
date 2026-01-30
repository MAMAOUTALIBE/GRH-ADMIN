import { Link } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import Footer from "../../../../../core/common/footer/footer";
import { all_routes } from "../../../../routes/all_routes";
import EmployeeAvatar from "../../../../../core/common/employee-avatar";
import { listEmployees } from "../../../../../core/services/employees.service";

const EmployeeGrid = () => {
  const [employees, setEmployees] = useState<any[]>([]);
  const [searchText, setSearchText] = useState<string>("");

  useEffect(() => {
    listEmployees()
      .then((result) => {
        setEmployees(result);
      })
      .catch((error) => {
        console.error("Unable to fetch employees", error);
      });
  }, []);

  const filteredEmployees = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    return employees.filter((employee) => {
      if (!query) return true;
      return (
        (employee.full_name || "").toLowerCase().includes(query) ||
        (employee.matricule || "").toLowerCase().includes(query)
      );
    });
  }, [employees, searchText]);

  return (
    <>
      <div className="page-wrapper">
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
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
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
            {filteredEmployees.map((employee, index) => (
              <div className="col-xl-4 col-sm-6" key={employee.id || index}>
                <div className="card rounded-4 shadow">
                  <div className="card-body">
                    <div className="bg-primary-geadient rounded-top-4 text-center mb-4">
                      <div className="avatar avatar-rounded grid-img">
                        <Link to={`${all_routes.employeeDetails}?id=${employee.id}`}>
                          <EmployeeAvatar
                            photoUrl={employee.photo}
                            name={employee.full_name}
                            width={80}
                            height={80}
                            className="avatar-rounded"
                          />
                        </Link>
                      </div>
                    </div>
                    <div className="text-center mb-3 pt-3">
                      <h6 className="fw-bold mb-1">
                        <Link to={`${all_routes.employeeDetails}?id=${employee.id}`}>
                          {employee.full_name || "—"}
                        </Link>
                      </h6>
                      <p className="mb-0">
                        <i className="ti ti-mail text-dark me-1" />
                        {employee.email || "—"}
                      </p>
                    </div>
                    <div className="d-flex align-items-center justify-content-between">
                      <div>
                        <h6 className="fw-semibold mb-1 fs-14">Team</h6>
                        <span className="fs-13">{employee.team || "—"}</span>
                      </div>
                      <div>
                        <h6 className="fw-semibold mb-1 fs-14">Position</h6>
                        <span className="fs-13">{employee.job_title || "—"}</span>
                      </div>
                      <div>
                        <h6 className="fw-semibold mb-1 fs-14">Phone</h6>
                        <span className="fs-13">{employee.phone || "—"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {filteredEmployees.length === 0 && (
              <div className="col-12 text-center py-5">
                <p className="text-muted">No employees found.</p>
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default EmployeeGrid;
