import { Link } from "react-router";
import { all_routes } from "../../../../routes/all_routes";
import ImageWithBasePath from "../../../../../core/imageWithBasePath";

const ManageTimeOffApprover = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* start row */}
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <h6 className="mb-3 fs-14">
                <Link to={all_routes.manage}>
                  <i className="ti ti-arrow-left me-1" />
                  Manage
                </Link>
              </h6>
              <div className="card rounded-0">
                <div className="card-header">
                  {/* start row */}
                  <div className="row align-items-center gy-3">
                    <div className="col-sm-4">
                      <div>
                        <h6 className="mb-0 fw-bold">Role</h6>
                      </div>
                    </div>{" "}
                    {/* end col */}
                    <div className="col-sm-4">
                      <div>
                        <h6 className="mb-0 fw-bold">Total Members</h6>
                      </div>
                    </div>{" "}
                    {/* end col */}
                    <div className="col-sm-4">
                      <div>
                        <h6 className="mb-0 fw-bold">Members</h6>
                      </div>
                    </div>{" "}
                    {/* end col */}
                  </div>
                  {/* end row */}
                </div>{" "}
                {/* end card header */}
                <div className="card-body">
                  {/* start row */}
                  <div className="row align-items-center gy-3">
                    <div className="col-sm-4">
                      <div>
                        <h6 className="mb-0 fs-14">Time Off Approver</h6>
                      </div>
                    </div>{" "}
                    {/* end col */}
                    <div className="col-sm-4">
                      <div>
                        <p className="mb-0">10</p>
                      </div>
                    </div>{" "}
                    {/* end col */}
                    <div className="col-sm-4">
                      <div className="avatar-list-stacked">
                        <span className="avatar avatar-sm avatar-rounded">
                          <ImageWithBasePath
                            src="assets/img/employees/employee-08.jpg"
                            alt="img"
                          />
                        </span>
                        <span className="avatar avatar-sm avatar-rounded">
                          <ImageWithBasePath
                            src="assets/img/employees/employee-06.jpg"
                            alt="img"
                          />
                        </span>
                        <span className="avatar avatar-sm avatar-rounded">
                          <ImageWithBasePath
                            src="assets/img/employees/employee-03.jpg"
                            alt="img"
                          />
                        </span>
                        <span className="avatar avatar-sm avatar-rounded">
                          <ImageWithBasePath
                            src="assets/img/employees/employee-02.jpg"
                            alt="img"
                          />
                        </span>
                        <Link
                          className="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
                          to="#"
                        >
                          +6
                        </Link>
                      </div>
                    </div>{" "}
                    {/* end col */}
                  </div>
                  {/* end row */}
                </div>
              </div>
              <div
                className="d-flex align-items-center flex-wrap row-gap-2 mb-3 pb-1 nav-tab-dark"
                role="tablist"
              >
                <Link
                  to="#nav_tab_1"
                  className="btn btn-sm btn-light border fs-14 active"
                  data-bs-toggle="tab"
                  role="tab"
                >
                  Manage Time Off
                </Link>
              </div>
              <div className="tab-content">
                <div
                  className="tab-pane show active"
                  id="nav_tab_1"
                  role="tabpanel"
                >
                  <div className="card mb-0">
                    <div className="card-header">
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="flex-grow-1">
                          <h6 className="mb-0 fw-bold">Description</h6>
                        </div>
                        <div className="d-flex align-items-center">
                          <h6 className="mb-0 fw-bold">Allow?</h6>
                        </div>
                      </div>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body">
                      <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                        <div className="flex-grow-1">
                          <h6 className="fs-14 fw-semibold mb-1">
                            Approve or Deny Time Off
                          </h6>
                          <p className="mb-0 fs-13">
                            Manage time off requests for anyone in their team.
                          </p>
                        </div>
                        <div className="d-flex align-items-center">
                          <div className="form-check form-switch custom-form-switch">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                        <div className="flex-grow-1">
                          <h6 className="fs-14 fw-semibold mb-1">
                            Book Time Off Behalf
                          </h6>
                          <p className="mb-0 fs-13">
                            Book time off for anyone in their team
                          </p>
                        </div>
                        <div className="d-flex align-items-center">
                          <div className="form-check form-switch custom-form-switch">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                        <div className="flex-grow-1">
                          <h6 className="fs-14 fw-semibold mb-1">
                            Manage Allowances
                          </h6>
                          <p className="mb-0 fs-13">
                            Adjust the holiday allowance for people in their
                            team
                          </p>
                        </div>
                        <div className="d-flex align-items-center">
                          <div className="form-check form-switch custom-form-switch">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                        <div className="flex-grow-1">
                          <h6 className="fs-14 fw-semibold mb-1">
                            Manage Time Off settings for The Company
                          </h6>
                          <p className="mb-0 fs-13">
                            Manage custom leave types, roll over, company
                            holidays and restricted days, the company working
                            week, and your company holiday allowance.
                          </p>
                        </div>
                        <div className="d-flex align-items-center">
                          <div className="form-check form-switch custom-form-switch">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
                        </div>
                      </div>
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                </div>
              </div>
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

export default ManageTimeOffApprover;
