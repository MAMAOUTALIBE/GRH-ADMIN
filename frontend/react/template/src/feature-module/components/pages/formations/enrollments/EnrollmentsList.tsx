import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import ListPage from "../shared/ListPage";
import { enrollmentsApi } from "../../../../services/api/training/enrollments";
import { all_routes } from "../../../../routes/all_routes";

const EnrollmentsList = () => {
  const location = useLocation();
  const columns = [
    {
      title: "Formation",
      dataIndex: "training_title",
      render: (value: string) => <strong>{value || "—"}</strong>,
    },
    {
      title: "Employé",
      dataIndex: "employee_details",
      render: (value: { full_name?: string; first_name?: string; last_name?: string }) =>
        value?.full_name || `${value?.first_name || ""} ${value?.last_name || ""}` || "—",
    },
    {
      title: "Statut",
      dataIndex: "status",
      render: (status: string) => {
        const map: Record<string, { label: string; className: string }> = {
          pending: { label: "En attente", className: "badge-warning" },
          approved: { label: "Approuvé", className: "badge-success" },
          rejected: { label: "Rejeté", className: "badge-danger" },
          completed: { label: "Terminée", className: "badge-info" },
        };
        const config = map[status] || { label: status, className: "badge-secondary" };
        return <span className={`badge ${config.className}`}>{config.label}</span>;
      },
    },
    {
      title: "Inscrit le",
      dataIndex: "enrolled_at",
      render: (value: string) => value || "—",
    },
  ];

  const fetcher = useCallback((params: Record<string, unknown>) => enrollmentsApi.listTrainingEnrollments(params), []);

  return (
    <ListPage
      title="Inscriptions"
      description="Suivre les inscriptions des employés"
      columns={columns}
      fetcher={fetcher}
      deleteFn={enrollmentsApi.deleteTrainingEnrollment}
      editRoute={(record) => `${all_routes.formationsEnrollments}/${record.id}`}
      createRoute={all_routes.formationsEnrollmentsCreate}
      recordLabel={(record) => record.employee_details?.full_name || `#${record.id}`}
      searchPlaceholder="Rechercher une inscription"
      emptyMessage="Aucune inscription"
      refreshKey={location.key}
    />
  );
};

export default EnrollmentsList;
