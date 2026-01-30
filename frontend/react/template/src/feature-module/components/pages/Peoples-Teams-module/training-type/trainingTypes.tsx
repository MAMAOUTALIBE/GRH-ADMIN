/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Footer from "../../../../../core/common/footer/footer";
import { all_routes } from "../../../../routes/all_routes";
import Datatable from "../../../../../core/common/dataTable";
import Modal from "./modal/modal";
import { trainingService } from "../../../../../core/services/trainings.service";

const TrainingTypes = () => {
    const [trainingTypes, setTrainingTypes] = useState<any[]>([]);
    const [selectedType, setSelectedType] = useState<any | null>(null);
    const [typeToDelete, setTypeToDelete] = useState<any | null>(null);

    const fetchData = async () => {
        try {
            const data = await trainingService.getTrainingTypes();
            setTrainingTypes(data);
        } catch (error) {
            console.error("Erreur lors de la récupération des types de formation:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleEdit = (type: any) => {
        setSelectedType(type);
    };

    const handleDeleteRequest = (type: any) => {
        setTypeToDelete(type);
    };

    const handleSave = async (data: any) => {
        try {
            if (data.id) {
                await trainingService.updateTrainingType(data.id, data);
            } else {
                await trainingService.createTrainingType(data);
            }
            await fetchData();
        } catch (error) {
            console.error("Erreur lors de l'enregistrement:", error);
            alert("Erreur lors de l'enregistrement");
        }
    };

    const handleDelete = async () => {
        if (typeToDelete) {
            try {
                await trainingService.deleteTrainingType(typeToDelete.id);
                await fetchData();
                setTypeToDelete(null);
            } catch (error) {
                console.error(error);
                alert("Erreur lors de la suppression");
            }
        }
    };

    const columns = [
        {
            title: "Type de formation",
            dataIndex: "name",
            render: (text: string) => <h6 className="mb-0 fs-14">{text}</h6>,
            sorter: (a: any, b: any) => (a.name || "").localeCompare(b.name || ""),
        },
        {
            title: "Description",
            dataIndex: "description",
            render: (text: string) => <span className="fs-14">{text}</span>,
            sorter: (a: any, b: any) => (a.description || "").localeCompare(b.description || ""),
        },
        {
            title: "Créé le",
            dataIndex: "created_at",
            render: (text: string) => text ? new Date(text).toLocaleDateString("fr-FR") : "-",
            sorter: (a: any, b: any) => (a.created_at || "").localeCompare(b.created_at || ""),
        },
        {
            title: "Statut",
            dataIndex: "status",
            render: (status: boolean) => (
                <span className={`badge ${status ? "badge-success" : "badge-danger"}`}>
                    {status ? "Actif" : "Inactif"}
                </span>
            ),
        },
        {
            title: "Action",
            dataIndex: "id",
            render: (_: any, record: any) => (
                <div className="d-inline-flex align-items-center">
                    <Link
                        to="#"
                        className="btn btn-icon btn-sm btn-outline-white border-0"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_modal"
                        onClick={() => handleEdit(record)}
                    >
                        <i className="ti ti-edit" />
                    </Link>
                    <Link
                        to="#"
                        className="btn btn-icon btn-sm btn-outline-white border-0"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                        onClick={() => handleDeleteRequest(record)}
                    >
                        <i className="ti ti-trash" />
                    </Link>
                </div>
            ),
        },
    ];

    return (
        <div className="page-wrapper">
            <div className="content">
                <div className="page-header d-flex align-items-center justify-content-between">
                    <div>
                        <h4 className="page-title">Types de Formation</h4>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <Link to={all_routes.dashboard}>Tableau de bord</Link>
                            </li>
                            <li className="breadcrumb-item active">Types de Formation</li>
                        </ul>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                        <Link
                            to="#"
                            className="btn btn-primary d-flex align-items-center gap-2"
                            data-bs-toggle="modal"
                            data-bs-target="#add_modal"
                            onClick={() => setSelectedType(null)}
                        >
                            <i className="ti ti-plus" />
                            Ajouter un type
                        </Link>
                    </div>
                </div>

                <div className="row">
                    <div className="col-sm-12">
                        <div className="card">
                            <div className="card-body p-0">
                                <Datatable columns={columns} dataSource={trainingTypes} searchText="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
            <Modal
                typeToEdit={selectedType}
                typeToDelete={typeToDelete}
                onSave={handleSave}
                onDelete={handleDelete}
            />
        </div>
    );
};

export default TrainingTypes;
