import { Link } from "react-router-dom";
import EmployeeAvatar from "../../../../../../core/common/employee-avatar";
import { all_routes } from "../../../../../routes/all_routes";
import type { DashboardTeamLead } from "./types";

type TeamLeadsCardProps = {
  items?: DashboardTeamLead[];
  loading?: boolean;
  onManage: () => void;
};

const TeamLeadsCard = ({ items = [], loading = false, onManage }: TeamLeadsCardProps) => {
  return (
    <div className="card shadow flex-fill">
      <div className="card-header d-flex align-items-center justify-content-between">
        <h6 className="fw-bold mb-0">Team Leads</h6>
        <button type="button" className="btn btn-sm btn-outline-primary" onClick={onManage}>
          Manage Team
        </button>
      </div>
      <div className="card-body">
        {loading ? (
          <div className="d-flex justify-content-center py-4">
            <span className="spinner-border text-primary" role="status" aria-hidden="true" />
          </div>
        ) : items.length ? (
          items.map((lead) => (
            <div
              key={lead.id ?? `${lead.name ?? "lead"}-${lead.teamName ?? ""}`}
              className="d-flex align-items-center justify-content-between mb-3"
            >
              <div className="d-flex align-items-center gap-2">
                <Link to={all_routes.employeeDetails} className="avatar avatar-sm avatar-rounded">
                  <EmployeeAvatar
                    photoUrl={lead.avatarUrl}
                    name={lead.name ?? "Lead"}
                    width={44}
                    height={44}
                  />
                </Link>
                <div>
                  <h6 className="fs-14 mb-1">
                    <Link to={all_routes.employeeDetails} className="link-body">
                      {lead.name ?? "—"}
                    </Link>
                  </h6>
                  <p className="fs-13 mb-0 text-muted">
                    {lead.teamName ?? "Équipe"}
                  </p>
                </div>
              </div>
              <span className="badge badge-soft-success">
                {lead.employeesCount ?? "—"}
              </span>
            </div>
          ))
        ) : (
          <div className="text-center text-muted py-4">Aucun team lead référencé</div>
        )}
      </div>
    </div>
  );
};

export default TeamLeadsCard;
