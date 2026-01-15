import { Link } from "react-router";
import { all_routes } from "../../../../routes/all_routes";
import ImageWithBasePath from "../../../../../core/imageWithBasePath";

const ManageAdmin = () => {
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
                        <h6 className="mb-0 fs-14">Admin</h6>
                      </div>
                    </div>{" "}
                    {/* end col */}
                    <div className="col-sm-4">
                      <div>
                        <p className="mb-0">06</p>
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
                          +2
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
                  className="btn btn-sm btn-light border fs-14 active me-2"
                  data-bs-toggle="tab"
                  role="tab"
                >
                  Manage Details
                </Link>
                <Link
                  to="#nav_tab_2"
                  className="btn btn-sm btn-light border fs-14 me-2"
                  data-bs-toggle="tab"
                  role="tab"
                >
                  Manage Time Off
                </Link>
                <Link
                  to="#nav_tab_3"
                  className="btn btn-sm btn-light border fs-14 me-2"
                  data-bs-toggle="tab"
                  role="tab"
                >
                  Manage Saleries
                </Link>
                <Link
                  to="#nav_tab_4"
                  className="btn btn-sm btn-light border fs-14 me-2"
                  data-bs-toggle="tab"
                  role="tab"
                >
                  Manage All
                </Link>
                <Link
                  to="#nav_tab_5"
                  className="btn btn-sm btn-light border fs-14"
                  data-bs-toggle="tab"
                  role="tab"
                >
                  Manage Account Settings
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
                          <h6 className="mb-0 fw-bold me-4">View</h6>
                          <h6 className="mb-0 fw-bold">Manage</h6>
                        </div>
                      </div>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body">
                      <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                        <div className="flex-grow-1">
                          <h6 className="fs-14 fw-semibold mb-1">
                            Basic Information
                          </h6>
                          <p className="mb-0 fs-13">
                            Preferred Name, and birthday
                          </p>
                        </div>
                        <div className="d-flex align-items-center me-4">
                          <div className="form-check form-switch custom-form-switch me-3">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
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
                            Personal Information
                          </h6>
                          <p className="mb-0 fs-13">
                            Nationality, full date of birth, and home address
                          </p>
                        </div>
                        <div className="d-flex align-items-center me-4">
                          <div className="form-check form-switch custom-form-switch me-3">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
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
                            Contact Information
                          </h6>
                          <p className="mb-0 fs-13">Email And Phone Number</p>
                        </div>
                        <div className="d-flex align-items-center me-4">
                          <div className="form-check form-switch custom-form-switch me-3">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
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
                            Login Information
                          </h6>
                          <p className="mb-0 fs-13">Login email</p>
                        </div>
                        <div className="d-flex align-items-center me-4">
                          <div className="form-check form-switch custom-form-switch me-3">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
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
                            Social Media
                          </h6>
                          <p className="mb-0 fs-13">Web Site</p>
                        </div>
                        <div className="d-flex align-items-center me-4">
                          <div className="form-check form-switch custom-form-switch me-3">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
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
                            Company Information
                          </h6>
                          <p className="mb-0 fs-13">Roll and Employment type</p>
                        </div>
                        <div className="d-flex align-items-center me-4">
                          <div className="form-check form-switch custom-form-switch me-3">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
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
                            Working Week
                          </h6>
                          <p className="mb-0 fs-13">
                            View or Manage the days worked
                          </p>
                        </div>
                        <div className="d-flex align-items-center me-4">
                          <div className="form-check form-switch custom-form-switch me-3">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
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
                          <h6 className="fs-14 fw-semibold mb-1">Key Dates</h6>
                          <p className="mb-0 fs-13">
                            Keep track of important occasions for people in your
                            team. Such as start date, probation date, or visa
                            expiration
                          </p>
                        </div>
                        <div className="d-flex align-items-center me-4">
                          <div className="form-check form-switch custom-form-switch me-3">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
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
                            Manage Key Date Types
                          </h6>
                          <p className="mb-0 fs-13">
                            Create and manage all date types that can be applied
                            to anyone in the company.
                          </p>
                        </div>
                        <div className="d-flex align-items-center me-4">
                          <div className="form-check form-switch custom-form-switch me-3">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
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
                <div className="tab-pane" id="nav_tab_2" role="tabpanel">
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
                      <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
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
                      <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                        <div className="flex-grow-1">
                          <h6 className="fs-14 fw-semibold mb-1">
                            Manage Working From Home
                          </h6>
                          <p className="mb-0 fs-13">
                            Create, edit, or delete working from home requests
                            for people in their team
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
                <div className="tab-pane" id="nav_tab_3" role="tabpanel">
                  <div className="card mb-0">
                    <div className="card-header">
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="flex-grow-1">
                          <h6 className="mb-0 fw-bold">Description</h6>
                        </div>
                        <div className="d-flex align-items-center">
                          <h6 className="mb-0 fw-bold me-4">View</h6>
                          <h6 className="mb-0 fw-bold">Manage</h6>
                        </div>
                      </div>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body">
                      <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                        <div className="flex-grow-1">
                          <h6 className="fs-14 fw-semibold mb-1">Salary</h6>
                          <p className="mb-0 fs-13">View or manage salaries</p>
                        </div>
                        <div className="d-flex align-items-center me-4">
                          <div className="form-check form-switch custom-form-switch me-3">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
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
                <div className="tab-pane" id="nav_tab_4" role="tabpanel">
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
                            Invite People To Their Team
                          </h6>
                          <p className="mb-0 fs-13">
                            View or manage future starters at your company that
                            will join their team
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
                            Off Board Everyone Else
                          </h6>
                          <p className="mb-0 fs-13">
                            Archive everyone else and revoke their access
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
                            Manage Roles
                          </h6>
                          <p className="mb-0 fs-13">
                            Edit and assign Roles to anyone in the company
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
                            Create Teams
                          </h6>
                          <p className="mb-0 fs-13">Create new teams</p>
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
                            Edit Team Names
                          </h6>
                          <p className="mb-0 fs-13">Can edit team name</p>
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
                            Edit Team Members
                          </h6>
                          <p className="mb-0 fs-13">
                            Can move people in or out of their team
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
                            Manage Offices
                          </h6>
                          <p className="mb-0 fs-13">
                            Create and edit all offices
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
                <div className="tab-pane" id="nav_tab_5" role="tabpanel">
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
                            Customize The Company Branding
                          </h6>
                          <p className="mb-0 fs-13">
                            Set your company name, logo, mission, and cover
                            photo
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
                            On-boarding Slides
                          </h6>
                          <p className="mb-0 fs-13">
                            Create, edit, and delete the slides shown to new
                            starters when they first join&nbsp;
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
                            Manage All Company Tools
                          </h6>
                          <p className="mb-0 fs-13">
                            Add, update and remove tools from the company tools
                            section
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
                            Slack Integration
                          </h6>
                          <p className="mb-0 fs-13">
                            Manage the Slack integration, including automating
                            slack accounts for new starters, and customizing
                            notifications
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
                            Time Off Calendar Integration
                          </h6>
                          <p className="mb-0 fs-13">
                            Ability to disable the calendar integration for
                            everyone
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
                            Manage Account Subscription
                          </h6>
                          <p className="mb-0 fs-13">
                            Can update card details and see all invoices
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

export default ManageAdmin;
