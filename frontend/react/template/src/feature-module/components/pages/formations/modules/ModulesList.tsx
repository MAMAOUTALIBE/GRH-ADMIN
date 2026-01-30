import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import ListPage from "../shared/ListPage";
import { modulesApi } from "../../../../services/api/training/modules";
import { all_routes } from "../../../../routes/all_routes";

const ModulesList = () => {
  const location = useLocation();
  const columns = [
    {
      title: "Module",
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
      title: "Durée (heures)",
      dataIndex: "duration_hours",
      render: (value: number | undefined) => (value ? `${value} h` : "—"),
    },
    {
      title: "Statut",
      dataIndex: "is_active",
      render: (value: boolean) => (
        <span className={`badge ${value ? "badge-success" : "badge-danger"}`}>
          {value ? "Actif" : "Inactif"}
        </span>
      ),
    },
  ];

  const fetcher = useCallback((params: Record<string, unknown>) => modulesApi.listTrainingModules(params), []);

  return (
    <ListPage
      title="Modules de formation"
      description="Catalogue des modules proposés"
      columns={columns}
      fetcher={fetcher}
      deleteFn={modulesApi.deleteTrainingModule}
      editRoute={(record) => `${all_routes.formationsModules}/${record.id}`}
      createRoute={all_routes.formationsModulesCreate}
      recordLabel={(record) => record.title}
      searchPlaceholder="Rechercher un module"
      emptyMessage="Aucun module"
      refreshKey={location.key}
    />
  );
};

export default ModulesList;
