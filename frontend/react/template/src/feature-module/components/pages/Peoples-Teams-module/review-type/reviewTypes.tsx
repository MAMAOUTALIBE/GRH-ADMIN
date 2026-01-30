/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Footer from "../../../../../core/common/footer/footer";
import { all_routes } from "../../../../routes/all_routes";
import Datatable from "../../../../../core/common/dataTable";
import Modal from "./modal/modal";
import { listReviewTypes, createReviewType, updateReviewType, deleteReviewType } from "../../../../../core/services/reviews.service";

const ReviewTypes = () => {
    const [reviewTypes, setReviewTypes] = useState<any[]>([]);
    const [selectedType, setSelectedType] = useState<any | null>(null);
    const [typeToDelete, setTypeToDelete] = useState<any | null>(null);

    const fetchData = async () => {
        try {
            const data = await listReviewTypes();
            setReviewTypes(data);
        } catch (error) {
            console.error("Erreur lors de la récupération des types d'évaluation:", error);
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
                await updateReviewType(data.id, data);
            } else {
                await createReviewType(data);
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
                await deleteReviewType(typeToDelete.id);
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
            title: "Type d'évaluation",
            dataIndex: "name",
            render: (text: string) => <h6 className="mb-0 fs-14">{text}</h6>,
            sorter: (a: any, b: any) => (a.name || "").localeCompare(b.name || ""),
        },
        {
            title: "Créé le",
            dataIndex: "created_at",
            render: (text: string) => text ? new Date(text).toLocaleDateString("fr-FR") : "-",
            sorter: (a: any, b: any) => (a.created_at || "").localeCompare(b.created_at || ""),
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
        <>
            <div className="page-wrapper">
                <div className="content">
                    <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                        <div className="flex-grow-1">
                            <h5 className="fw-bold">Types d'évaluation</h5>
                            <nav aria-label="breadcrumb">
                                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                                    <li className="breadcrumb-item d-flex align-items-center">
                                        <Link to={all_routes.dashboard}>
                                            <i className="ti ti-home me-1" />
                                            Accueil
                                        </Link>
                                    </li>
                                    <li className="breadcrumb-item active" aria-current="page">
                                        Types d'évaluation
                                    </li>
                                </ol>
                            </nav>
                        </div>
                        <div>
                            <button
                                className="btn btn-primary"
                                data-bs-toggle="modal"
                                data-bs-target="#add_modal"
                                onClick={() => setSelectedType(null)}
                            >
                                <i className="ti ti-circle-plus me-1" />
                                Nouveau Type
                            </button>
                        </div>
                    </div>

                    <div className="table-responsive custom-table">
                        <Datatable
                            columns={columns}
                            dataSource={reviewTypes}
                            Selection={true}
                            searchText=""
                        />
                    </div>
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <div className="datatable-length" />
                        </div>
                        <div className="col-md-6">
                            <div className="datatable-paginate" />
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
            <Modal
                typeToEdit={selectedType}
                typeToDelete={typeToDelete}
                onSave={handleSave}
                onDelete={handleDelete}
            />
        </>
    );
};

export default ReviewTypes;
