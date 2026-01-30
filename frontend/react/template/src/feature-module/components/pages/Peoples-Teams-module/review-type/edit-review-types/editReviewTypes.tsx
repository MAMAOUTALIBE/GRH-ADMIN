import { Link } from "react-router-dom";
import Footer from "../../../../../../core/common/footer/footer";
import { all_routes } from "../../../../../routes/all_routes";
import { DatePicker } from "antd";
import CommonSelect from "../../../../../../core/common/common-select/commonSelect";
import {
  Review_Frequency,
  Reviewee,
  Reviewer,
} from "../../../../../../core/common/selectOption";

const EditReviewTypes = () => {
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
                  <Link to={all_routes.reviewType}>
                    <i className="ti ti-arrow-left me-1" />
                    Reviews
                  </Link>
                </h6>
                <form>
                  <div className="card rounded-0">
                    <div className="card-header">
                      <h6 className="fw-bold mb-0">Setup</h6>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body pb-0">
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Review Name <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="Appraisal Review"
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Review Begin On{" "}
                              <span className="text-danger">*</span>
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
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Review Completion On{" "}
                              <span className="text-danger">*</span>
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
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Review Frequency{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                              options={Review_Frequency}
                              className="select"
                              defaultValue={Review_Frequency[1]}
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
                      <h6 className="fw-bold mb-0">Participants</h6>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body pb-0">
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Reviewee</label>
                            <CommonSelect
                              options={Reviewee}
                              className="select"
                              defaultValue={Reviewee[1]}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Reviewer</label>
                            <CommonSelect
                              options={Reviewer}
                              className="select"
                              defaultValue={Reviewer[1]}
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
                      <h6 className="fw-bold mb-0">Form</h6>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body">
                      <div className="add-new-question">
                        <div className="mb-3">
                          <label className="form-label">Question</label>
                          <textarea
                            rows={3}
                            className="form-control bg-white"
                            defaultValue={""}
                          />
                        </div>
                      </div>
                      <div className="mt-1">
                        <Link to="#" className="link-primary add-question">
                          Add a Question
                        </Link>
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
                      Add Review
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

export default EditReviewTypes;
