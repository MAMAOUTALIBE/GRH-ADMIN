import { Link } from "react-router";

import ImageWithBasePath from "../../../../../core/imageWithBasePath";
import { all_routes } from "../../../../routes/all_routes";

const Notifications = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* Page Header */}
          <div className="d-flex align-items-center justify-content-between gap-2 mb-3 flex-wrap">
            <div className="breadcrumb-arrow">
              <h5 className="fw-bold">Notifications</h5>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                  <li className="breadcrumb-item d-flex align-items-center">
                    <Link to={all_routes.dashboard}>
                      <i className="ti ti-home me-1" />
                      Home
                    </Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Notifications
                  </li>
                </ol>
              </nav>
            </div>
            <div className="gap-2 d-flex align-items-center flex-wrap">
              <Link
                to="#"
                className="btn btn-icon btn-light"
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                aria-label="Refresh"
                data-bs-original-title="Refresh"
              >
                <i className="ti ti-refresh" />
              </Link>
            </div>
          </div>
          {/* End Page Header */}
          {/* card start */}
          <div className="card mb-0">
            <div className="card-header d-flex align-items-center flex-wrap gap-2 justify-content-between">
              <h6 className="d-inline-flex align-items-center mb-0">
                Total Notifications{" "}
                <span className="badge bg-danger ms-2">658</span>
              </h6>
              <div className="d-flex align-items-center gap-2 flex-wrap">
                <Link to="#" className="btn btn-light">
                  <i className="ti ti-checks me-1" />
                  Mark all as read
                </Link>
                <Link to="#" className="btn btn-danger">
                  <i className="ti ti-trash me-1" />
                  Delete All
                </Link>
              </div>
            </div>
            <div className="card-body">
              <div className="card notication-card">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.employeeDetails}
                        className="avatar flex-shrink-0"
                      >
                        <ImageWithBasePath
                          src="./assets/img/users/user-07.jpg"
                          alt="img"
                          className="rounded-circle"
                        />
                      </Link>
                      <div className="ms-2">
                        <div>
                          <p className="mb-1">
                            <Link
                              to={all_routes.employeeDetails}
                              className="fw-medium"
                            >
                              Daniel Martinz
                            </Link>{" "}
                            requested Sick Leave from{" "}
                            <span className="text-dark fw-medium">
                              May 28 2025
                            </span>{" "}
                            to{" "}
                            <span className="text-dark fw-medium">
                              {" "}
                              May 29 2025
                            </span>
                          </p>
                          <p className="fs-12 mb-0 d-inline-flex align-items-center">
                            <i className="ti ti-clock me-1" /> 4 min ago
                            <span className="ms-2">
                              <i className="ti ti-point-filled text-danger fs-16 lh-sm" />
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="noti-btn">
                      <Link
                        to="#"
                        className="btn btn-danger d-inline-flex align-items-center"
                      >
                        <i className="ti ti-trash me-1" />
                        Delete
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card notication-card">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.employeeDetails}
                        className="avatar flex-shrink-0"
                      >
                        <ImageWithBasePath
                          src="./assets/img/users/user-02.jpg"
                          alt="img"
                          className="rounded-circle"
                        />
                      </Link>
                      <div className="ms-2">
                        <div>
                          <p className="mb-1">
                            Leave for{" "}
                            <Link
                              to={all_routes.employeeDetails}
                              className="fw-medium"
                            >
                              Emily Clark
                            </Link>{" "}
                            <span className="text-dark fw-medium">
                              (May 26 2025)
                            </span>{" "}
                            has been approved.
                          </p>
                          <p className="fs-12 mb-0 d-inline-flex align-items-center">
                            <i className="ti ti-clock me-1" /> 15 min ago
                            <span className="ms-2">
                              <i className="ti ti-point-filled text-danger fs-16 lh-sm" />
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="noti-btn">
                      <Link
                        to="#"
                        className="btn btn-danger d-inline-flex align-items-center"
                      >
                        <i className="ti ti-trash me-1" />
                        Delete
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card notication-card">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.employeeDetails}
                        className="avatar flex-shrink-0"
                      >
                        <ImageWithBasePath
                          src="./assets/img/users/user-04.jpg"
                          alt="img"
                          className="rounded-circle"
                        />
                      </Link>
                      <div className="ms-2">
                        <div>
                          <p className="mb-1">
                            Leave request from{" "}
                            <Link
                              to={all_routes.employeeDetails}
                              className="fw-medium"
                            >
                              David Anderson
                            </Link>{" "}
                            <span className="text-dark fw-medium">
                              (May 30 2025)
                            </span>{" "}
                            has been rejected.
                          </p>
                          <p className="fs-12 mb-0 d-inline-flex align-items-center">
                            <i className="ti ti-clock me-1" /> 45 Min Ago
                            <span className="ms-2">
                              <i className="ti ti-point-filled text-danger fs-16 lh-sm" />
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="noti-btn">
                      <Link
                        to="#"
                        className="btn btn-danger d-inline-flex align-items-center"
                      >
                        <i className="ti ti-trash me-1" />
                        Delete
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card notication-card mb-0">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.employeeDetails}
                        className="avatar flex-shrink-0"
                      >
                        <ImageWithBasePath
                          src="./assets/img/users/user-24.jpg"
                          alt="img"
                          className="rounded-circle"
                        />
                      </Link>
                      <div className="ms-2">
                        <div>
                          <p className="mb-1">
                            <Link
                              to={all_routes.employeeDetails}
                              className="fw-medium"
                            >
                              Ann McClure
                            </Link>{" "}
                            cancelled her appointment scheduled for{" "}
                            <span className="text-dark fw-medium">
                              February 5, 2024
                            </span>
                          </p>
                          <p className="fs-12 mb-0 d-inline-flex align-items-center">
                            <i className="ti ti-clock me-1" /> 58 Min Ago
                            <span className="ms-2">
                              <i className="ti ti-point-filled text-danger fs-16 lh-sm" />
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="noti-btn">
                      <Link
                        to="#"
                        className="btn btn-danger d-inline-flex align-items-center"
                      >
                        <i className="ti ti-trash me-1" />
                        Delete
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* card start */}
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
              <p className="mb-3">Are you sure want to delete employee?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white w-100 me-2"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link
                  to={all_routes.employees}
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
  );
};

export default Notifications;
