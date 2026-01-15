import { Link } from "react-router";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../../core/imageWithBasePath";
import CommonSelect from "../../../../core/common/common-select/commonSelect";
import { City, Country, State } from "../../../../core/common/selectOption";

const Settings = () => {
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
              <h5 className="fw-bold">Settings</h5>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                  <li className="breadcrumb-item d-flex align-items-center">
                    <Link to={all_routes.dashboard}>
                      <i className="ti ti-home me-1" />
                      Home
                    </Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Settings
                  </li>
                </ol>
              </nav>
            </div>
          </div>
          {/* End Page Header */}
          <div
            className="d-flex align-items-center flex-wrap nav-tab-dark row-gap-2 mb-3"
            role="tablist"
          >
            <Link
              to="#nav_tab_1"
              className="btn btn-sm btn-light border active fs-14 me-2"
              data-bs-toggle="tab"
              role="tab"
            >
              Profile Settings
            </Link>
            <Link
              to="#nav_tab_2"
              className="btn btn-sm btn-light border fs-14 me-2"
              data-bs-toggle="tab"
              role="tab"
            >
              Company Settings
            </Link>
            <Link
              to="#nav_tab_3"
              className="btn btn-sm btn-light border fs-14 me-2"
              data-bs-toggle="tab"
              role="tab"
            >
              Time Off
            </Link>
          </div>
          <div className="tab-content">
            <div
              className="tab-pane show active"
              id="nav_tab_1"
              role="tabpanel"
            >
              {/* start row */}
              <div className="row">
                <div className="col-lg-12">
                  <div className="card rounded-0 mb-0">
                    <div className="card-header">
                      <h6 className="fw-bold mb-0">Basic Information</h6>
                    </div>{" "}
                    {/* end card header*/}
                    <form>
                      <div className="card-body">
                        <div className="d-flex align-items-center mb-3">
                          <div className="avatar avatar-xxl border border-dashed position-relative me-3 flex-shrink-0 p-2">
                            <div className="d-felx align-items-center">
                              <ImageWithBasePath
                                src="assets/img/users/avatar-2.jpg"
                                className="img-fluid"
                                alt="User Img"
                              />
                            </div>
                            <div className="position-absolute top-0 end-0 m-1">
                              <Link
                                to="#"
                                className="btn btn-soft-danger rounded-pill avatar-badge border-0 fs-12"
                              >
                                <i className="ti ti-trash" />
                              </Link>
                            </div>
                          </div>
                          <div className="d-inline-flex flex-column align-items-start">
                            <div className="drag-upload-btn btn btn-sm btn-primary position-relative mb-2">
                              <i className="ti ti-photo me-1" />
                              Change Image
                              <input
                                type="file"
                                className="form-control image-sign"
                                multiple
                              />
                            </div>
                            <span className="text-dark fs-12">
                              JPG or PNG format, not exceeding 5MB.
                            </span>
                          </div>
                        </div>
                        {/* start row */}
                        <div className="row row-gap-3">
                          <div className="col-lg-6">
                            <div className="mb-0">
                              <label className="form-label">
                                First Name
                                <span className="text-danger ms-1">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-6">
                            <div className="mb-0">
                              <label className="form-label">
                                Last Name
                                <span className="text-danger ms-1">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-6">
                            <div className="mb-0">
                              <label className="form-label">
                                Email Address
                                <span className="text-danger ms-1">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-6">
                            <div className="mb-0">
                              <label className="form-label">
                                Phone Number
                                <span className="text-danger ms-1">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                        <hr />
                        <h6 className="mb-3">Address Information</h6>
                        {/* start row */}
                        <div className="row row-gap-3">
                          <div className="col-lg-6">
                            <div className="mb-0">
                              <label className="form-label">
                                Address Line 1
                                <span className="text-danger ms-1">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-6">
                            <div className="mb-0">
                              <label className="form-label">
                                Address Line 2
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-6">
                            <div className="mb-0">
                              <label className="form-label">
                                Country
                                <span className="text-danger ms-1">*</span>
                              </label>
                              <CommonSelect
                                options={Country}
                                className="select"
                                defaultValue={Country[0]}
                              />
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-6">
                            <div className="mb-0">
                              <label className="form-label">
                                State<span className="text-danger ms-1">*</span>
                              </label>
                              <CommonSelect
                                options={State}
                                className="select"
                                defaultValue={State[0]}
                              />
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-6">
                            <div className="mb-0">
                              <label className="form-label">
                                City<span className="text-danger ms-1">*</span>
                              </label>
                              <CommonSelect
                                options={City}
                                className="select"
                                defaultValue={City[0]}
                              />
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-6">
                            <div className="mb-0">
                              <label className="form-label">
                                Pin Code
                                <span className="text-danger ms-1">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                      </div>{" "}
                      {/* end card body */}
                      <div className="card-footer">
                        <div className="d-flex align-items-center justify-content-end">
                          <button
                            type="button"
                            className="btn btn-outline-white me-2"
                          >
                            Cancel
                          </button>
                          <button type="submit" className="btn btn-primary">
                            Save Changes
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>{" "}
                  {/* end card */}
                </div>{" "}
                {/* end col */}
              </div>
              {/* end row */}
            </div>
            <div className="tab-pane" id="nav_tab_2" role="tabpanel">
              <div className="card rounded-0 mb-0">
                <div className="card-header">
                  <h6 className="fw-bold mb-0">Company Info</h6>
                </div>{" "}
                {/* end card header */}
                <form>
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <div className="avatar avatar-xxl border border-dashed position-relative me-3 flex-shrink-0 p-2">
                        <div className="d-felx align-items-center">
                          <ImageWithBasePath
                            src="assets/img/icons/company-logo.svg"
                            className="img-fluid"
                            alt="User Img"
                          />
                        </div>
                        <div className="position-absolute top-0 end-0 m-1">
                          <Link
                            to="#"
                            className="btn btn-soft-danger rounded-pill avatar-badge border-0 fs-12"
                          >
                            <i className="ti ti-trash" />
                          </Link>
                        </div>
                      </div>
                      <div className="d-inline-flex flex-column align-items-start">
                        <div className="drag-upload-btn btn btn-sm btn-primary position-relative mb-2">
                          <i className="ti ti-photo me-1" />
                          Change Image
                          <input
                            type="file"
                            className="form-control image-sign"
                            multiple
                          />
                        </div>
                        <span className="text-dark fs-12">
                          JPG or PNG format, not exceeding 5MB.
                        </span>
                      </div>
                    </div>
                    {/* start row */}
                    <div className="row row-gap-3">
                      <div className="col-lg-6">
                        <div className="mb-0">
                          <label className="form-label">Company Name</label>
                          <input type="text" className="form-control" />
                        </div>
                      </div>
                      {/* end col */}
                      <div className="col-lg-6">
                        <div className="mb-0">
                          <label className="form-label">Company Url</label>
                          <input type="text" className="form-control" />
                        </div>
                      </div>
                      {/* end col */}
                    </div>
                    {/* end row */}
                  </div>{" "}
                  {/* end card body */}
                  <div className="card-footer">
                    <div className="d-flex align-items-center justify-content-end">
                      <button
                        type="button"
                        className="btn btn-outline-white me-2"
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-primary">
                        Save Changes
                      </button>
                    </div>
                  </div>{" "}
                  {/* end card footer */}
                </form>
              </div>{" "}
              {/* end card */}
            </div>
            <div className="tab-pane" id="nav_tab_3" role="tabpanel">
              {/* start row */}
              <div className="row">
                <div className="col-xl-5">
                  <div className="card rounded-0 mb-xl-0">
                    <div className="card-header d-flex align-items-center justify-content-between">
                      <h6 className="fw-bold mb-0">Basic Information</h6>
                      <Link
                        to="#"
                        className="btn p-1 border-0 btn-outline-white"
                      >
                        <i className="ti ti-edit" />
                      </Link>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body">
                      <div className="row">
                        <div className="col-sm-6">
                          <div className="bg-light p-2 border rounded mb-3">
                            <h6 className="fw-semibold fs-14 mb-1">
                              Allowance
                            </h6>
                            <p className="mb-0 fs-13">25 Days</p>
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="bg-light p-2 border rounded mb-3">
                            <h6 className="fw-semibold fs-14 mb-1">
                              Year Start
                            </h6>
                            <p className="mb-0 fs-13">01 Jan 2025</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-light border rounded d-flex align-items-center justify-content-between p-2 mb-3">
                        <div className="d-flex align-items-center">
                          <span className="btn btn-icon btn-sm bg-white text-dark border flex-shrink-0 me-2">
                            <i className="ti ti-smart-home" />
                          </span>
                          <p className="mb-0 fs-13 text-dark">
                            Working From Home
                          </p>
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
                      <div className="bg-light border rounded p-2">
                        <h6 className="fs-14 fw-semibold">Working Week</h6>
                        <div className="d-flex align-items-center flex-wrap gap-2">
                          <span className="badge badge-soft-success">Mon</span>
                          <span className="badge badge-soft-success">Tue</span>
                          <span className="badge badge-soft-success">Wed</span>
                          <span className="badge badge-soft-success">Thu</span>
                          <span className="badge badge-soft-success">Fri</span>
                          <span className="badge badge-soft-danger">Sat</span>
                          <span className="badge badge-soft-danger">Sun</span>
                        </div>
                      </div>
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                </div>{" "}
                {/* end col */}
                <div className="col-xl-7">
                  <div className="card">
                    <div className="card-body p-2">
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <h6 className="mb-0 fw-bold">Working from Home</h6>
                        <div className="form-check form-switch custom-form-switch">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            role="switch"
                            defaultChecked
                          />
                        </div>
                      </div>
                      <p className="mb-0">
                        Reflect your company's working from home policy by
                        editing the approval process or disabling the feature
                        entirely.
                      </p>
                    </div>
                  </div>
                  <div className="card mb-0">
                    <div className="card-header">
                      <h6 className="mb-0 fw-bold">Focus Technologies</h6>
                    </div>
                    <div className="card-body">
                      <div className="table-responsive">
                        <table className="table table-nowrap border">
                          <thead className="table-light">
                            <tr>
                              <th>Team Member</th>
                              <th>Allowance</th>
                              <th>Day Used</th>
                              <th>Approver</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                <div className="d-flex align-items-center">
                                  <Link
                                    to="#"
                                    className="avatar avatar-sm avatar-rounded flex-shrink-0 me-2"
                                  >
                                    <ImageWithBasePath
                                      src="assets/img/employees/employee-01.jpg"
                                      alt=""
                                    />
                                  </Link>
                                  <h6 className="fs-14 mb-0">
                                    <Link to="#">John Carter</Link>
                                  </h6>
                                </div>
                              </td>
                              <td>25</td>
                              <td>20</td>
                              <td>
                                <div className="d-flex align-items-center">
                                  <Link
                                    to="#"
                                    className="avatar avatar-sm avatar-rounded flex-shrink-0 me-2"
                                  >
                                    <ImageWithBasePath
                                      src="assets/img/managers/manager-01.jpg"
                                      alt=""
                                    />
                                  </Link>
                                  <h6 className="fs-14 mb-0">
                                    <Link to="#">Braun Kelton</Link>
                                  </h6>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                {/* end col */}
              </div>
              {/* end row */}
            </div>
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

export default Settings;
