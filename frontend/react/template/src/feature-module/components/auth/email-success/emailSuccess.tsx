import { Link } from "react-router-dom"
import { all_routes } from "../../../routes/all_routes"
import ImageWithBasePath from "../../../../core/imageWithBasePath"


const EmailSuccess = () => {
  return (
    <>
  {/* Start Content */}
  <div className="container-fuild position-relative z-1">
    <div className="w-100 overflow-hidden position-relative flex-wrap d-block vh-100">
      {/* start row */}
      <div className="row justify-content-center align-items-center vh-100 overflow-auto flex-wrap py-3">
        <div className="col-lg-4 mx-auto">
          <div className="d-flex flex-column justify-content-lg-center p-4 p-lg-0 pb-0 flex-fill">
            <div className=" mx-auto mb-4 text-center">
              <ImageWithBasePath
                src="assets/img/logo.svg"
                className="img-fluid"
                width={100}
                alt="Logo"
              />
            </div>
            <div className="card border-0 p-lg-3 rounded-4">
              <div className="card-body">
                <div className="text-center mb-3">
                  <span className="avatar avatar-lg rounded-circle bg-success">
                    <i className="ti ti-check fs-24" />
                  </span>
                </div>
                <div className="text-center mb-3">
                  <h5 className="mb-1 fw-bold">Email Sent!</h5>
                  <p className="mb-0">
                    Check your email &amp; change your password
                  </p>
                </div>
                <div>
                  <Link
                    to={all_routes.emailVerification}
                    className="btn btn-primary w-100"
                  >
                    Reset Password
                  </Link>
                </div>
              </div>
              {/* end card body */}
            </div>
            {/* end card */}
          </div>
        </div>
        {/* end col */}
      </div>
      {/* end row */}
    </div>
  </div>
  {/* End Content */}
</>

  )
}

export default EmailSuccess