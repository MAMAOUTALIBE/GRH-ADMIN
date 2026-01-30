import EmployeeAvatar from "../../../../../../core/common/employee-avatar";
import type { DashboardLeave } from "./types";

const formatDateValue = (value?: string | null) => {
  if (!value) {
    return null;
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
  });
};

type UpcomingLeavesCardProps = {
  items?: DashboardLeave[];
  loading?: boolean;
  onManage: () => void;
};

const UpcomingLeavesCard = ({ items = [], loading = false, onManage }: UpcomingLeavesCardProps) => {
  const formatRange = (leave: DashboardLeave) => {
    const from = formatDateValue(leave.from);
    const to = formatDateValue(leave.to);
    if (!from && !to) {
      return "—";
    }
    if (from && to) {
      return `${from} – ${to}`;
    }
    return from || to || "—";
  };

  return (
    <div className="card shadow flex-fill">
      <div className="card-header d-flex align-items-center justify-content-between">
        <h6 className="fw-bold mb-0">Upcoming Leaves</h6>
        <button type="button" className="btn btn-sm btn-outline-primary" onClick={onManage}>
          Manage Leave
        </button>
      </div>
      <div className="card-body">
        {loading ? (
          <div className="d-flex justify-content-center py-4">
            <span className="spinner-border text-primary" role="status" aria-hidden="true" />
          </div>
        ) : items.length ? (
          items.map((leave, index) => {
            const key =
              leave.id ??
              leave.employeeName ??
              leave.employeeAvatarUrl ??
              `leave-${index}`;
            return (
              <div
                key={key}
                className="d-flex align-items-center justify-content-between mb-3"
              >
                <div className="d-flex align-items-center gap-2">
                  <EmployeeAvatar
                    photoUrl={leave.employeeAvatarUrl}
                    name={leave.employeeName ?? "Employé"}
                    width={44}
                    height={44}
                  />
                  <div>
                    <p className="fw-semibold mb-1">{leave.employeeName ?? "—"}</p>
                    <small className="text-muted">{formatRange(leave)}</small>
                  </div>
                </div>
                <span className="badge badge-soft-warning">
                  {leave.status ?? "—"}
                </span>
              </div>
            );
          })
        ) : (
          <div className="text-center text-muted py-4">Aucun congé imminent</div>
        )}
      </div>
    </div>
  );
};

export default UpcomingLeavesCard;
