import { InputOtp } from "primereact/inputotp";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const TwoStepVerification = () => {
  const [token, setTokens] = useState<any>();
  const [seconds, setSeconds] = useState(60);
  const formatTime = (time: number) => {
    // Add leading zero for single-digit numbers
    return time < 10 ? `0${time}` : time;
  };
  useEffect(() => {
    const intervalId = setInterval(() => {
      if (seconds > 0) {
        setSeconds((prevSeconds) => prevSeconds - 1);
      }
    }, 1000);
    return () => clearInterval(intervalId);
  }, [seconds]);
  return (
    <>
      {/* Start Content */}
      <div className="container-fuild position-relative z-1">
        <div className="w-100 overflow-hidden position-relative flex-wrap d-block vh-100">
          {/* start row */}
          <div className="row justify-content-center align-items-center vh-100 overflow-auto flex-wrap py-3">
            <div className="col-lg-4 mx-auto">
              <form className="digit-group d-flex justify-content-center align-items-center">
                <div className="d-flex flex-column justify-content-lg-center p-4 p-lg-0 pb-0 flex-fill">
                  <div className=" mx-auto mb-5 text-center">
                    <img
                      src="assets/img/logo.svg"
                      className="img-fluid"
                      width={100}
                      alt="Logo"
                    />
                  </div>
                  <div className="card border-0 p-lg-3">
                    <div className="card-body">
                      <div className="text-center mb-3">
                        <h5 className="mb-1 fw-bold">2 Step Verification</h5>
                        <p className="mb-0">
                          Please enter the OTP received to confirm your account
                          ownership. A code has been send to
                          ******doe@example.com
                        </p>
                      </div>
                      <div className="text-center otp-input">
                        <div className="d-flex align-items-center justify-content-center mb-3">
                          <InputOtp
                            value={token}
                            className=" rounded text-center fs-26 fw-bold me-3"
                            onChange={(e) => setTokens(e.value)}
                            integerOnly
                          />
                        </div>
                        <div className="d-flex justify-content-center">
                          <div className="mb-3 d-flex align-items-center ">
                            <p className="me-4 mb-0">
                              Didn't receive code.{" "}
                              <Link to="#" className="text-primary">
                                Resend Code
                              </Link>
                            </p>
                            <span className="text-danger">
                              00:{formatTime(seconds)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <Link
                          to={all_routes.login}
                          className="btn btn-primary w-100"
                        >
                          Submit
                        </Link>
                      </div>
                    </div>
                  </div>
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

export default TwoStepVerification;
