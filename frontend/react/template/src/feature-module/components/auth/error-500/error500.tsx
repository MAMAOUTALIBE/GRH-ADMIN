import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../../core/imageWithBasePath";

const Error500 = () => {
  return (
    <>
      {/* Start Content */}
      <div className="container-fuild">
        <div className="w-100 overflow-hidden position-relative flex-wrap d-block vh-100 z-1">
          <div className="row justify-content-center align-items-center vh-100 overflow-auto flex-wrap ">
            <div className="col-lg-6">
              <div className="d-flex flex-column align-items-center justify-content-center">
                <div className=" mx-auto my-4 text-center">
                  <ImageWithBasePath
                    src="assets/img/logo.svg"
                    className="img-fluid"
                    width={100}
                    alt="Logo"
                  />
                </div>
                <div className="error-images mb-4">
                  <ImageWithBasePath
                    src="assets/img/auth/error-500.svg"
                    alt="image"
                    width={400}
                    className="img-fluid"
                  />
                </div>
                <div className="text-center">
                  <h4 className="mb-2 fw-bold">Oops, something went wrong</h4>
                  <p className="fs-14 text-center">
                    Server Error 500. We apologise and are fixing the problem{" "}
                    <br /> Please try again at a later stage
                  </p>
                  <div className="d-flex justify-content-center pb-3">
                    <Link
                      to={all_routes.dashboard}
                      className="btn btn-primary d-flex align-items-center "
                    >
                      <i className="ti ti-arrow-left me-2" />
                      Back to Dashboard
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Content */}
    </>
  );
};

export default Error500;
