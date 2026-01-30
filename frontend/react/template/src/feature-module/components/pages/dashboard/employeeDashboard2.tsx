import { Link, useNavigate } from "react-router-dom";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { all_routes } from "../../../routes/all_routes";
import DashboardKpiCard from "./employeeDashboard2/components/DashboardKpiCard";
import EmployeesDonutChart from "./employeeDashboard2/components/EmployeesDonutChart";
import SalaryByUnitBarChart from "./employeeDashboard2/components/SalaryByUnitBarChart";
import TeamLeadsCard from "./employeeDashboard2/components/TeamLeadsCard";
import RecentActivitiesCard from "./employeeDashboard2/components/RecentActivitiesCard";
import UpcomingLeavesCard from "./employeeDashboard2/components/UpcomingLeavesCard";
import type { DashboardPayload } from "./employeeDashboard2/components/types";
import { fetchDashboardData, type DashboardRole } from "../../../../core/services/dashboard.service";

const numberFormatter = new Intl.NumberFormat("fr-FR");
const currencyFormatter = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const formatCountValue = (value?: number | null) =>
  typeof value === "number" ? numberFormatter.format(value) : null;

const formatCurrencyValue = (value?: number | null) =>
  typeof value === "number" ? currencyFormatter.format(value) : null;

const EmployeeDashboard2 = () => {
  const [role, setRole] = useState<DashboardRole>("admin");
  const [dashboardData, setDashboardData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const mountedRef = useRef(true);
  const navigate = useNavigate();

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = (await fetchDashboardData(role)) as DashboardPayload;
      if (!mountedRef.current) {
        return;
      }
      setDashboardData(payload ?? null);
    } catch (fetchError) {
      if (!mountedRef.current) {
        return;
      }
      setDashboardData(null);
      const message =
        fetchError instanceof Error
          ? fetchError.message
          : "Impossible de charger les données du tableau de bord.";
      setError(message);
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, [role, mountedRef]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const kpiCards = useMemo(() => {
    const kpis = dashboardData?.kpis;
    return [
      {
        title: "Employees",
        value: formatCountValue(kpis?.employeesCount),
        variant: "bg-teal",
        icon: <i className="ti ti-users fs-3" />,
      },
      {
        title: "Companies",
        value: formatCountValue(kpis?.companiesCount),
        variant: "bg-primary",
        icon: <i className="ti ti-building fs-3" />,
      },
      {
        title: "Leaves",
        value: formatCountValue(kpis?.leavesCount),
        variant: "bg-orange",
        icon: <i className="ti ti-plant fs-3" />,
      },
      {
        title: "Salary",
        value: formatCurrencyValue(kpis?.salaryTotal),
        variant: "bg-success",
        icon: <i className="ti ti-wallet fs-3" />,
      },
    ];
  }, [dashboardData]);

  const handleRoleChange = (nextRole: DashboardRole) => {
    if (nextRole === role) {
      return;
    }
    setRole(nextRole);
  };

  const handleTeamManage = () => navigate(all_routes.manageTeamLead);
  const handleLeaveManage = () => navigate(all_routes.leaves);

  return (
    <>
      {/* ========================
          Start Page Content
        ========================= */}
      <div className="page-wrapper">
        <div className="content pb-0">
          <div>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb breadcrumb-divide p-0">
                <li className="breadcrumb-item d-flex align-items-center">
                  <Link to={all_routes.dashboard}>
                    <i className="ti ti-home me-1" />
                    Home
                  </Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  Dashboard
                </li>
              </ol>
            </nav>
          </div>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3 pb-1">
            <div className="btn-group" role="group">
              <button
                type="button"
                className={`btn btn-sm ${role === "admin" ? "btn-dark" : "btn-outline-white bg-light"
                  }`}
                onClick={() => handleRoleChange("admin")}
              >
                Admin Dashboard
              </button>
              <button
                type="button"
                className={`btn btn-sm ${role === "employee" ? "btn-dark" : "btn-outline-white bg-light"
                  }`}
                onClick={() => handleRoleChange("employee")}
              >
                Employee Dashboard
              </button>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              disabled={loading}
              onClick={loadDashboard}
            >
              {loading ? "Chargement..." : "Actualiser"}
            </button>
          </div>
          {error && (
            <div className="alert alert-danger py-2 px-3 my-3 d-flex align-items-center justify-content-between flex-wrap gap-2">
              <div className="d-flex align-items-center gap-2">
                <i className="ti ti-alert-circle" />
                <span className="mb-0">{error}</span>
              </div>
              <button type="button" className="btn btn-sm btn-light" onClick={loadDashboard}>
                Réessayer
              </button>
            </div>
          )}
          <div className="row">
            {kpiCards.map((card) => (
              <DashboardKpiCard key={card.title} {...card} loading={loading} />
            ))}
          </div>
          <div className="row">
            <div className="col-lg-6">
              <div className="card shadow">
                <div className="card-header">
                  <h6 className="fw-bold mb-0">Total Employees</h6>
                </div>
                <div className="card-body">
                  <EmployeesDonutChart data={dashboardData?.employeesByDepartment} loading={loading} />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="card shadow">
                <div className="card-header">
                  <h6 className="fw-bold mb-0">Total Salary By Unit</h6>
                </div>
                <div className="card-body">
                  <SalaryByUnitBarChart data={dashboardData?.salaryByUnitMonthly} loading={loading} />
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-4 d-flex">
              <TeamLeadsCard
                items={dashboardData?.teamLeads}
                loading={loading}
                onManage={handleTeamManage}
              />
            </div>
            <div className="col-xl-4 d-flex">
              <RecentActivitiesCard
                items={dashboardData?.recentActivities}
                loading={loading}
              />
            </div>
            <div className="col-xl-4 d-flex">
              <UpcomingLeavesCard
                items={dashboardData?.upcomingLeaves}
                loading={loading}
                onManage={handleLeaveManage}
              />
            </div>
          </div>
        </div>
        <div className="footer d-flex align-items-center justify-content-between flex-column flex-sm-row row-gap-2 border-top py-2 px-3">
          <p className="text-dark mb-0">
            2025 ©
            <Link to="#" className="link-primary">
              PRIMATURE
            </Link>
            , All Rights Reserved
          </p>
          <p className="text-dark mb-0">
            Design &amp; Developed by
            <Link
              to="https://dreamstechnologies.com/"
              target="_blank"
              className="link-primary"
            >
              PRIMATURE
            </Link>
          </p>
        </div>
      </div>
      {/* ========================
          End Page Content
        ========================= */}
    </>
  );
};

export default EmployeeDashboard2;
