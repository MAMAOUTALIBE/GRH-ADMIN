import { Link } from "react-router-dom";
import ImageWithBasePath from "../../imageWithBasePath";
import { all_routes } from "../../../feature-module/routes/all_routes";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { updateTheme } from "../../redux/themeSlice";

const Header3 = () => {
  const dispatch = useDispatch();
  const themeSettings = useSelector((state: any) => state.theme.themeSettings);

  useEffect(() => {
    const htmlElement: any = document.documentElement;
    Object.entries(themeSettings).forEach(([key, value]) => {
      htmlElement.setAttribute(key, value);
    });
  }, [themeSettings]);

  const handleUpdateTheme = (key: string, value: string) => {
    if (themeSettings["dir"] === "rtl" && key !== "dir") {
      dispatch(updateTheme({ dir: "ltr" }));
    }
    dispatch(updateTheme({ [key]: value }));
  };
  return (
    <>
      {/* Topbar Start */}
      <header className="navbar-header navbar-header-two navbar-header-three">
        <div className="page-container topbar-menu mb-3">
          <div className="row flex-fill align-items-center">
            <div className="col-lg-4">
              <div className="navbar-logo">
                <Link to={all_routes.dashboard}>
                  <ImageWithBasePath src="assets/img/logo-white.svg" alt="" />
                </Link>
              </div>
            </div>
            <div className="col-lg-8 text-end">
              <div className="d-flex align-items-center justify-content-end">
                {/* Search */}
                <div className="align-items-center header-search d-lg-flex d-none me-2">
                  <div className="input-icon-start position-relative">
                    <span className="input-icon-addon">
                      <i className="ti ti-search" />
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search Keyword"
                    />
                    <span className="input-icon-addon text-dark fs-18 d-inline-flex p-0 header-search-icon">
                      <i className="ti ti-command" />
                    </span>
                  </div>
                </div>
                {/* Calendar */}
                {/* Light/Dark Mode Button */}
                <div className="header-item d-none d-sm-flex me-2">
                  <Link
                    to="#"
                    id="dark-mode-toggle"
                    className={`topbar-link btn btn-icon topbar-link rounded-circle header-togglebtn ${
                      themeSettings["data-bs-theme"] === "dark"
                        ? "activate"
                        : ""
                    }`}
                    onClick={() => handleUpdateTheme("data-bs-theme", "light")}
                  >
                    <i className="ti ti-sun fs-16" />
                  </Link>
                  {/* Light Mode Toggle */}
                  <Link
                    to="#"
                    id="light-mode-toggle"
                    className={`topbar-link btn btn-icon topbar-link rounded-circle header-togglebtn bg-white ${
                      themeSettings["data-bs-theme"] === "light"
                        ? "activate"
                        : ""
                    }`}
                    onClick={() => handleUpdateTheme("data-bs-theme", "dark")}
                  >
                    <i className="ti ti-moon fs-16" />
                  </Link>
                </div>
                <div className="header-item">
                  <div className="me-2">
                    <Link
                      to={all_routes.reportCalendar}
                      className="btn topbar-link rounded-circle border-0 bg-white"
                    >
                      <i className="ti ti-calendar-star fs-16" />
                    </Link>
                  </div>
                </div>
                <div className="dropdown profile-dropdown d-flex align-items-center justify-content-center">
                  <Link
                    to="#"
                    className="topbar-link dropdown-toggle drop-arrow-none position-relative"
                    data-bs-toggle="dropdown"
                    data-bs-offset="0,22"
                    aria-haspopup="false"
                    aria-expanded="false"
                  >
                    <ImageWithBasePath
                      src="assets/img/users/user-01.jpg"
                      width={32}
                      className="rounded-circle d-flex"
                      alt="user-image"
                    />
                    <span className="online text-success">
                      <i className="ti ti-circle-filled d-flex bg-white rounded-circle border border-1 border-white" />
                    </span>
                  </Link>
                  <div className="dropdown-menu dropdown-menu-end dropdown-menu-md p-2">
                    <div className="d-flex align-items-center bg-light rounded-3 p-2 mb-2">
                      <ImageWithBasePath
                        src="assets/img/users/user-01.jpg"
                        className="rounded-circle"
                        width={42}
                        height={42}
                        alt=""
                      />
                      <div className="ms-2">
                        <p className="fw-medium text-dark mb-0">
                          Jimmy Anderson
                        </p>
                        <span className="d-block fs-13">Administrator</span>
                      </div>
                    </div>
                    {/* Item*/}
                    <Link to={all_routes.Settings} className="dropdown-item">
                      <i className="ti ti-settings me-1 align-middle" />
                      <span className="align-middle">Settings</span>
                    </Link>
                    {/* item */}
                    <div className="form-check form-switch form-check-reverse d-flex align-items-center justify-content-between dropdown-item mb-0">
                      <label className="form-check-label" htmlFor="notify">
                        <i className="ti ti-bell me-1" />
                        Notifications
                      </label>
                      <input
                        className="form-check-input me-0"
                        type="checkbox"
                        role="switch"
                        id="notify"
                      />
                    </div>
                    {/* Item*/}
                    <div className="pt-2 mt-2 border-top">
                      <Link
                        to={all_routes.login}
                        className="dropdown-item text-danger"
                      >
                        <i className="ti ti-logout me-1 fs-17 align-middle" />
                        <span className="align-middle">Log Out</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="horizontal-main-menu">
          <div className="card">
            <div className="card-body">
              <ul>
                <li>
                  <Link
                    to={all_routes.dashboard4}
                    className="btn btn-primary fw-semibold"
                  >
                    <i className="ti ti-home me-1" />
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    to={all_routes.employees}
                    className="btn btn-outline-white fw-semibold"
                  >
                    <i className="ti ti-users me-1" />
                    Employees
                  </Link>
                </li>
                <li>
                  <Link
                    to={all_routes.companies}
                    className="btn btn-outline-white fw-semibold"
                  >
                    <i className="ti ti-building-community me-1" />
                    Companies
                  </Link>
                </li>
                <li>
                  <Link
                    to={all_routes.reportCalendar}
                    className="btn btn-outline-white fw-semibold"
                  >
                    <i className="ti ti-calendar me-1" />
                    Calendar
                  </Link>
                </li>
                <li>
                  <Link
                    to={all_routes.leaves}
                    className="btn btn-outline-white fw-semibold"
                  >
                    <i className="ti ti-calendar-star me-1" />
                    Leaves
                  </Link>
                </li>
                <li>
                  <Link
                    to={all_routes.reviews}
                    className="btn btn-outline-white fw-semibold"
                  >
                    <i className="ti ti-stars me-1" />
                    Reviews
                  </Link>
                </li>
                <li>
                  <Link
                    to={all_routes.teamReport}
                    className="btn btn-outline-white fw-semibold"
                  >
                    <i className="ti ti-report me-1" />
                    Reports
                  </Link>
                </li>
                <li>
                  <Link
                    to={all_routes.manage}
                    className="btn btn-outline-white fw-semibold"
                  >
                    <i className="ti ti-settings-2 me-1" />
                    Manage
                  </Link>
                </li>
                <li>
                  <Link
                    to={all_routes.Settings}
                    className="btn btn-outline-white fw-semibold"
                  >
                    <i className="ti ti-user-edit me-1" />
                    Profile
                  </Link>
                </li>
                <li>
                  <Link
                    to={all_routes.Settings}
                    className="btn btn-outline-white fw-semibold"
                  >
                    <i className="ti ti-settings me-1" />
                    Settings
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </header>
      {/* Topbar End */}
    </>
  );
};

export default Header3;
