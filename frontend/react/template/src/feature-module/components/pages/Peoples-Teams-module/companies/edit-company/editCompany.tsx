import { Link } from "react-router-dom";
import Footer from "../../../../../../core/common/footer/footer";
import { all_routes } from "../../../../../routes/all_routes";
import {
  City,
  Country,
  State,
} from "../../../../../../core/common/selectOption";
import CommonSelect from "../../../../../../core/common/common-select/commonSelect";
import ImageWithBasePath from "../../../../../../core/imageWithBasePath";

const EditCompany = () => {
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
              <div>
                <h6 className="mb-3 fs-14">
                  <Link to={all_routes.companies}>
                    <i className="ti ti-arrow-left me-1" />
                    Companies
                  </Link>
                </h6>
                <form>
                  <div className="card rounded-0">
                    <div className="card-header">
                      <h6 className="fw-bold mb-0">Basic Details</h6>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body">
                      <div>
                        <label className="form-label">Image</label>
                        <div className="d-flex align-items-center mb-3">
                          <div className="avatar avatar-xxl border border-dashed position-relative me-3 flex-shrink-0">
                            <div className="d-felx align-items-center">
                              <ImageWithBasePath
                                src="assets/img/company/company-11.svg"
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
                      </div>
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              Company Name{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="Focus Technologies"
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              Email <span className="text-danger">*</span>
                            </label>
                            <input
                              type="email"
                              className="form-control"
                              defaultValue="contact@nexacore.com"
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              Phone Number{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="+1 56598 98956"
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              VAT Number <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="VT0070"
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              Register Number{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="FT0070"
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              Incorporation Date{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <div className="input-group w-auto input-group-flat">
                              <input
                                type="text"
                                className="form-control"
                                data-provider="flatpickr"
                                data-date-format="d M, Y"
                                defaultValue="20/09/2010"
                              />
                              <span className="input-group-text">
                                <i className="ti ti-calendar" />
                              </span>
                            </div>
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-12">
                          <div>
                            <label className="form-label">
                              Website <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="nexacorecolutions.com"
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                      </div>
                      {/* end row */}
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                  <div className="card rounded-0">
                    <div className="card-header">
                      <h6 className="fw-bold mb-0">Address Details</h6>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body pb-0">
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Address Line 1</label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="Suite 12B"
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Address Line 2</label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="Silicon Valley"
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Country</label>
                            <CommonSelect
                              options={Country}
                              className="select"
                              defaultValue={Country[1]}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">State</label>
                            <CommonSelect
                              options={State}
                              className="select"
                              defaultValue={State[1]}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">City</label>
                            <CommonSelect
                              options={City}
                              className="select"
                              defaultValue={City[1]}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Postal Code</label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue={90069}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                      </div>
                      {/* end row */}
                    </div>{" "}
                    {/* end card body */}
                  </div>
                  {/* end card */}
                  <div className="card rounded-0">
                    <div className="card-header">
                      <h6 className="fw-bold mb-0">Policies</h6>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body">
                      <div className="mb-3">
                        <label className="form-label">Policy Name</label>
                        <input type="text" className="form-control" />
                      </div>
                      <div>
                        <label className="form-label">Upload Document</label>
                        <div className="file-uploader">
                          <input type="file" className="form-control" />
                          <Link to="#" className="input-file">
                            <span className="browse-btn">Browse Files</span>
                            <span className="browse-text">
                              No Files Selected
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                  <div className="d-flex align-items-center justify-content-end">
                    <button type="button" className="btn btn-light me-2">
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Save Changes
                    </button>
                  </div>
                </form>{" "}
                {/* end form */}
              </div>
            </div>{" "}
            {/* end col */}
          </div>
          {/* end row */}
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

export default EditCompany;
