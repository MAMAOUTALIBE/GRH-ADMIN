import EmployeeAvatar from "../../../../../../core/common/employee-avatar";
import type { DashboardActivity } from "./types";

type RecentActivitiesCardProps = {
  items?: DashboardActivity[];
  loading?: boolean;
};

const formatDateTime = (value?: string | null) => {
  if (!value) {
    return "—";
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return "—";
  }
  return parsed.toLocaleString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const RecentActivitiesCard = ({ items = [], loading = false }: RecentActivitiesCardProps) => {
  return (
    <div className="card shadow flex-fill">
      <div className="card-header">
        <h6 className="fw-bold mb-0">Recent Activities</h6>
      </div>
      <div className="card-body">
        {loading ? (
          <div className="d-flex justify-content-center py-4">
            <span className="spinner-border text-primary" role="status" aria-hidden="true" />
          </div>
        ) : items.length ? (
          items.map((activity, index) => {
            const key =
              activity.id ??
              activity.createdAt ??
              activity.actorName ??
              `activity-${index}`;
            return (
              <div key={key} className="d-flex gap-3 mb-3">
                <EmployeeAvatar
                  photoUrl={activity.actorAvatarUrl}
                  name={activity.actorName ?? activity.type ?? "Activité"}
                  width={44}
                  height={44}
                />
                <div className="flex-fill">
                  <p className="fw-semibold mb-1">{activity.actorName ?? "—"}</p>
                  <p
                    className="mb-1 fs-13 text-truncate text-muted"
                    style={{ maxWidth: 280 }}
                  >
                    {activity.message ?? "Sans description"}
                  </p>
                  <small className="text-muted">{formatDateTime(activity.createdAt)}</small>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center text-muted py-4">Aucune activité récente</div>
        )}
      </div>
    </div>
  );
};

export default RecentActivitiesCard;
