import { useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../../core/imageWithBasePath";
type PasswordField = "password" | "confirmPassword" | "NewPassword";

const Register = () => {
  const [passwordVisibility, setPasswordVisibility] = useState({
    password: false,
    confirmPassword: false,
    NewPassword: false,
  });

  const togglePasswordVisibility = (field: PasswordField) => {
    setPasswordVisibility((prevState) => ({
      ...prevState,
      [field]: !prevState[field],
    }));
  };
  return (
    <>
      {/* Start Content */}
      <div className="container-fuild position-relative z-1">
        <div className="w-100 overflow-hidden position-relative flex-wrap d-block vh-100">
          {/* start row */}
          <div className="row justify-content-center align-items-center vh-100 overflow-auto flex-wrap py-3">
            <div className="col-lg-4 mx-auto">
              <form 
                className="d-flex justify-content-center align-items-center"
              >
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
                        <h5 className="mb-1 fw-bold">Register</h5>
                        <p className="mb-0">
                          Please enter your details to create account
                        </p>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <div className="input-group input-group-flat">
                          <span className="input-group-text">
                            <i className="ti ti-user fs-14 text-dark" />
                          </span>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Name"
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Email Address</label>
                        <div className="input-group input-group-flat">
                          <span className="input-group-text">
                            <i className="ti ti-mail fs-14 text-dark" />
                          </span>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Email Address"
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Password</label>
                        <div className="input-group input-group-flat">
                          <span className="input-group-text">
                            <i className="ti ti-lock-open fs-14 text-dark" />
                          </span>
                          <input
                            type={
                              passwordVisibility.password ? "text" : "password"
                            }
                            className="pass-input form-control ps-1"
                            placeholder="****************"
                          />
                          <span
                            className={`ti toggle-password input-group-text fs-14 text-dark ${
                              passwordVisibility.password
                                ? "ti-eye"
                                : "ti-eye-off"
                            }`}
                            onClick={() => togglePasswordVisibility("password")}
                          ></span>
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Confirm Password</label>
                        <div className="input-group input-group-flat">
                          <span className="input-group-text">
                            <i className="ti ti-lock-open fs-14 text-dark" />
                          </span>
                          <input
                            type={
                              passwordVisibility.confirmPassword
                                ? "text"
                                : "password"
                            }
                            className="pass-input form-control ps-1"
                            placeholder="****************"
                          />
                          <span
                            className={`ti toggle-password input-group-text fs-14 text-dark ${
                              passwordVisibility.confirmPassword
                                ? "ti-eye"
                                : "ti-eye-off"
                            }`}
                            onClick={() =>
                              togglePasswordVisibility("confirmPassword")
                            }
                          ></span>
                        </div>
                      </div>
                      <div className="form-check form-check-md mb-3">
                        <input
                          className="form-check-input"
                          id="remember_me"
                          type="checkbox"
                        />
                        <label
                          htmlFor="remember_me"
                          className="form-check-label mt-0 text-body"
                        >
                          I agree to the
                          <Link
                            to="#"
                            className="text-decoration-underline text-primary"
                          >
                            {" "}
                            Terms of Service
                          </Link>
                          &amp;{" "}
                          <Link
                            to="#"
                            className="text-decoration-underline text-primary"
                          >
                            Privacy Policy{" "}
                          </Link>
                        </label>
                      </div>
                      <div className="mb-2">
                        <Link to={all_routes.login} className="btn btn-primary w-100">
                          Register
                        </Link>
                      </div>
                      <div className="login-or position-relative mb-3">
                        <span className="span-or fs-12">OR</span>
                      </div>
                      <div className="mb-3">
                        <div className="d-flex align-items-center justify-content-center flex-wrap">
                          <div className="text-center me-2 flex-fill">
                            <Link
                              to="#"
                              className="br-10 p-1 btn btn-outline-light border d-flex align-items-center justify-content-center"
                            >
                              <ImageWithBasePath
                                className="img-fluid m-1"
                                src="assets/img/icons/facebook-logo.svg"
                                alt="Facebook"
                              />
                            </Link>
                          </div>
                          <div className="text-center me-2 flex-fill">
                            <Link
                              to="#"
                              className="br-10 p-1 btn btn-outline-light border d-flex align-items-center justify-content-center"
                            >
                              <ImageWithBasePath
                                className="img-fluid m-1"
                                src="assets/img/icons/google-logo.svg"
                                alt="Google"
                              />
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="text-center">
                        <h6 className="fw-normal fs-14 text-dark mb-0">
                          Already have an account yet?
                          <Link to={all_routes.login} className="hover-a">
                            Login
                          </Link>
                        </h6>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                  {/* end card */}
                </div>
              </form>
            </div>
            {/* end col */}
          </div>
          {/* end row */}
        </div>
      </div>
      {/* End Content */}
    </>
  );
};

export default Register;
