import { Link } from "react-router";
import { all_routes } from "../../../../../routes/all_routes";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard, Pagination, Navigation } from "swiper/modules";

// Import Swiper styles
import "../../../../../../../node_modules/swiper/swiper.css";
import "../../../../../../../node_modules/swiper/modules/navigation.css";
import "../../../../../../../node_modules/swiper/modules/pagination.css";
import ImageWithBasePath from "../../../../../../core/imageWithBasePath";

const CompanyDetails = () => {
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
                <div className="card rounded-0">
                  <div className="card-header d-flex align-items-center justify-content-between">
                    <h6 className="fw-bold mb-0">Basic Details</h6>
                    <Link to="#" className="btn p-1 border-0 btn-outline-white">
                      <i className="ti ti-edit" />
                    </Link>
                  </div>{" "}
                  {/* end card header */}
                  <div className="card-body pb-0">
                    {/* start row */}
                    <div className="row justify-content-center">
                      <div className="col-lg-4 col-md-6 d-flex">
                        <div className="card bg-light flex-fill">
                          <div className="card-body d-flex align-items-center p-2">
                            <span className="d-inline-flex align-items-center justify-content-center border border-dashed p-1 rounded flex-shrink-0 me-2">
                              <ImageWithBasePath
                                src="assets/img/company/company-12.svg"
                                alt=""
                              />
                            </span>
                            <div>
                              <h6 className="fw-semibold fs-14 mb-1">
                                Nexa Core Solutions
                              </h6>
                              <p className="mb-0 text-dark">
                                Suite 12B, Silicon Valley California, United
                                States
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>{" "}
                      {/* end col */}
                      <div className="col-lg-4 col-md-6 d-flex">
                        <div className="card bg-light flex-fill">
                          <div className="card-body p-2">
                            <p className="mb-1">
                              Register Number{" "}
                              <span className="text-dark">: FT0070</span>
                            </p>
                            <p className="mb-1">
                              Incorporation Date{" "}
                              <span className="text-dark">: 07 May 2000</span>
                            </p>
                            <p className="mb-0">
                              VAT Number{" "}
                              <span className="text-dark">: VAT0070</span>
                            </p>
                          </div>
                        </div>
                      </div>{" "}
                      {/* end col */}
                      <div className="col-lg-4 col-md-6 d-flex">
                        <div className="card bg-light flex-fill">
                          <div className="card-body p-2">
                            <p className="mb-1 text-dark">
                              <i className="ti ti-world text-body me-1" />
                              nexacoresolutions.com
                            </p>
                            <p className="mb-1 text-dark">
                              <i className="ti ti-mail text-body me-1" />
                              contact@nexacore.com
                            </p>
                            <p className="mb-0 text-dark">
                              <i className="ti ti-phone text-body me-1" />
                              +1 56598 98956
                            </p>
                          </div>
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
                  <div className="card-header d-flex align-items-center justify-content-between">
                    <h6 className="fw-bold mb-0">Policies</h6>
                    <div>
                      <Link
                        to="#"
                        className="btn btn-primary"
                        data-bs-toggle="modal"
                        data-bs-target="#add_modal"
                      >
                        <i className="ti ti-circle-plus me-1" />
                        New Policy
                      </Link>
                    </div>
                  </div>{" "}
                  {/* end card header */}
                  <div className="card-body">
                    <div className="table-responsive">
                      <table className="table table-nowrap border">
                        <thead className="table-light">
                          <tr>
                            <th>Name</th>
                            <th>Type</th>
                            <th>Date</th>
                            <th>Size</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              <h6 className="fs-14 mb-0">
                                Leave &amp; Attendance Policy
                              </h6>
                            </td>
                            <td>
                              <Link to="#" className="link-reset">
                                <i className="ti ti-file-type-pdf fs-20" />
                              </Link>
                            </td>
                            <td>10 Jan 2025</td>
                            <td>20 MB</td>
                            <td>
                              <div className="d-inline-flex align-items-center">
                                <Link
                                  to="#"
                                  className="btn btn-icon btn-sm btn-outline-white border-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#edit_modal"
                                >
                                  <i className="ti ti-edit" />
                                </Link>
                                <Link
                                  to="#"
                                  className="btn btn-icon btn-sm btn-outline-white border-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#delete_modal"
                                >
                                  <i className="ti ti-trash" />
                                </Link>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <h6 className="fs-14 mb-0">Dress Code Policy</h6>
                            </td>
                            <td>
                              <Link to="#" className="link-reset">
                                <i className="ti ti-file-type-pdf fs-20" />
                              </Link>
                            </td>
                            <td>16 Dec 2024</td>
                            <td>15 MB</td>
                            <td>
                              <div className="d-inline-flex align-items-center">
                                <Link
                                  to="#"
                                  className="btn btn-icon btn-sm btn-outline-white border-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#edit_modal"
                                >
                                  <i className="ti ti-edit" />
                                </Link>
                                <Link
                                  to="#"
                                  className="btn btn-icon btn-sm btn-outline-white border-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#delete_modal"
                                >
                                  <i className="ti ti-trash" />
                                </Link>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <h6 className="fs-14 mb-0">ID Card Policy</h6>
                            </td>
                            <td>
                              <Link to="#" className="link-reset">
                                <i className="ti ti-file-type-pdf fs-20" />
                              </Link>
                            </td>
                            <td>24 Nov 2024</td>
                            <td>18 MB</td>
                            <td>
                              <div className="d-inline-flex align-items-center">
                                <Link
                                  to="#"
                                  className="btn btn-icon btn-sm btn-outline-white border-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#edit_modal"
                                >
                                  <i className="ti ti-edit" />
                                </Link>
                                <Link
                                  to="#"
                                  className="btn btn-icon btn-sm btn-outline-white border-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#delete_modal"
                                >
                                  <i className="ti ti-trash" />
                                </Link>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <h6 className="fs-14 mb-0">
                                Work From Home Policy
                              </h6>
                            </td>
                            <td>
                              <Link to="#" className="link-reset">
                                <i className="ti ti-file-type-pdf fs-20" />
                              </Link>
                            </td>
                            <td>12 Sep 2024</td>
                            <td>25 MB</td>
                            <td>
                              <div className="d-inline-flex align-items-center">
                                <Link
                                  to="#"
                                  className="btn btn-icon btn-sm btn-outline-white border-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#edit_modal"
                                >
                                  <i className="ti ti-edit" />
                                </Link>
                                <Link
                                  to="#"
                                  className="btn btn-icon btn-sm btn-outline-white border-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#delete_modal"
                                >
                                  <i className="ti ti-trash" />
                                </Link>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>{" "}
                  {/* end card body */}
                </div>
                {/* end card */}
                <div className="card rounded-0 mb-0">
                  <div className="card-header">
                    <h6 className="fw-bold mb-0">Office Details</h6>
                  </div>{" "}
                  {/* end card header */}
                  <div className="card-body pb-0">
                    <Swiper
                      modules={[Navigation, Pagination, Keyboard]}
                      slidesPerView={1}
                      spaceBetween={24}
                      keyboard={{ enabled: true }}
                      pagination={{ clickable: true }}
                      navigation={{
                        nextEl: ".swiper-button-next",
                        prevEl: ".swiper-button-prev",
                      }}
                      loop={false}
                      breakpoints={{
                        768: {
                          slidesPerView: 2,
                        },
                        992: {
                          slidesPerView: 2,
                        },
                        1300: {
                          slidesPerView: 2.5,
                        },
                      }}
                      className="office-slider swiper"
                    >
                      <div className="swiper-wrapper">
                        <SwiperSlide>
                          <div className="card swiper-slide">
                            <div className="card-body">
                              <div className="d-flex align-items-center mb-3">
                                <span className="avatar avatar-lg rounded-circle bg-light border flex-shrink-0 me-2">
                                  <ImageWithBasePath
                                    src="assets/img/company/company-13.svg"
                                    className="w-auto h-auto"
                                    alt=""
                                  />
                                </span>
                                <div>
                                  <h6 className="fw-semibold fs-14 mb-1">
                                    Focus Technologies
                                  </h6>
                                  <div className="d-flex align-items-center gap-2">
                                    <p className="mb-0">
                                      <span className="text-dark fw-medium">
                                        12{" "}
                                      </span>
                                      Teams
                                    </p>
                                    <small>|</small>
                                    <p className="mb-0">
                                      <span className="text-dark fw-medium">
                                        240{" "}
                                      </span>
                                      Employees
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="bg-light rounded p-2">
                                <p className="mb-1 text-dark">
                                  <i className="ti ti-world text-body me-1" />
                                  focustechnologies.com
                                </p>
                                <p className="mb-1 text-dark">
                                  <i className="ti ti-mail text-body me-1" />
                                  contact@focustech.com
                                </p>
                                <p className="mb-0 text-dark">
                                  <i className="ti ti-phone text-body me-1" />
                                  +1 30189 34796
                                </p>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="card swiper-slide">
                            <div className="card-body">
                              <div className="d-flex align-items-center mb-3">
                                <span className="avatar avatar-lg rounded-circle bg-light border flex-shrink-0 me-2">
                                  <ImageWithBasePath
                                    src="assets/img/company/company-14.svg"
                                    className="w-auto h-auto"
                                    alt=""
                                  />
                                </span>
                                <div>
                                  <h6 className="fw-semibold fs-14 mb-1">
                                    Mindora Technologies
                                  </h6>
                                  <div className="d-flex align-items-center gap-2">
                                    <p className="mb-0">
                                      <span className="text-dark fw-medium">
                                        10{" "}
                                      </span>
                                      Teams
                                    </p>
                                    <small>|</small>
                                    <p className="mb-0">
                                      <span className="text-dark fw-medium">
                                        220{" "}
                                      </span>
                                      Employees
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="bg-light rounded p-2">
                                <p className="mb-1 text-dark">
                                  <i className="ti ti-world text-body me-1" />
                                  mindoratechnologies.com
                                </p>
                                <p className="mb-1 text-dark">
                                  <i className="ti ti-mail text-body me-1" />
                                  support@mindora.com
                                </p>
                                <p className="mb-0 text-dark">
                                  <i className="ti ti-phone text-body me-1" />
                                  +1 37985 20795
                                </p>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="card swiper-slide">
                            <div className="card-body">
                              <div className="d-flex align-items-center mb-3">
                                <span className="avatar avatar-lg rounded-circle bg-light border flex-shrink-0 me-2">
                                  <ImageWithBasePath
                                    src="assets/img/company/company-15.svg"
                                    className="w-auto h-auto"
                                    alt=""
                                  />
                                </span>
                                <div>
                                  <h6 className="fw-semibold fs-14 mb-1">
                                    Zenith Technologies
                                  </h6>
                                  <div className="d-flex align-items-center gap-2">
                                    <p className="mb-0">
                                      <span className="text-dark fw-medium">
                                        08{" "}
                                      </span>
                                      Teams
                                    </p>
                                    <small>|</small>
                                    <p className="mb-0">
                                      <span className="text-dark fw-medium">
                                        210{" "}
                                      </span>
                                      Employees
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="bg-light rounded p-2">
                                <p className="mb-1 text-dark">
                                  <i className="ti ti-world text-body me-1" />
                                  zenithtechnologies.com
                                </p>
                                <p className="mb-1 text-dark">
                                  <i className="ti ti-mail text-body me-1" />
                                  info@focustech.com
                                </p>
                                <p className="mb-0 text-dark">
                                  <i className="ti ti-phone text-body me-1" />
                                  +1 97831 31479
                                </p>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="card swiper-slide">
                            <div className="card-body">
                              <div className="d-flex align-items-center mb-3">
                                <span className="avatar avatar-lg rounded-circle bg-light border flex-shrink-0 me-2">
                                  <ImageWithBasePath
                                    src="assets/img/company/company-13.svg"
                                    className="w-auto h-auto"
                                    alt=""
                                  />
                                </span>
                                <div>
                                  <h6 className="fw-semibold fs-14 mb-1">
                                    Focus Technologies
                                  </h6>
                                  <div className="d-flex align-items-center gap-2">
                                    <p className="mb-0">
                                      <span className="text-dark fw-medium">
                                        12{" "}
                                      </span>
                                      Teams
                                    </p>
                                    <small>|</small>
                                    <p className="mb-0">
                                      <span className="text-dark fw-medium">
                                        240{" "}
                                      </span>
                                      Employees
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="bg-light rounded p-2">
                                <p className="mb-1 text-dark">
                                  <i className="ti ti-world text-body me-1" />
                                  focustechnologies.com
                                </p>
                                <p className="mb-1 text-dark">
                                  <i className="ti ti-mail text-body me-1" />
                                  contact@focustech.com
                                </p>
                                <p className="mb-0 text-dark">
                                  <i className="ti ti-phone text-body me-1" />
                                  +1 30189 34796
                                </p>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                      </div>
                      <div className="swiper-button-next" />
                      <div className="swiper-button-prev" />
                    </Swiper>
                  </div>{" "}
                  {/* end card body */}
                </div>{" "}
                {/* end card */}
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
      <div className="modal fade" id="add_modal">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div className="page-title">
                <h6 className="fw-bold mb-0">Add New Policy</h6>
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
                    Policy Name <span className="text-danger">*</span>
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
                    Add Policy
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>{" "}
      {/* end modal */}
      <div className="modal fade" id="edit_modal">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div className="page-title">
                <h6 className="fw-bold mb-0">Edit Policy</h6>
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
                    Policy Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="Leave & Attendance Policy"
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
              <p className="mb-3">Are you sure want to delete policy?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white w-100 me-2"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link
                  to={all_routes.companyDetails}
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

export default CompanyDetails;
