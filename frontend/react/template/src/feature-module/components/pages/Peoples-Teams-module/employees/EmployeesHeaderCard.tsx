import { Link, useLocation } from "react-router-dom";
import SearchInput from "../../../../../core/common/dataTable/dataTableSearch";
import { useTranslation } from "../../../../../core/i18n";
import { all_routes } from "../../../../routes/all_routes";

type HeaderCardProps = {
  searchText: string;
  onSearch: (value: string) => void;
  employeeCount: number;
};

const tabs = [
  { labelKey: "employees.toolbar.tabs.list", to: all_routes.employees },
  { labelKey: "employees.toolbar.tabs.team", to: all_routes.employeesTeam },
  { labelKey: "employees.toolbar.tabs.offices", to: all_routes.employeesOffice },
];

const EmployeesHeaderCard = ({
  searchText,
  onSearch,
  employeeCount,
}: HeaderCardProps) => {
  const location = useLocation();
  const { t } = useTranslation();

  return (
    <div className="employees-header-card mb-4">
      <div className="employees-header-card__bar d-flex align-items-center justify-content-between">
        <div>
          <h5 className="mb-0 fw-semibold">{t("employees.title")}</h5>
          <small className="text-white-50">Vue actualisée dynamiquement</small>
        </div>
        <div className="d-flex align-items-center gap-2">
          <span className="employees-header-card__count">
            {employeeCount} employés
          </span>
          <a
            href="http://127.0.0.1:8000/admin/employees/employee/add/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm btn-outline-light"
          >
            <i className="ti ti-circle-plus me-1" />
            {t("employees.newEmployee")}
          </a>
        </div>
      </div>
      <div className="employees-header-card__body">
        <div className="employees-header-card__breadcrumb d-flex align-items-center gap-1 fs-13 text-muted">
          <i className="ti ti-home" />
          <span>{t("common.home")}</span>
          <span className="text-muted">/</span>
          <span>{t("common.employees")}</span>
        </div>
        <div className="employees-header-card__tabs-row d-flex align-items-center gap-3 flex-wrap mt-3">
          <div className="employees-header-card__tabs d-flex align-items-center gap-2 flex-wrap">
            {tabs.map((tab) => {
              const isActive = location.pathname === tab.to;
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`employees-header-card__tab btn btn-sm ${
                    isActive ? "active" : ""
                  }`}
                >
                  {t(tab.labelKey)}
                </Link>
              );
            })}
          </div>
          <div className="employees-header-card__meta d-flex align-items-center gap-2 flex-wrap">
            <SearchInput value={searchText} onChange={onSearch} />
            <div className="fs-14 text-muted">{employeeCount} employés</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeesHeaderCard;
