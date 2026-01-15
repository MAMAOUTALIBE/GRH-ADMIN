import { Link } from "react-router";
import {
  Customer,
  Discount,
  Payment_Method,
  Payment_Status,
  Tax,
} from "../../../../../../core/common/selectOption";
import CommonSelect from "../../../../../../core/common/common-select/commonSelect";
import { DatePicker } from "antd";
import { all_routes } from "../../../../../routes/all_routes";

const EditInvoice = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* Start Page Header */}
          <div className="d-flex align-items-sm-center flex-sm-row flex-column gap-2 mb-3">
            <div className="flex-grow-1">
              <h6 className="fw-bold mb-0 d-flex align-items-center">
                <Link to={all_routes.invoice} className="">
                  <i className="ti ti-chevron-left me-1 fs-14" />
                  Invoices
                </Link>
              </h6>
            </div>
          </div>
          {/* End Page Header */}
          <div className="card rounded-0 mb-0">
            <div className="card-header">
              <h6 className="fw-bold m-0"> Edit Invoice</h6>
            </div>{" "}
            {/* end card-header */}
            <form>
              <div className="card-body">
                {/* start row */}
                <div className="row">
                  <div className="col-lg-6 col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Patient Name <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="Bernardo James"
                      />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-lg-6 col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Email <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="bernando@example.com"
                      />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-lg-6 col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Customer <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={Customer}
                        className="select"
                        defaultValue={Customer[0]}
                      />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-lg-6 col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Tax <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={Tax}
                        className="select"
                        defaultValue={Tax[0]}
                      />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-lg-6 col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Invoice Date <span className="text-danger">*</span>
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
                  <div className="col-lg-6 col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Due Date <span className="text-danger">*</span>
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
                  <div className="col-lg-6 col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Patient Address <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <textarea
                          className="form-control"
                          rows={3}
                          defaultValue={"5754 Airport Rd, Coosada, AL, 36020"}
                        />
                      </div>
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-lg-6 col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Billing Address <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <textarea
                          className="form-control"
                          rows={3}
                          defaultValue={"5754 Airport Rd, Coosada, AL, 36020"}
                        />
                      </div>
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-lg-6 col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Payment Method <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={Payment_Method}
                        className="select"
                        defaultValue={Payment_Method[0]}
                      />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-lg-6 col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Payment Status <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={Payment_Status}
                        className="select"
                        defaultValue={Payment_Status[0]}
                      />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-lg-12 col-md-12">
                    <div className="mb-3">
                      <table className="table invoice-table border">
                        <thead>
                          <tr>
                            <th>Item</th>
                            <th>Description</th>
                            <th>Unit Cost</th>
                            <th>Qty</th>
                            <th>Amount</th>
                            <th />
                          </tr>
                        </thead>
                        <tbody className="invoices-list">
                          <tr className="invoices-list-item">
                            <td>
                              <input
                                type="text"
                                className="form-control"
                                defaultValue="Full Body Checkup"
                              />
                            </td>
                            <td>
                              <input
                                type="text"
                                className="form-control"
                                defaultValue="Complete health screening covering all major systems"
                              />
                            </td>
                            <td>
                              <input
                                type="number"
                                className="form-control"
                                defaultValue={155}
                              />
                            </td>
                            <td>
                              <input
                                type="number"
                                className="form-control"
                                defaultValue={1}
                              />
                            </td>
                            <td>
                              <input
                                type="text"
                                className="form-control"
                                readOnly
                                defaultValue="$150"
                              />
                            </td>
                            <td>
                              <button className="btn remove-invoices btn-sm border shadow-sm p-2 d-flex align-items-center justify-content-center rounded fs-14">
                                {" "}
                                <i className="ti ti-trash" />{" "}
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <Link
                                to="#"
                                className="btn add-invoices border-0 text-dark d-felx align-items-center fs-14"
                              >
                                {" "}
                                <i className="ti ti-circle-plus text-primary me-1" />{" "}
                                Add Invoice
                              </Link>
                            </td>
                            <td />
                            <td />
                            <td />
                            <td />
                            <td />
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-lg-8 col-md-8" /> {/* end col */}
                  <div className="col-lg-4">
                    <div className="">
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <h6 className="fs-14 fw-normal text-dark">Amount</h6>
                        <h6 className="fs-14 fw-semibold text-dark">$0</h6>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <h6 className="fs-14 fw-normal text-dark">Tax (0%)</h6>
                        <h6 className="fs-14 fw-semibold text-dark">$0</h6>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <h6 className="fs-14 fw-normal text-dark">Discount</h6>
                        <h6 className="fs-14 fw-semibold text-dark">
                          <CommonSelect
                            options={Discount}
                            className="select"
                            defaultValue={Discount[0]}
                          />
                        </h6>
                      </div>
                      <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                        <h6 className="fs-14 fw-normal text-dark d-flex align-items-center">
                          <label className="d-flex align-items-center form-switch ps-1">
                            <input
                              className="form-check-input m-0 me-2"
                              type="checkbox"
                              defaultChecked
                            />
                          </label>
                          Round Off Total
                        </h6>
                        <h6 className="fs-14 fw-semibold text-dark">$0</h6>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <h6 className="fs-18 fw-bold">Total (USD)</h6>
                        <h6 className="fs-18 fw-bold">$0</h6>
                      </div>
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-lg-12 col-md-12">
                    <div>
                      <label className="form-label">
                        Other Information <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <textarea
                          rows={3}
                          className="form-control "
                          defaultValue={""}
                        />
                      </div>
                    </div>
                  </div>{" "}
                  {/* end col */}
                </div>
                {/* end row */}
              </div>{" "}
              {/* end card-body */}
              <div className="card-footer">
                <div className="d-flex gap-2 align-items-center justify-content-end mb-0">
                  <button type="button" className="btn btn-light">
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

export default EditInvoice;
