import { Link } from "react-router";
import { all_routes } from "../../../../routes/all_routes";
import ImageWithBasePath from "../../../../../core/imageWithBasePath";

const VoiceCalls = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* Page Header */}
          <div className="d-flex align-items-sm-center flex-sm-row flex-column gap-2 pb-3">
            <div className="flex-grow-1">
              <h5 className="fw-bold mb-0">Voice Call</h5>
            </div>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                <li className="breadcrumb-item d-flex align-items-center">
                  <Link to={all_routes.dashboard}>
                    <i className="ti ti-home me-1" />
                    Home
                  </Link>
                </li>
                <li className="breadcrumb-item d-flex align-items-center">
                  <Link to="#">Applications</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  Voice Call
                </li>
              </ol>
            </nav>
          </div>
          {/* End Page Header */}
          {/* start row */}
          <div className="row">
            <div className="col-xxl-12">
              <div className="card card-max-height mb-0 shadow-none">
                <div className="card-header">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <span className="avatar avatar-lg avatar-rounded me-2">
                        <ImageWithBasePath
                          src="assets/img/users/user-01.jpg"
                          className="img-fluid rounded-circle"
                          alt="img"
                        />
                      </span>
                      <div>
                        <h6 className="mb-1">
                          <Link to="#">Anthony Lewis</Link>
                        </h6>
                        <span className="fs-13 d-block">Online</span>
                      </div>
                    </div>
                    <Link
                      to="#"
                      className="avatar avatar-md rounded-circle bg-light text-dark"
                    >
                      <i className="ti ti-user-plus fs-20" />
                    </Link>
                  </div>
                </div>{" "}
                {/* end card-header */}
                <div className="card-body position-relative text-center d-flex flex-column justify-content-center">
                  <div className="animation-ripple avatar avatar-xxxl d-flex mx-auto mb-3 rounded-circle">
                    <ImageWithBasePath
                      src="assets/img/users/user-01.jpg"
                      className="img-fluid rounded-circle"
                      alt="img"
                    />
                  </div>
                  <h5>Anthony Lewis</h5>
                  <p>00:24</p>
                  <Link
                    to="#"
                    className="avatar avatar-xl position-absolute end-0 bottom-0 m-3"
                  >
                    <ImageWithBasePath
                      src="assets/img/users/user-05.jpg"
                      alt="Img"
                    />
                  </Link>
                </div>{" "}
                {/* end card-body */}
                <div className="card-footer">
                  <div className="d-flex align-items-center justify-content-center">
                    <Link
                      to="#"
                      className="btn btn-light btn-icon rounded-circle p-0 d-flex align-items-center justify-content-center me-3"
                    >
                      <i className="ti ti-video fs-20" />
                    </Link>
                    <Link
                      to="#"
                      className="btn btn-danger btn-icon rounded-circle p-0 d-flex align-items-center justify-content-center me-3"
                    >
                      <i className="ti ti-phone fs-20" />
                    </Link>
                    <Link
                      to="#"
                      className="btn btn-light btn-icon rounded-circle p-0 d-flex align-items-center justify-content-center"
                    >
                      <i className="ti ti-microphone fs-20" />
                    </Link>
                  </div>
                </div>{" "}
                {/* end card-footer */}
              </div>{" "}
              {/* end card */}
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
    </>
  );
};

export default VoiceCalls;
