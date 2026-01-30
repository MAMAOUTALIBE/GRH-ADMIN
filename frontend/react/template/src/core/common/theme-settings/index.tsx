/* eslint-disable */
// @ts-nocheck
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { resetTheme, updateTheme } from "../../redux/themeSlice";
import ImageWithBasePath from "../../imageWithBasePath";

const ThemeSettings = () => {
  const dispatch = useDispatch();
  const themeSettings = useSelector((state: any) => state.theme.themeSettings);

  useEffect(() => {
    const htmlElement: any = document.documentElement;
    Object.entries(themeSettings).forEach(([key, value]) => {
      if (key.startsWith("--")) {
        htmlElement.style.setProperty(key, value);
      } else {
        htmlElement.setAttribute(key, value);
      }
    });
  }, [themeSettings]);

  const handleUpdateTheme = (key: string, value: string) => {
    if (themeSettings["dir"] === "rtl" && key !== "dir") {
      dispatch(updateTheme({ dir: "ltr" }));
    }
    dispatch(updateTheme({ [key]: value }));
  };

  const handleResetTheme = () => {
    dispatch(resetTheme());
  };

  const columnLabels = [
    "Nom",
    "Intitulé du poste",
    "Type d’emploi",
    "Responsable hiérarchique",
    "Bureau",
    "Équipe",
    "Salaire",
    "Statut",
    "Action",
  ];
  const headerColorOptions = [
    { id: "employeeHeaderRed", label: "Rouge", bg: "#dc2626", text: "#fff" },
    { id: "employeeHeaderIndigo", label: "Indigo", bg: "#1f2ccb", text: "#fff" },
    { id: "employeeHeaderTeal", label: "Teal", bg: "#46b3a0", text: "#fff" },
    { id: "employeeHeaderGold", label: "Doré", bg: "#f2b84b", text: "#1a1200" },
  ];
  const currentHeaderBg =
    themeSettings["--employee-table-header-bg"] || "#dc2626";
  const handleHeaderColorChange = (bg: string, text: string) => {
    handleUpdateTheme("--employee-table-header-bg", bg);
    handleUpdateTheme("--employee-table-header-text", text);
  };

  const cardSurfaceOptions = [
    { id: "cardSurfaceWhite", label: "White", bg: "var(--bs-white)", border: "var(--bs-border-color)" },
    { id: "cardSurfaceBody", label: "Body", bg: "var(--bs-body-bg)", border: "var(--bs-border-color)" },
    { id: "cardSurfaceTertiary", label: "Tertiary", bg: "var(--bs-tertiary-bg)", border: "var(--bs-border-color)" },
  ];
  const currentCardBg = themeSettings["--card-bg"] || "var(--bs-white)";
  const handleCardSurfaceChange = (bg: string, border: string) => {
    handleUpdateTheme("--card-bg", bg);
    handleUpdateTheme("--card-border", border);
  };

  const panelOptions = [
    { id: "panelPrimary", label: "Primaire", headerBg: "var(--bs-primary)", headerText: "var(--bs-white)" },
    { id: "panelSuccess", label: "Succès", headerBg: "var(--bs-success)", headerText: "var(--bs-white)" },
    { id: "panelDark", label: "Sombre", headerBg: "var(--bs-dark)", headerText: "var(--bs-white)" },
  ];
  const currentPanelHeaderBg = themeSettings["--panel-header-bg"] || "var(--bs-primary)";
  const handlePanelChange = (headerBg: string, headerText: string, panelBg: string, border: string) => {
    handleUpdateTheme("--panel-header-bg", headerBg);
    handleUpdateTheme("--panel-header-text", headerText);
    handleUpdateTheme("--panel-bg", panelBg);
    handleUpdateTheme("--panel-border", border);
  };

  const headerCardSurfaceOptions = [
    { id: "employeeHeaderSurfaceBody", label: "Surface principale", value: "var(--bs-body-bg)" },
    { id: "employeeHeaderSurfaceWhite", label: "Surface blanche", value: "var(--bs-white)" },
    { id: "employeeHeaderSurfaceLight", label: "Surface douce", value: "var(--bs-light)" },
  ];

  const headerCardBarOptions = [
    { id: "employeeHeaderBarPrimary", label: "Barre primaire", bg: "var(--bs-primary)", text: "var(--bs-white)" },
    { id: "employeeHeaderBarDark", label: "Barre sombre", bg: "var(--bs-dark)", text: "var(--bs-white)" },
    { id: "employeeHeaderBarTeal", label: "Barre custom", bg: "var(--bs-teal)", text: "var(--bs-white)" },
  ];

  const headerCardAccentOptions = [
    { id: "employeeHeaderAccentTeal", label: "Accent teal", value: "var(--bs-teal)" },
    { id: "employeeHeaderAccentSuccess", label: "Accent succès", value: "var(--bs-success)" },
    { id: "employeeHeaderAccentPrimary", label: "Accent primaire", value: "var(--bs-primary)" },
    { id: "employeeHeaderAccentWarning", label: "Accent warning", value: "var(--bs-warning)" },
    { id: "employeeHeaderAccentDanger", label: "Accent danger", value: "var(--bs-danger)" },
  ];

  /* ---------------- EMPLOYEE DETAILS CARDS OPTIONS ---------------- */

  const currentDetailsMode = themeSettings["--details-card-mode"] || "uniform";
  const currentDetailsAccent = themeSettings["--details-card-accent"] || "var(--bs-primary)";
  const currentAccentInfo = themeSettings["--details-accent-info"] || "var(--bs-info)";
  const currentAccentPosition = themeSettings["--details-accent-position"] || "var(--bs-primary)";
  const currentAccentManager = themeSettings["--details-accent-manager"] || "var(--bs-warning)";
  const currentAccentReport = themeSettings["--details-accent-report"] || "var(--bs-danger)";
  const currentAccentSummary = themeSettings["--details-accent-summary"] || "var(--bs-success)";

  const paletteOptions = [
    { id: "primary", val: "var(--bs-primary)", label: "Primary" },
    { id: "success", val: "var(--bs-success)", label: "Success" },
    { id: "info", val: "var(--bs-info)", label: "Info" },
    { id: "warning", val: "var(--bs-warning)", label: "Warning" },
    { id: "danger", val: "var(--bs-danger)", label: "Danger" },
    { id: "dark", val: "var(--bs-dark)", label: "Dark" },
    { id: "teal", val: "var(--bs-teal)", label: "Teal" },
    { id: "purple", val: "var(--bs-indigo)", label: "Indigo" },
  ];

  const handleDetailsModeChange = (mode: string) => {
    handleUpdateTheme("--details-card-mode", mode);
  };
  const handleDetailsAccentChange = (value: string) => {
    handleUpdateTheme("--details-card-accent", value);
  };
  const handleSectionAccentChange = (varName: string, value: string) => {
    handleUpdateTheme(varName, value);
  };

  const headerCardTabVariants = [
    {
      id: "employeeHeaderTabsPrimary",
      label: "Primary pills",
      bg: "var(--bs-light)",
      text: "var(--bs-dark)",
      activeBg: "var(--bs-primary)",
      activeText: "var(--bs-white)",
    },
    {
      id: "employeeHeaderTabsSubtle",
      label: "Subtle pills",
      bg: "var(--bs-body-bg)",
      text: "var(--bs-dark)",
      activeBg: "var(--bs-success)",
      activeText: "var(--bs-white)",
    },
  ];

  const detailAccentOptions = [
    { id: "detailAccentPrimary", label: "Accent primaire", value: "var(--bs-primary)" },
    { id: "detailAccentSuccess", label: "Accent succès", value: "var(--bs-success)" },
    { id: "detailAccentWarning", label: "Accent warning", value: "var(--bs-warning)" },
    { id: "detailAccentInfo", label: "Accent info", value: "var(--bs-info)" },
    { id: "detailAccentDanger", label: "Accent danger", value: "var(--bs-danger)" },
  ];

  const detailTabsVariants = [
    {
      id: "detailTabsPrimary",
      label: "Primary pills",
      bg: "var(--bs-tertiary-bg)",
      text: "var(--bs-dark)",
      activeBg: "var(--bs-primary)",
      activeText: "var(--bs-white)",
    },
    {
      id: "detailTabsSubtle",
      label: "Subtle pills",
      bg: "var(--bs-light)",
      text: "var(--bs-dark)",
      activeBg: "var(--bs-success)",
      activeText: "var(--bs-white)",
    },
  ];

  const detailSurfaceOptions = [
    {
      id: "detailSurfaceGlobal",
      label: "Surface globale",
      bg: "var(--card-bg)",
      border: "var(--card-border)",
    },
    {
      id: "detailSurfaceWhite",
      label: "Surface blanche",
      bg: "var(--bs-white)",
      border: "var(--bs-border-color)",
    },
    {
      id: "detailSurfaceLight",
      label: "Surface douce",
      bg: "var(--bs-light)",
      border: "var(--bs-border-color)",
    },
  ];

  const currentSurface = themeSettings["--employee-header-card-bg"] || "var(--bs-white)";
  const currentBarBg = themeSettings["--employee-header-bar-bg"] || "var(--bs-primary)";
  const currentAccent = themeSettings["--employee-header-accent"] || "var(--bs-success)";
  const currentTabVariant = headerCardTabVariants.find(
    (variant) =>
      variant.bg === themeSettings["--employee-header-tabs-bg"] &&
      variant.activeBg === themeSettings["--employee-header-tabs-active-bg"]
  );

  const currentDetailAccent = themeSettings["--details-accent"] || "var(--bs-primary)";
  const currentDetailTabVariant = detailTabsVariants.find(
    (variant) =>
      variant.bg === themeSettings["--details-tabs-bg"] &&
      variant.activeBg === themeSettings["--details-tabs-active-bg"]
  );
  const currentDetailSurface = detailSurfaceOptions.find(
    (option) =>
      option.bg === themeSettings["--details-card-bg"] &&
      option.border === themeSettings["--details-card-border"]
  );

  const handleHeaderCardSurfaceChange = (value: string) =>
    handleUpdateTheme("--employee-header-card-bg", value);

  // V2 Header Logic
  const currentHeaderStyleMode = themeSettings["--employee-header-style-mode"] || "both";
  const isChipSubtle = (themeSettings["--employee-header-chip-bg"] || "").includes("var(--bs-tertiary-bg)");

  const handleHeaderStyleChange = (mode: string) => {
    handleUpdateTheme("--employee-header-style-mode", mode);
  };

  const handleHeaderChipStyleChange = (style: string) => {
    if (style === "subtle") {
      handleUpdateTheme("--employee-header-chip-bg", "var(--bs-tertiary-bg)");
      handleUpdateTheme("--employee-header-chip-text", "var(--bs-body-color)");
      handleUpdateTheme("--employee-header-chip-border", "var(--bs-border-color-translucent)");
    } else {
      // Tinted
      handleUpdateTheme("--employee-header-chip-bg", "color-mix(in srgb, var(--employee-header-accent) 10%, var(--bs-card-bg))");
      handleUpdateTheme("--employee-header-chip-text", "var(--employee-header-accent)");
      handleUpdateTheme("--employee-header-chip-border", "color-mix(in srgb, var(--employee-header-accent) 25%, transparent)");
    }
  };

  // Re-link accent change to also update chips if involved
  const handleHeaderCardAccentChange = (value: string) => {
    handleUpdateTheme("--employee-header-accent", value);
    // If chips are tinted, we should re-apply the tint with new color? 
    // Actually if we use var(--employee-header-accent) inside the color-mix string in CSS, it updates automatically.
    // But if we passed literal string to handleUpdateTheme, we rely on the variable reference.
    // The previous logic for tinted used "color-mix(..., var(--employee-header-accent)...)" string literal, 
    // so it will dynamically react to accent change. Good.
  };

  const handleHeaderCardBarChange = (bg: string, text: string) => {
    handleUpdateTheme("--employee-header-bar-bg", bg);
    handleUpdateTheme("--employee-header-bar-text", text);
  };



  const handleHeaderCardTabsChange = (variant: typeof headerCardTabVariants[0]) => {
    handleUpdateTheme("--employee-header-tabs-bg", variant.bg);
    handleUpdateTheme("--employee-header-tabs-text", variant.text);
    handleUpdateTheme("--employee-header-tabs-active-bg", variant.activeBg);
    handleUpdateTheme("--employee-header-tabs-active-text", variant.activeText);
  };

  const handleDetailAccentChange = (value: string) =>
    handleUpdateTheme("--details-accent", value);

  const handleDetailTabsChange = (variant: typeof detailTabsVariants[0]) => {
    handleUpdateTheme("--details-tabs-bg", variant.bg);
    handleUpdateTheme("--details-tabs-text", variant.text);
    handleUpdateTheme("--details-tabs-active-bg", variant.activeBg);
    handleUpdateTheme("--details-tabs-active-text", variant.activeText);
  };

  const handleDetailSurfaceChange = (bg: string, border: string) => {
    handleUpdateTheme("--details-card-bg", bg);
    handleUpdateTheme("--details-card-border", border);
  };

  /* ---------------- NEW EMPLOYEE TABS LOGIC ---------------- */
  const tabAccentOptions = [
    { id: "tabAccentPrimary", label: "Primary", value: "var(--bs-primary)" },
    { id: "tabAccentSuccess", label: "Success", value: "var(--bs-success)" },
    { id: "tabAccentInfo", label: "Info", value: "var(--bs-info)" },
    { id: "tabAccentWarning", label: "Warning", value: "var(--bs-warning)" },
    { id: "tabAccentDanger", label: "Danger", value: "var(--bs-danger)" },
    { id: "tabAccentDark", label: "Dark", value: "var(--bs-dark)" },
  ];

  const currentTabAccent = themeSettings["--details-tab-accent"] || "var(--bs-primary)";
  const currentTabStyle = themeSettings["--details-tab-style"] || "tinted";
  const currentTabRadius = themeSettings["--details-tab-radius"] || "16px";

  const handleTabAccentChange = (val: string) => {
    handleUpdateTheme("--details-tab-accent", val);
    // If tinted, update bg
    const style = themeSettings["--details-tab-style"] || "tinted";
    if (style === "tinted" && val.startsWith("var(--bs-") && val.endsWith(")")) {
      handleUpdateTheme("--details-tab-active-bg", val.replace(")", "-bg-subtle)"));
    }
  };

  const handleTabStyleChange = (style: string) => {
    handleUpdateTheme("--details-tab-style", style);
    if (style === "subtle") {
      handleUpdateTheme("--details-tab-active-bg", "var(--bs-white)");
    } else {
      const accent = themeSettings["--details-tab-accent"] || "var(--bs-primary)";
      if (accent.startsWith("var(--bs-") && accent.endsWith(")")) {
        handleUpdateTheme("--details-tab-active-bg", accent.replace(")", "-bg-subtle)"));
      }
    }
  };

  const handleTabRadiusChange = (radius: string) => {
    handleUpdateTheme("--details-tab-radius", radius);
  };
  return (
    <>
      <div className="sidebar-contact">
        <div
          className="toggle-theme"
          data-bs-toggle="offcanvas"
          data-bs-target="#theme-settings-offcanvas"
        >
          <i className="ti ti-settings" />
        </div>
      </div>
      <div
        className="sidebar-themesettings offcanvas offcanvas-end"
        tabIndex={-1}
        id="theme-settings-offcanvas"
      >
        <div className="d-flex align-items-center gap-2 px-3 py-3 offcanvas-header border-bottom bg-primary">
          <h5 className="flex-grow-1 text-white mb-0">Theme Customizer</h5>
          <button
            type="button"
            className="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
        <div className="offcanvas-body h-100" data-simplebar="">
          <div className="accordion accordion-bordered">
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button fw-semibold fs-16"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#modesetting"
                  aria-expanded="true"
                >
                  Color Mode
                </button>
              </h2>
              <div
                id="modesetting"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body">
                  <div className="row g-3">
                    <div className="col-6">
                      <div className="form-check card-radio"
                        onClick={() => handleUpdateTheme("data-bs-theme", "light")}
                      >
                        <input
                          className="form-check-input"
                          type="radio"
                          name="data-bs-theme"
                          id="layout-color-light"
                          defaultValue="light"
                          checked={
                            themeSettings["data-bs-theme"] === "light"
                          }
                        />
                        <label
                          className="form-check-label p-2 w-100 d-flex justify-content-center align-items-center"
                          htmlFor="layout-color-light"
                        >
                          <i className="ti ti-sun me-1" />
                          Light
                        </label>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="form-check card-radio"
                        onClick={() => handleUpdateTheme("data-bs-theme", "dark")}>
                        <input
                          className="form-check-input"
                          type="radio"
                          name="data-bs-theme"
                          id="layout-color-dark"
                          defaultValue="dark"
                          checked={
                            themeSettings["data-bs-theme"] === "dark"
                          }
                        />
                        <label
                          className="form-check-label p-2 w-100 d-flex justify-content-center align-items-center"
                          htmlFor="layout-color-dark"
                        >
                          <i className="ti ti-moon me-1" />
                          Dark
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button fw-semibold fs-16"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#layoutsetting"
                  aria-expanded="true"
                  aria-controls="collapsecustomicon1One"
                >
                  Select Layouts
                </button>
              </h2>
              <div
                id="layoutsetting"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body">
                  <div className="theme-content">
                    <div className="row g-3">
                      <div className="col-4">
                        <div className="theme-layout" onClick={() => handleUpdateTheme("data-layout", "default")}>
                          <input
                            type="radio"
                            name="data-layout"
                            id="defaultLayout"
                            defaultValue="default"
                            defaultChecked
                            checked={
                              themeSettings["data-layout"] === "default"
                            }
                          />
                          <label htmlFor="defaultLayout" >
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="ti ti-check" />
                              </span>
                              <ImageWithBasePath
                                src="assets/img/theme/default.svg"
                                alt="img"
                              />
                            </span>
                            <span className="layout-type">Default</span>
                          </label>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="theme-layout" onClick={() => handleUpdateTheme("data-layout", "mini")}
                        >
                          <input
                            type="radio"
                            name="data-layout"
                            id="miniLayout"
                            defaultValue="mini"
                            checked={
                              themeSettings["data-layout"] === "mini"
                            }
                          />
                          <label htmlFor="miniLayout">
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="ti ti-check" />
                              </span>
                              <ImageWithBasePath
                                src="assets/img/theme/mini.svg"
                                alt="img"
                              />
                            </span>
                            <span className="layout-type">Mini</span>
                          </label>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="theme-layout" onClick={() => handleUpdateTheme("data-layout", "hoverview")}>
                          <input
                            type="radio"
                            name="data-layout"
                            id="hoverviewLayout"
                            defaultValue="hoverview"
                            checked={
                              themeSettings["data-layout"] === "hoverview"
                            }
                          />
                          <label htmlFor="hoverviewLayout">
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="ti ti-check" />
                              </span>
                              <ImageWithBasePath
                                src="assets/img/theme/mini.svg"
                                alt="img"
                              />
                            </span>
                            <span className="layout-type">Hover View</span>
                          </label>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="theme-layout" onClick={() => handleUpdateTheme("data-layout", "hidden")}>
                          <input
                            type="radio"
                            name="data-layout"
                            id="hiddenLayout"
                            defaultValue="hidden"
                            checked={
                              themeSettings["data-layout"] === "hidden"
                            }
                          />
                          <label htmlFor="hiddenLayout">
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="ti ti-check" />
                              </span>
                              <ImageWithBasePath
                                src="assets/img/theme/full-width.svg"
                                alt="img"
                              />
                            </span>
                            <span className="layout-type">Hidden</span>
                          </label>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="theme-layout" onClick={() => handleUpdateTheme("data-layout", "full-width")}>
                          <input
                            type="radio"
                            name="data-layout"
                            id="full-widthLayout"
                            defaultValue="full-width"
                            checked={
                              themeSettings["data-layout"] === "full-width"
                            }
                          />
                          <label htmlFor="full-widthLayout">
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="ti ti-check" />
                              </span>
                              <ImageWithBasePath
                                src="assets/img/theme/full-width.svg"
                                alt="img"
                              />
                            </span>
                            <span className="layout-type">Full Width</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button fw-semibold fs-16"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#sidebarcolorsetting"
                  aria-expanded="true"
                >
                  Sidebar Color
                </button>
              </h2>
              <div
                id="sidebarcolorsetting"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body">
                  <div className="theme-content">
                    <h6 className="fs-14 fw-medium mb-2">Solid Colors</h6>
                    <div className="d-flex align-items-center flex-wrap mb-1">
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "light")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="lightSidebar"
                          defaultValue="light"
                          defaultChecked
                          checked={
                            themeSettings["data-sidebar"] === "light"
                          }
                        />
                        <label
                          htmlFor="lightSidebar"
                          className="d-block rounded mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "sidebar2")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="sidebar2Sidebar"
                          defaultValue="sidebar2"
                          checked={
                            themeSettings["data-sidebar"] === "sidebar2"
                          }
                        />
                        <label
                          htmlFor="sidebar2Sidebar"
                          className="d-block rounded bg-light mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "sidebar3")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="sidebar3Sidebar"
                          defaultValue="sidebar3"
                          checked={
                            themeSettings["data-sidebar"] === "sidebar3"
                          }
                        />
                        <label
                          htmlFor="sidebar3Sidebar"
                          className="d-block rounded bg-dark mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "sidebar4")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="sidebar4Sidebar"
                          defaultValue="sidebar4"
                          checked={
                            themeSettings["data-sidebar"] === "sidebar4"
                          }
                        />
                        <label
                          htmlFor="sidebar4Sidebar"
                          className="d-block rounded bg-primary mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "sidebar5")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="sidebar5Sidebar"
                          defaultValue="sidebar5"
                          checked={
                            themeSettings["data-sidebar"] === "sidebar5"
                          }
                        />
                        <label
                          htmlFor="sidebar5Sidebar"
                          className="d-block rounded bg-secondary mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "sidebar6")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="sidebar6Sidebar"
                          defaultValue="sidebar6"
                          checked={
                            themeSettings["data-sidebar"] === "sidebar6"
                          }
                        />
                        <label
                          htmlFor="sidebar6Sidebar"
                          className="d-block rounded bg-info mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "sidebar7")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="sidebar7Sidebar"
                          defaultValue="sidebar7"
                          checked={
                            themeSettings["data-sidebar"] === "sidebar7"
                          }
                        />
                        <label
                          htmlFor="sidebar7Sidebar"
                          className="d-block rounded bg-indigo mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1" onClick={() => handleUpdateTheme("data-sidebar", "sidebar8")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="sidebar8Sidebar"
                          defaultValue="sidebar8"
                          checked={
                            themeSettings["data-sidebar"] === "sidebar8"
                          }
                        />
                        <label
                          htmlFor="sidebar8Sidebar"
                          className="d-block rounded bg-teal mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                    </div>
                    <h6 className="fs-14 fw-medium mb-2">Gradient Colors</h6>
                    <div className="d-flex align-items-center flex-wrap">
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "gradientsidebar1")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="gradientsidebar1Sidebar"
                          defaultValue="gradientsidebar1"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar1"
                          }
                        />
                        <label
                          htmlFor="gradientsidebar1Sidebar"
                          className="d-block rounded bg-primary-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "gradientsidebar2")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="gradientsidebar2Sidebar"
                          defaultValue="gradientsidebar2"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar2"
                          }
                        />
                        <label
                          htmlFor="gradientsidebar2Sidebar"
                          className="d-block rounded bg-secondary-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "gradientsidebar3")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="gradientsidebar3Sidebar"
                          defaultValue="gradientsidebar3"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar3"
                          }
                        />
                        <label
                          htmlFor="gradientsidebar3Sidebar"
                          className="d-block rounded bg-dark-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "gradientsidebar4")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="gradientsidebar4Sidebar"
                          defaultValue="gradientsidebar4"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar4"
                          }
                        />
                        <label
                          htmlFor="gradientsidebar4Sidebar"
                          className="d-block rounded bg-purple-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "gradientsidebar4")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="gradientsidebar5Sidebar"
                          defaultValue="gradientsidebar5"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar5"
                          }
                        />
                        <label
                          htmlFor="gradientsidebar5Sidebar"
                          className="d-block rounded bg-orange-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "gradientsidebar6")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="gradientsidebar6Sidebar"
                          defaultValue="gradientsidebar6"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar6"
                          }
                        />
                        <label
                          htmlFor="gradientsidebar6Sidebar"
                          className="d-block rounded bg-info-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1 me-2" onClick={() => handleUpdateTheme("data-sidebar", "gradientsidebar7")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="gradientsidebar7Sidebar"
                          defaultValue="gradientsidebar7"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar7"
                          }
                        />
                        <label
                          htmlFor="gradientsidebar7Sidebar"
                          className="d-block rounded bg-indigo-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect m-1" onClick={() => handleUpdateTheme("data-sidebar", "gradientsidebar8")}>
                        <input
                          type="radio"
                          name="data-sidebar"
                          id="gradientsidebar8Sidebar"
                          defaultValue="gradientsidebar8"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar8"
                          }
                        />
                        <label
                          htmlFor="gradientsidebar8Sidebar"
                          className="d-block rounded bg-teal-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button fw-semibold fs-16"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#colorsetting"
                  aria-expanded="true"
                >
                  Top Bar Color
                </button>
              </h2>
              <div
                id="colorsetting"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body pb-1">
                  <div className="theme-content">
                    <h6 className="fs-14 fw-medium mb-2">Solid Colors</h6>
                    <div className="d-flex align-items-center flex-wrap topbar-background mb-1">
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "white")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="whiteTopbar"
                          defaultValue="white"
                          defaultChecked
                          checked={
                            themeSettings["data-topbar"] === "white"
                          }
                        />
                        <label htmlFor="whiteTopbar" className="white-topbar">
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "topbar1")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="topbar1Topbar"
                          defaultValue="topbar1"
                          checked={
                            themeSettings["data-topbar"] === "topbar1"
                          }
                        />
                        <label htmlFor="topbar1Topbar" className="bg-light">
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "topbar2")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="topbar2Topbar"
                          defaultValue="topbar2"
                          checked={
                            themeSettings["data-topbar"] === "topbar2"
                          }
                        />
                        <label htmlFor="topbar2Topbar" className="bg-dark">
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "topbar3")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="topbar3Topbar"
                          defaultValue="topbar3"
                          checked={
                            themeSettings["data-topbar"] === "topbar3"
                          }
                        />
                        <label htmlFor="topbar3Topbar" className="bg-primary">
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "topbar4")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="topbar4Topbar"
                          defaultValue="topbar4"
                          checked={
                            themeSettings["data-topbar"] === "topbar4"
                          }
                        />
                        <label htmlFor="topbar4Topbar" className="bg-secondary">
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "topbar5")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="topbar5Topbar"
                          defaultValue="topbar5"
                          checked={
                            themeSettings["data-topbar"] === "topbar5"
                          }
                        />
                        <label htmlFor="topbar5Topbar" className="bg-info">
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "topbar6")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="topbar6Topbar"
                          defaultValue="topbar6"
                          checked={
                            themeSettings["data-topbar"] === "topbar6"
                          }
                        />
                        <label htmlFor="topbar6Topbar" className="bg-indigo">
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3" onClick={() => handleUpdateTheme("data-topbar", "topbar7")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="topbar7Topbar"
                          defaultValue="topbar7"
                          checked={
                            themeSettings["data-topbar"] === "topbar7"
                          }
                        />
                        <label htmlFor="topbar7Topbar" className="bg-teal">
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                    </div>
                    <h6 className="fs-14 fw-medium mb-2">Gradient Colors</h6>
                    <div className="d-flex align-items-center flex-wrap topbar-background">
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "gradienttopbar1")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="gradienttopbar1Topbar"
                          defaultValue="gradienttopbar1"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar1"
                          }
                        />
                        <label
                          htmlFor="gradienttopbar1Topbar"
                          className="bg-primary-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "gradienttopbar2")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="gradienttopbar2Topbar"
                          defaultValue="gradienttopbar2"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar2"
                          }
                        />
                        <label
                          htmlFor="gradienttopbar2Topbar"
                          className="bg-secondary-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "gradienttopbar3")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="gradienttopbar3Topbar"
                          defaultValue="gradienttopbar3"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar3"
                          }
                        />
                        <label
                          htmlFor="gradienttopbar3Topbar"
                          className="bg-dark-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "gradienttopbar4")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="gradienttopbar4Topbar"
                          defaultValue="gradienttopbar4"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar4"
                          }
                        />
                        <label
                          htmlFor="gradienttopbar4Topbar"
                          className="bg-purple-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "gradienttopbar5")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="gradienttopbar5Topbar"
                          defaultValue="gradienttopbar5"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar5"
                          }
                        />
                        <label
                          htmlFor="gradienttopbar5Topbar"
                          className="bg-orange-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "gradienttopbar6")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="gradienttopbar6Topbar"
                          defaultValue="gradienttopbar6"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar6"
                          }
                        />
                        <label
                          htmlFor="gradienttopbar6Topbar"
                          className="bg-info-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3 me-3" onClick={() => handleUpdateTheme("data-topbar", "gradienttopbar7")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="gradienttopbar7Topbar"
                          defaultValue="gradienttopbar7"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar7"
                          }
                        />
                        <label
                          htmlFor="gradienttopbar7Topbar"
                          className="bg-indigo-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                      <div className="theme-colorselect mb-3 me-0" onClick={() => handleUpdateTheme("data-topbar", "gradienttopbar8")}>
                        <input
                          type="radio"
                          name="data-topbar"
                          id="gradienttopbar8Topbar"
                          defaultValue="gradienttopbar8"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar8"
                          }
                        />
                        <label
                          htmlFor="gradienttopbar8Topbar"
                          className="bg-teal-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="ti ti-check" />
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button fw-semibold fs-16"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#sidebarcolor"
                  aria-expanded="true"
                >
                  Theme Colors
                </button>
              </h2>
              <div
                id="sidebarcolor"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body pb-2">
                  <div className="theme-content">
                    <div className="d-flex align-items-center flex-wrap">
                      <div className="theme-colorsset me-2 mb-2" onClick={() => handleUpdateTheme("data-color", "primary")}>
                        <input
                          type="radio"
                          name="data-color"
                          id="primaryColor"
                          defaultValue="primary"
                          defaultChecked
                          checked={
                            themeSettings["data-color"] === "primary"
                          }
                        />
                        <label htmlFor="primaryColor" className="primary-clr" />
                      </div>
                      <div className="theme-colorsset me-2 mb-2" onClick={() => handleUpdateTheme("data-color", "secondary")}>
                        <input
                          type="radio"
                          name="data-color"
                          id="secondaryColor"
                          defaultValue="secondary"
                          checked={
                            themeSettings["data-color"] === "secondary"
                          }
                        />
                        <label
                          htmlFor="secondaryColor"
                          className="secondary-clr"
                        />
                      </div>
                      <div className="theme-colorsset me-2 mb-2" onClick={() => handleUpdateTheme("data-color", "orange")}>
                        <input
                          type="radio"
                          name="data-color"
                          id="orangeColor"
                          defaultValue="orange"
                          checked={
                            themeSettings["data-color"] === "orange"
                          }
                        />
                        <label htmlFor="orangeColor" className="orange-clr" />
                      </div>
                      <div className="theme-colorsset me-2 mb-2" onClick={() => handleUpdateTheme("data-color", "teal")}>
                        <input
                          type="radio"
                          name="data-color"
                          id="tealColor"
                          defaultValue="teal"
                          checked={
                            themeSettings["data-color"] === "teal"
                          }
                        />
                        <label htmlFor="tealColor" className="teal-clr" />
                      </div>
                      <div className="theme-colorsset me-2 mb-2">
                        <input
                          type="radio"
                          name="data-color"
                          id="purpleColor"
                          defaultValue="purple"
                        />
                        <label htmlFor="purpleColor" className="purple-clr" />
                      </div>
                      <div className="theme-colorsset me-2 mb-2" onClick={() => handleUpdateTheme("data-color", "indigo")}>
                        <input
                          type="radio"
                          name="data-color"
                          id="indigoColor"
                          defaultValue="indigo"
                          checked={
                            themeSettings["data-color"] === "indigo"
                          }
                        />
                        <label htmlFor="indigoColor" className="indigo-clr" />
                      </div>
                      <div className="theme-colorsset mb-2" onClick={() => handleUpdateTheme("data-color", "info")}>
                        <input
                          type="radio"
                          name="data-color"
                          id="infoColor"
                          defaultValue="info"
                          checked={
                            themeSettings["data-color"] === "info"
                          }
                        />
                        <label htmlFor="infoColor" className="info-clr" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="d-flex align-items-center gap-2 px-3 py-2 offcanvas-header border-top">
            <button
              type="button"
              className="btn w-50 btn-light"
              id="reset-layout"
              onClick={handleResetTheme}
            >
              <i className="ti ti-restore me-1" />
              Reset
            </button>
            <button type="button" className="btn w-50 btn-primary">
              Buy Product
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ThemeSettings;
