import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import ListPage from "../shared/ListPage";
import { trainingsApi } from "../../../../services/api/training/trainings";
import { all_routes } from "../../../../routes/all_routes";
import type { Training } from "../../../../services/api/training/trainings";

const TrainingsList = () => {
  const location = useLocation();

  const columns = [
    {
      title: "Formation",
      dataIndex: "title",
      render: (value: string) => <strong>{value}</strong>,
    },
    {
      title: "Type",
      dataIndex: "training_type_details",
      render: (value: { name?: string }) => value?.name || "—",
    },
    {
      title: "Organisme",
      dataIndex: "provider_details",
      render: (value: { name?: string }) => value?.name || "—",
    },
    {
      title: "Module",
      dataIndex: "module_details",
      render: (value: { title?: string }) => value?.title || "—",
    },
    {
      title: "Période",
      dataIndex: "start_date",
      render: (_: string, record: Training) => (
        <span>
          {record.start_date} → {record.end_date}
        </span>
      ),
    },
    {
      title: "Statut",
      dataIndex: "status",
      render: (status: string) => {
        const map: Record<string, string> = {
          planned: "Planifiée",
          ongoing: "En cours",
          done: "Terminée",
          cancelled: "Annulée",
        };
        return <span className="badge badge-soft-primary">{map[status] || status}</span>;
      },
    },
  ];

  const fetcher = useCallback((params: Record<string, unknown>) => trainingsApi.listTrainings(params), []);

  return (
    <ListPage
      title="Formations"
      description="Programmes planifiés, en cours et passés"
      columns={columns}
      fetcher={fetcher}
      deleteFn={trainingsApi.deleteTraining}
      editRoute={(record) => `${all_routes.formationsTrainings}/${record.id}`}
      createRoute={all_routes.formationsTrainingsCreate}
      recordLabel={(record) => record.title}
      searchPlaceholder="Rechercher une formation"
      emptyMessage="Aucune formation"
      refreshKey={location.key}
    />
  );
};

export default TrainingsList;
