import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import ListPage from "../shared/ListPage";
import { certificatesApi } from "../../../../services/api/training/certificates";
import { all_routes } from "../../../../routes/all_routes";

const CertificatesList = () => {
  const location = useLocation();
  const columns = [
    {
      title: "Numéro",
      dataIndex: "certificate_number",
    },
    {
      title: "Formation",
      dataIndex: "enrollment",
      render: (_: number, record: any) => record.enrollment_details?.training_title || "—",
    },
    {
      title: "Employé",
      dataIndex: "enrollment",
      render: (_: number, record: any) => record.enrollment_details?.employee_details?.full_name || "—",
    },
    {
      title: "Statut",
      dataIndex: "status",
      render: (value: string) => {
        const map: Record<string, string> = { valid: "Valide", expired: "Expirée" };
        return <span className="badge badge-soft-success">{map[value] || value}</span>;
      },
    },
    {
      title: "Émise le",
      dataIndex: "issued_at",
    },
  ];

  const fetcher = useCallback((params: Record<string, unknown>) => certificatesApi.listTrainingCertificates(params), []);

  return (
    <ListPage
      title="Attestations"
      description="Télécharger et suivre les attestations"
      columns={columns}
      fetcher={fetcher}
      deleteFn={certificatesApi.deleteTrainingCertificate}
      editRoute={(record) => `${all_routes.formationsCertificates}/${record.id}`}
      createRoute={all_routes.formationsCertificatesCreate}
      recordLabel={(record) => record.certificate_number}
      searchPlaceholder="Rechercher une attestation"
      emptyMessage="Aucune attestation"
      refreshKey={location.key}
    />
  );
};

export default CertificatesList;
