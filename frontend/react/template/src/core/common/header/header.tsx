/* eslint-disable */
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../imageWithBasePath";
import { useEffect, useState } from "react";
import { updateTheme } from "../../redux/themeSlice";
import { useDispatch, useSelector } from "react-redux";
import { setMobileSidebar } from "../../redux/sidebarSlice";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import "overlayscrollbars/overlayscrollbars.css";
import { all_routes } from "../../../feature-module/routes/all_routes";

const Header = () => {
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

  const mobileSidebar = useSelector(
    (state: any) => state.sidebarSlice.mobileSidebar
  );

  const toggleMobileSidebar = () => {
    dispatch(setMobileSidebar(!mobileSidebar));
  };

  const [isFullscreen, setIsFullscreen] = useState(false);
  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
        setIsFullscreen(true);
      }
    } else {
      if (document.exitFullscreen) {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        setIsFullscreen(false);
      }
    }
  };

  return (
    <>
      {/* Topbar Start */}
      <header className="navbar-header">
        <div className="page-container topbar-menu">
          <div className="d-flex align-items-center gap-2">
            {/* Logo */}
            <Link to={all_routes.dashboard} className="logo">
              {/* Logo Normal */}
              <span className="logo-light">
                <span className="logo-lg">
                  <ImageWithBasePath src="assets/img/logo.svg" alt="logo" />
                </span>
                <span className="logo-sm">
                  <ImageWithBasePath
                    src="assets/img/logo-small.svg"
                    alt="small logo"
                  />
                </span>
              </span>
              {/* Logo Dark */}
              <span className="logo-dark">
                <span className="logo-lg">
                  <ImageWithBasePath
                    src="assets/img/logo-white.svg"
                    alt="dark logo"
                  />
                </span>
              </span>
            </Link>
            {/* Sidebar Mobile Button */}
            <Link
              id="mobile_btn"
              className="mobile-btn"
              to="#sidebar"
              onClick={toggleMobileSidebar}
            >
              <i className="ti ti-menu-deep fs-24" />
            </Link>
            <button className="sidenav-toggle-btn btn p-0" id="toggle_btn2">
              <i className="ti ti-chevron-left-pipe" />
            </button>
            {/* Search */}
            <div className="me-auto d-flex align-items-center header-search d-lg-flex d-none">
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
          </div>
          <div className="d-flex align-items-center">
            {/* Search for Mobile */}
            <div className="header-item d-flex d-lg-none me-2">
              <button
                className="topbar-link btn btn-icon"
                data-bs-toggle="modal"
                data-bs-target="#searchModal"
                type="button"
              >
                <i className="ti ti-search fs-16" />
              </button>
            </div>
            {/* Flag */}
            <div className="header-item">
              <div className="dropdown me-2">
                <button
                  className="topbar-link btn"
                  data-bs-toggle="dropdown"
                  data-bs-offset="0,24"
                  type="button"
                  aria-haspopup="false"
                  aria-expanded="false"
                >
                  <ImageWithBasePath
                    src="assets/img/flags/us.svg"
                    alt="Language"
                    height={16}
                  />
                </button>
                <div className="dropdown-menu dropdown-menu-end">
                  {/* item*/}
                  <Link to="#" className="dropdown-item">
                    <ImageWithBasePath
                      src="assets/img/flags/us.svg"
                      alt=""
                      className="me-1"
                      height={16}
                    />{" "}
                    <span className="align-middle">English</span>
                  </Link>
                  {/* item*/}
                  <Link to="#" className="dropdown-item">
                    <ImageWithBasePath
                      src="assets/img/flags/de.svg"
                      alt=""
                      className="me-1"
                      height={16}
                    />{" "}
                    <span className="align-middle">German</span>
                  </Link>
                  {/* item*/}
                  <Link to="#" className="dropdown-item">
                    <ImageWithBasePath
                      src="assets/img/flags/fr.svg"
                      alt=""
                      className="me-1"
                      height={16}
                    />{" "}
                    <span className="align-middle">French</span>
                  </Link>
                  {/* item*/}
                  <Link to="#" className="dropdown-item">
                    <ImageWithBasePath
                      src="assets/img/flags/ae.svg"
                      alt=""
                      className="me-1"
                      height={16}
                    />{" "}
                    <span className="align-middle">Arabic</span>
                  </Link>
                </div>
              </div>
            </div>
            {/* Full Screen */}
            <div className="header-item">
              <div className="me-2">
                <Link
                  to="#"
                  className="btn topbar-link"
                  id="btnFullscreen"
                  onClick={toggleFullscreen}
                >
                  <i className="ti ti-maximize fs-16" />
                </Link>
              </div>
            </div>
            {/* Light/Dark Mode Button */}
            <div className="header-item d-none d-sm-flex me-2">
              <Link
                to="#"
                id="dark-mode-toggle"
                className={`topbar-link btn btn-icon topbar-link header-togglebtn ${
                  themeSettings["data-bs-theme"] === "dark" ? "activate" : ""
                }`}
                onClick={() => handleUpdateTheme("data-bs-theme", "light")}
              >
                <i className="ti ti-sun fs-16" />
              </Link>
              {/* Light Mode Toggle */}
              <Link
                to="#"
                id="light-mode-toggle"
                className={`topbar-link btn btn-icon topbar-link header-togglebtn ${
                  themeSettings["data-bs-theme"] === "light" ? "activate" : ""
                }`}
                onClick={() => handleUpdateTheme("data-bs-theme", "dark")}
              >
                <i className="ti ti-moon fs-16" />
              </Link>
            </div>
            {/* Calendar */}
            <div className="header-item">
              <div className="me-2">
                <Link to={all_routes.reportCalendar} className="btn topbar-link">
                  <i className="ti ti-calendar-star fs-16" />
                </Link>
              </div>
            </div>
            {/* Notification Dropdown */}
            <div className="header-item">
              <div className="dropdown me-2">
                <button
                  className="topbar-link btn btn-icon topbar-link dropdown-toggle drop-arrow-none"
                  data-bs-toggle="dropdown"
                  data-bs-offset="0,24"
                  type="button"
                  aria-haspopup="false"
                  aria-expanded="false"
                >
                  <i className="ti ti-bell fs-16 animate-ring fs-16" />
                  <span className="notification-badge" />
                </button>
                <div
                  className="dropdown-menu p-0 dropdown-menu-end dropdown-menu-lg"
                  style={{ minHeight: 300 }}
                >
                  <div className="p-2 border-bottom">
                    <div className="row align-items-center">
                      <div className="col">
                        <h6 className="m-0 fs-16 fw-semibold">
                          {" "}
                          Notifications
                        </h6>
                      </div>
                    </div>
                  </div>
                  {/* Notification Body */}
                  <div
                    className="notification-body position-relative z-2 rounded-0"
                    data-simplebar=""
                  >
                    <OverlayScrollbarsComponent style={{height: "270px"}}>
                    {/* Item*/}
                    <div
                      className="dropdown-item notification-item py-3 text-wrap border-bottom"
                      id="notification-1"
                    >
                      <div className="d-flex">
                        <div className="me-2 position-relative flex-shrink-0">
                          <ImageWithBasePath
                            src="assets/img/users/avatar-2.jpg"
                            className="avatar-md rounded-circle"
                            alt=""
                          />
                        </div>
                        <div className="flex-grow-1">
                          <p className="mb-0 fw-medium text-dark">
                            Daniel Martinz
                          </p>
                          <p className="mb-1 text-wrap">
                            <span className="fw-medium text-dark">
                              Daniel Martinz
                            </span>{" "}
                            equested Sick Leave from May 28 2025 to May 29 2025
                          </p>
                          <div className="d-flex justify-content-between align-items-center">
                            <span className="fs-12">
                              <i className="ti ti-clock me-1" />4 min ago
                            </span>
                            <div className="notification-action d-flex align-items-center float-end gap-2">
                              <Link
                                to="#"
                                className="notification-read rounded-circle bg-danger"
                                data-bs-toggle="tooltip"
                                title=""
                                data-bs-original-title="Make as Read"
                                aria-label="Make as Read"
                              />
                              <button
                                className="btn rounded-circle p-0"
                                data-dismissible="#notification-1"
                              >
                                <i className="ti ti-x" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Item*/}
                    <div
                      className="dropdown-item notification-item py-3 text-wrap border-bottom"
                      id="notification-2"
                    >
                      <div className="d-flex">
                        <div className="me-2 position-relative flex-shrink-0">
                          <ImageWithBasePath
                            src="assets/img/users/user-02.jpg"
                            className="avatar-md rounded-circle"
                            alt=""
                          />
                        </div>
                        <div className="flex-grow-1">
                          <p className="mb-0 fw-medium text-dark">
                            Emily Clark
                          </p>
                          <p className="mb-1 text-wrap">
                            Leave for{" "}
                            <span className="fw-medium text-dark">
                              {" "}
                              Emily Clark
                            </span>{" "}
                            has been approved.
                          </p>
                          <div className="d-flex justify-content-between align-items-center">
                            <span className="fs-12">
                              <i className="ti ti-clock me-1" />8 min ago
                            </span>
                            <div className="notification-action d-flex align-items-center float-end gap-2">
                              <Link
                                to="#"
                                className="notification-read rounded-circle bg-danger"
                                data-bs-toggle="tooltip"
                                title=""
                                data-bs-original-title="Make as Read"
                                aria-label="Make as Read"
                              />
                              <button
                                className="btn rounded-circle p-0"
                                data-dismissible="#notification-2"
                              >
                                <i className="ti ti-x" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Item*/}
                    <div
                      className="dropdown-item notification-item py-3 text-wrap border-bottom"
                      id="notification-3"
                    >
                      <div className="d-flex">
                        <div className="me-2 position-relative flex-shrink-0">
                          <ImageWithBasePath
                            src="assets/img/users/user-04.jpg"
                            className="avatar-md rounded-circle"
                            alt=""
                          />
                        </div>
                        <div className="flex-grow-1">
                          <p className="mb-0 fw-medium text-dark"> David</p>
                          <p className="mb-1 text-wrap">
                            Leave request from{" "}
                            <span className="fw-medium text-dark">
                              David Anderson
                            </span>
                            has been rejected.
                          </p>
                          <div className="d-flex justify-content-between align-items-center">
                            <span className="fs-12">
                              <i className="ti ti-clock me-1" />
                              15 min ago
                            </span>
                            <div className="notification-action d-flex align-items-center float-end gap-2">
                              <Link
                                to="#"
                                className="notification-read rounded-circle bg-danger"
                                data-bs-toggle="tooltip"
                                title=""
                                data-bs-original-title="Make as Read"
                                aria-label="Make as Read"
                              />
                              <button
                                className="btn rounded-circle p-0"
                                data-dismissible="#notification-3"
                              >
                                <i className="ti ti-x" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Item*/}
                    <div
                      className="dropdown-item notification-item py-3 text-wrap"
                      id="notification-4"
                    >
                      <div className="d-flex">
                        <div className="me-2 position-relative flex-shrink-0">
                          <ImageWithBasePath
                            src="assets/img/users/user-24.jpg"
                            className="avatar-md rounded-circle"
                            alt=""
                          />
                        </div>
                        <div className="flex-grow-1">
                          <p className="mb-0 fw-medium text-dark">
                            Ann McClure
                          </p>
                          <p className="mb-1 text-wrap">
                            cancelled her appointment scheduled for{" "}
                            <span className="fw-medium text-dark">
                              February 5, 2024
                            </span>
                          </p>
                          <div className="d-flex justify-content-between align-items-center">
                            <span className="fs-12">
                              <i className="ti ti-clock me-1" />
                              20 min ago
                            </span>
                            <div className="notification-action d-flex align-items-center float-end gap-2">
                              <Link
                                to="#"
                                className="notification-read rounded-circle bg-danger"
                                data-bs-toggle="tooltip"
                                title=""
                                data-bs-original-title="Make as Read"
                                aria-label="Make as Read"
                              />
                              <button
                                className="btn rounded-circle p-0"
                                data-dismissible="#notification-4"
                              >
                                <i className="ti ti-x" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    </OverlayScrollbarsComponent>
                  </div>
                  {/* View All*/}
                  <div className="p-2 rounded-bottom border-top text-center">
                    <Link
                      to={all_routes.notifications}
                      className="text-center text-decoration-underline fs-14 mb-0"
                    >
                      View All Notifications
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            {/* Settings */}
            <div className="header-item">
              <div>
                <Link to={all_routes.Settings} className="btn topbar-link">
                  <i className="ti ti-settings fs-16" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* Topbar End */}

      {/* Search Modal */}
      <div className="modal fade" id="searchModal">
        <div className="modal-dialog modal-lg">
          <div className="modal-content bg-transparent">
            <div className="card shadow-none mb-0">
              <div
                className="px-3 py-2 d-flex flex-row align-items-center"
                id="search-top"
              >
                <i className="ti ti-search fs-22" />
                <input
                  type="search"
                  className="form-control border-0"
                  placeholder="Search"
                />
                <button
                  type="button"
                  className="btn p-0"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                >
                  <i className="ti ti-x fs-22" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
