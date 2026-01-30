import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import ListPage from "../shared/ListPage";
import { providersApi } from "../../../../services/api/training/providers";
import { all_routes } from "../../../../routes/all_routes";

const ProvidersList = () => {
  const location = useLocation();
  const columns = [
    {
      title: "Organisme",
      dataIndex: "name",
      render: (name: string) => <strong className="text-dark">{name}</strong>,
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Téléphone",
      dataIndex: "phone",
      render: (value: string) => value || "—",
    },
    {
      title: "Site web",
      dataIndex: "website",
      render: (value: string) => (value ? <a href={value} target="_blank" rel="noreferrer">{value}</a> : "—"),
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

  const fetcher = useCallback((params: Record<string, unknown>) => providersApi.listTrainingProviders(params), []);

  return (
    <ListPage
      title="Organismes de formation"
      description="Lister et administrer les prestataires"
      columns={columns}
      fetcher={fetcher}
      deleteFn={providersApi.deleteTrainingProvider}
      editRoute={(record) => `${all_routes.formationsProviders}/${record.id}`}
      createRoute={all_routes.formationsProvidersCreate}
      recordLabel={(record) => record.name}
      searchPlaceholder="Rechercher un organisme"
      emptyMessage="Aucun organisme"
      refreshKey={location.key}
    />
  );
};

export default ProvidersList;
