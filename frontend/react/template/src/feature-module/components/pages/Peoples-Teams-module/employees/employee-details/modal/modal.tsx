import { Link } from "react-router-dom";
import {
  Company_Name,
  Duration,
  Employee_Name,
  Employment_Type,
  Leave_Type,
  Manager,
} from "../../../../../../../core/common/selectOption";
import CommonSelect from "../../../../../../../core/common/common-select/commonSelect";
import { DatePicker } from "antd";
import { all_routes } from "../../../../../../routes/all_routes";

const Modal = () => {
  return (
    <>
      <div className="modal fade" id="edit_position">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div className="page-title">
                <h6 className="fw-bold mb-0">Edit Position</h6>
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
                    Team <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="Android Team"
                  />
                </div>
                <div>
                  <label className="form-label">
                    Employment Type <span className="text-danger">*</span>
                  </label>
                  <CommonSelect
                    options={Employment_Type}
                    className="select"
                    defaultValue={Employment_Type[0]}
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
      <div className="modal fade" id="edit_manager">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div className="page-title">
                <h6 className="fw-bold mb-0">Edit Manager</h6>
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
                <div>
                  <label className="form-label">
                    Manager <span className="text-danger">*</span>
                  </label>
                  <CommonSelect
                    options={Manager}
                    className="select"
                    defaultValue={Manager[0]}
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
      <div className="modal fade" id="add_people">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div className="page-title">
                <h6 className="fw-bold mb-0">Add People</h6>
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
                <div>
                  <label className="form-label">
                    Add Member <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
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
                    Add People
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>{" "}
      {/* end modal */}
      <div className="modal fade" id="edit_office">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div className="page-title">
                <h6 className="fw-bold mb-0">Edit Office</h6>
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
                    Office Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="Focus Technologies"
                  />
                </div>
                <div>
                  <label className="form-label">
                    Company Name <span className="text-danger">*</span>
                  </label>
                  <CommonSelect
                    options={Company_Name}
                    className="select"
                    defaultValue={Company_Name[0]}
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
      <div className="modal fade" id="edit_week">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div className="page-title">
                <h6 className="fw-bold mb-0">Edit Working Week</h6>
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
                <div className="d-flex align-items-center flex-wrap gap-3">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="customCheck1"
                    />
                    <label
                      className="form-check-label fw-normal"
                      htmlFor="customCheck1"
                    >
                      Mon
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="customCheck2"
                    />
                    <label
                      className="form-check-label fw-normal"
                      htmlFor="customCheck2"
                    >
                      Tue
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="customCheck3"
                    />
                    <label
                      className="form-check-label fw-normal"
                      htmlFor="customCheck3"
                    >
                      Wed
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="customCheck4"
                    />
                    <label
                      className="form-check-label fw-normal"
                      htmlFor="customCheck4"
                    >
                      Thu
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="customCheck5"
                    />
                    <label
                      className="form-check-label fw-normal"
                      htmlFor="customCheck5"
                    >
                      Fri
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="customCheck6"
                    />
                    <label
                      className="form-check-label fw-normal"
                      htmlFor="customCheck6"
                    >
                      Sat
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="customCheck7"
                    />
                    <label
                      className="form-check-label fw-normal"
                      htmlFor="customCheck7"
                    >
                      Sun
                    </label>
                  </div>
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
      <div className="modal fade" id="edit_contact">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div className="page-title">
                <h6 className="fw-bold mb-0">Edit Contact</h6>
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
                    Phone Number <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="+1 56598 98956"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Web Site <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="www.focustechnology.com"
                  />
                </div>
                <div>
                  <label className="form-label">
                    Linkedin <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="#johncarter"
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
      <div className="modal fade" id="add_document">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div className="page-title">
                <h6 className="fw-bold mb-0">Add New Document</h6>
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
                    Document Name <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div>
                  <label className="form-label">
                    Upload Document <span className="text-danger">*</span>
                  </label>
                  <div className="file-uploader">
                    <input type="file" className="form-control" />
                    <Link to="#" className="input-file">
                      <span className="browse-btn">Browse Files</span>
                      <span className="browse-text">No Files Selected</span>
                    </Link>
                  </div>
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
                    Add Document
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>{" "}
      {/* end modal */}
      <div className="modal fade" id="edit_document">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div className="page-title">
                <h6 className="fw-bold mb-0">Edit Document</h6>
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
                    Document Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="Appraisal Letter"
                  />
                </div>
                <div>
                  <label className="form-label">
                    Upload Document <span className="text-danger">*</span>
                  </label>
                  <div className="file-uploader">
                    <input type="file" className="form-control" />
                    <Link to="#" className="input-file">
                      <span className="browse-btn">Browse Files</span>
                      <span className="browse-text">No Files Selected</span>
                    </Link>
                  </div>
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
      <div className="modal fade" id="add_leave">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div className="page-title">
                <h6 className="fw-bold mb-0">Add New Leave</h6>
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
                <div className="row">
                  <div className="col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">
                        Employee Name <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={Employee_Name}
                        className="select"
                        defaultValue={Employee_Name[0]}
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Leave Type <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={Leave_Type}
                        className="select"
                        defaultValue={Leave_Type[0]}
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <label className="form-label">Remaining Leaves</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="{0}"
                        disabled
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <label className="form-label">
                        From <span className="text-danger">*</span>
                      </label>
                      <div className="input-group w-auto input-group-flat">
                        <DatePicker
                          className="form-control"
                          suffixIcon={null}
                        />

                        <span className="input-group-text">
                          <i className="ti ti-calendar" />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <label className="form-label">
                        To <span className="text-danger">*</span>
                      </label>
                      <div className="input-group w-auto input-group-flat">
                        <DatePicker
                          className="form-control"
                          suffixIcon={null}
                        />

                        <span className="input-group-text">
                          <i className="ti ti-calendar" />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Duration <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={Duration}
                        className="select"
                        defaultValue={Duration[0]}
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <label className="form-label">Number of Days Leave</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="{0}"
                        disabled
                      />
                    </div>
                  </div>
                  <div className="col-sm-12">
                    <div>
                      <label className="form-label">Reason</label>
                      <textarea
                        className="form-control"
                        rows={3}
                        defaultValue={""}
                      />
                    </div>
                  </div>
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
                    Add Leave
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>{" "}
      {/* end modal */}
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
              <p className="mb-3">Are you sure want to delete document?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white w-100 me-2"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link
                  to={all_routes.employeeDetails}
                  className="btn btn-danger w-100"
                >
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>{" "}
      {/* end modal */}
    </>
  );
};

export default Modal;
