import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation } from "react-router";
import Header from "../../core/common/header/header";
import ThemeSettings from "../../core/common/theme-settings";
import Sidebar from "../../core/common/sidebar/sidebar";
import { useEffect } from "react";
import { resetMobileSidebar } from "../../core/redux/sidebarSlice";
import Header2 from "../../core/common/header/header2";
import Header3 from "../../core/common/header/header3";

const Feature = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const themeSettings = useSelector((state: any) => state.theme.themeSettings);
  const { miniSidebar, mobileSidebar, expandMenu } = useSelector(
    (state: any) => state.sidebarSlice
  );

  const dataLayout = themeSettings["data-layout"];
  const dataWidth = themeSettings["data-width"];
  const dataSize = themeSettings["data-size"];
  const dir = themeSettings["dir"];

  useEffect(() => {
    dispatch(resetMobileSidebar());
  }, [location.pathname, dispatch]);

  return (
    <>
      <div
        className={`
        ${
          miniSidebar || dataLayout === "mini" || dataSize === "compact"
            ? "mini-sidebar"
            : ""
        }
        ${
          (expandMenu && miniSidebar) || (expandMenu && dataLayout === "mini")
            ? "expand-menu"
            : ""
        }
        ${mobileSidebar ? "menu-opened slide-nav" : ""}
        ${dataWidth === "box" ? "layout-box-mode mini-sidebar" : ""}
        ${dir === "rtl" ? "layout-mode-rtl" : ""}
      ${location.pathname === "/index-3" ? "dashboard-vertical" : ""}`}
      >
        <div className="main-wrapper">
          
         {!(
            location.pathname === "/index-3" ||
            location.pathname === "/index-4" ||
            location.pathname === "/employee-dashboard-3" ||
            location.pathname === "/employee-dashboard-4"
          ) ? (
            <>
              <Header />
              <Sidebar />
              <ThemeSettings />
            </>
          ) : location.pathname === "/index-3" || location.pathname === "/employee-dashboard-3" ? (
            <Header2 />
          ) : location.pathname === "/index-4" || location.pathname === "/employee-dashboard-4" ? (
            <Header3 />
          ) : null}
          <Outlet />
        </div>
        <div
          className={`sidebar-overlay${mobileSidebar ? " opened" : ""}`}
        ></div>
      </div>
    </>
  );
};

export default Feature;
