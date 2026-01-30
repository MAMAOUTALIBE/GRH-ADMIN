import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import ListPage from "../shared/ListPage";
import { typesApi } from "../../../../services/api/training/types";
import { all_routes } from "../../../../routes/all_routes";

const TypesList = () => {
  const location = useLocation();

  const columns = [
    {
      title: "Nom",
      dataIndex: "name",
      render: (value: string) => <strong className="text-dark">{value}</strong>,
    },
    {
      title: "Description",
      dataIndex: "description",
      render: (value: string) => value || "—",
    },
    {
      title: "Statut",
      dataIndex: "is_active",
      render: (active: boolean) => (
        <span className={`badge ${active ? "badge-success" : "badge-danger"}`}>
          {active ? "Actif" : "Inactif"}
        </span>
      ),
    },
  ];

  const fetcher = useCallback(
    (params: Record<string, unknown>) => typesApi.listTrainingTypes(params),
    []
  );

  return (
    <ListPage
      title="Types de formation"
      description="Administrer les types de formation disponibles dans l'entreprise."
      columns={columns}
      fetcher={fetcher}
      deleteFn={typesApi.deleteTrainingType}
      editRoute={(record) => `${all_routes.formationsTypes}/${record.id}`}
      createRoute={all_routes.formationsTypesCreate}
      recordLabel={(record) => record.name}
      searchPlaceholder="Rechercher un type"
      emptyMessage="Aucun type enregistré"
      refreshKey={location.key}
    />
  );
};

export default TypesList;
