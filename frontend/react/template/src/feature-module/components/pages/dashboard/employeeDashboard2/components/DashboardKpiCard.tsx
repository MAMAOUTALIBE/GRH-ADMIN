import type { ReactNode } from "react";

type DashboardKpiCardProps = {
  title: string;
  value?: ReactNode;
  icon?: ReactNode;
  loading?: boolean;
  variant?: string;
};

const DashboardKpiCard = ({
  title,
  value,
  icon,
  loading = false,
  variant = "bg-primary",
}: DashboardKpiCardProps) => {
  const shouldDisplayValue =
    value !== undefined && value !== null && (typeof value !== "string" || value.trim().length);

  return (
    <div className="col-lg-3 col-sm-6">
      <div className={`card border-0 text-white h-100 ${variant}`}>
        <div className="card-body d-flex align-items-center justify-content-between">
          <div>
            <p className="mb-1 text-white-75 text-uppercase fs-12">{title}</p>
            <h4 className="fw-bold mb-0">
              {loading ? (
                <span
                  className="spinner-border spinner-border-sm text-white"
                  role="status"
                  aria-hidden="true"
                />
              ) : shouldDisplayValue ? (
                value
              ) : (
                <span className="opacity-75">—</span>
              )}
            </h4>
          </div>
          <div className="avatar avtar-lg bg-white text-dark d-flex align-items-center justify-content-center">
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardKpiCard;
