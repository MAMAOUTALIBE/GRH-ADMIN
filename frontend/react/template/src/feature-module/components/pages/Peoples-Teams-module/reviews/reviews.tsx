/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Footer from "../../../../../core/common/footer/footer";
import { all_routes } from "../../../../routes/all_routes";
import Datatable from "../../../../../core/common/dataTable";
import ImageWithBasePath from "../../../../../core/imageWithBasePath";
import SearchInput from "../../../../../core/common/dataTable/dataTableSearch";
import Modal from "./modal/modal";
import { listReviews, createReview, updateReview, deleteReview, listReviewTypes } from "../../../../../core/services/reviews.service";
import { listEmployees } from "../../../../../core/services/employees.service";

const Reviews = () => {
    const [reviews, setReviews] = useState<any[]>([]);
    const [allEmployees, setAllEmployees] = useState<any[]>([]);
    const [allReviewTypes, setAllReviewTypes] = useState<any[]>([]);
    const [selectedReview, setSelectedReview] = useState<any | null>(null);
    const [reviewToDelete, setReviewToDelete] = useState<any | null>(null);
    const [searchText, setSearchText] = useState<string>("");

    const fetchData = async () => {
        try {
            const [reviewsData, employeesData, typesData] = await Promise.all([
                listReviews(),
                listEmployees(),
                listReviewTypes(),
            ]);
            setReviews(reviewsData);
            setAllEmployees(employeesData);
            setAllReviewTypes(typesData);
        } catch (error) {
            console.error("Erreur lors de la récupération des données:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleEdit = (review: any) => {
        setSelectedReview(review);
    };

    const handleDeleteRequest = (review: any) => {
        setReviewToDelete(review);
    };

    const handleSave = async (data: any) => {
        try {
            if (data.id) {
                await updateReview(data.id, data);
            } else {
                await createReview(data);
            }
            await fetchData();
        } catch (error) {
            console.error("Erreur lors de l'enregistrement:", error);
            alert("Erreur lors de l'enregistrement");
        }
    };

    const handleDelete = async () => {
        if (reviewToDelete) {
            try {
                await deleteReview(reviewToDelete.id);
                await fetchData();
                setReviewToDelete(null);
            } catch (error) {
                console.error(error);
                alert("Erreur lors de la suppression");
            }
        }
    };

    const handleSearch = (value: string) => {
        setSearchText(value);
    };

    const filteredReviews = reviews.filter((review) => {
        const fullName = review.reviewee_details ? `${review.reviewee_details.first_name} ${review.reviewee_details.last_name}` : "";
        return fullName.toLowerCase().includes(searchText.toLowerCase());
    });

    const columns = [
        {
            title: "Évaluateur",
            dataIndex: "reviewer_details",
            render: (reviewer_details: any) => (
                <div className="d-flex align-items-center">
                    <Link
                        to={all_routes.employeeDetails}
                        className="avatar avatar-sm avatar-rounded"
                    >
                        {reviewer_details?.photo ? (
                            <ImageWithBasePath src={reviewer_details.photo.replace(/^\/+/, "")} className="rounded-circle" alt="img" width={30} height={30} />
                        ) : (
                            <span className="avatar-title rounded-circle bg-primary fs-10">
                                {(reviewer_details?.first_name?.[0] || "") + (reviewer_details?.last_name?.[0] || "")}
                            </span>
                        )}
                    </Link>
                    <div className="ms-2">
                        <h6 className="fs-14 mb-0">
                            <Link to={all_routes.employeeDetails}>{reviewer_details?.first_name} {reviewer_details?.last_name}</Link>
                        </h6>
                    </div>
                </div>
            ),
            sorter: (a: any, b: any) => (a.reviewer_details?.first_name || "").localeCompare(b.reviewer_details?.first_name || ""),
        },
        {
            title: "Évalué",
            dataIndex: "reviewee_details",
            render: (reviewee_details: any) => (
                <div className="d-flex align-items-center">
                    <div className="ms-2">
                        <h6 className="fs-14 mb-0">
                            {reviewee_details?.first_name} {reviewee_details?.last_name}
                        </h6>
                    </div>
                </div>
            ),
            sorter: (a: any, b: any) => (a.reviewee_details?.first_name || "").localeCompare(b.reviewee_details?.first_name || ""),
        },
        {
            title: "Type d'évaluation",
            dataIndex: "review_type_details",
            render: (review_type_details: any) => review_type_details?.name || "-",
            sorter: (a: any, b: any) => (a.review_type_details?.name || "").localeCompare(b.review_type_details?.name || ""),
        },
        {
            title: "Début",
            dataIndex: "start_date",
            sorter: (a: any, b: any) => (a.start_date || "").localeCompare(b.start_date || ""),
        },
        {
            title: "Fin",
            dataIndex: "end_date",
            sorter: (a: any, b: any) => (a.end_date || "").localeCompare(b.end_date || ""),
        },
        {
            title: "Statut",
            dataIndex: "status",
            render: (status: any) => (
                <span
                    className={`badge ${status === "Completed" ? "badge-soft-success" : status === "Scheduled" ? "badge-soft-info" : "badge-soft-warning"}`}
                >
                    {status === "Completed" ? "Terminé" : status === "Scheduled" ? "Planifié" : "En attente"}
                </span>
            ),
            sorter: (a: any, b: any) => (a.status || "").localeCompare(b.status || ""),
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
                            <h5 className="fw-bold">Évaluations</h5>
                            <nav aria-label="breadcrumb">
                                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                                    <li className="breadcrumb-item d-flex align-items-center">
                                        <Link to={all_routes.dashboard}>
                                            <i className="ti ti-home me-1" />
                                            Accueil
                                        </Link>
                                    </li>
                                    <li className="breadcrumb-item active" aria-current="page">
                                        Évaluations
                                    </li>
                                </ol>
                            </nav>
                        </div>
                        <div>
                            <button
                                className="btn btn-primary"
                                data-bs-toggle="modal"
                                data-bs-target="#add_modal"
                                onClick={() => setSelectedReview(null)}
                            >
                                <i className="ti ti-circle-plus me-1" />
                                Nouvelle Évaluation
                            </button>
                        </div>
                    </div>

                    <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                        <div className="d-flex align-items-center flex-wrap row-gap-3">
                            <SearchInput value={searchText} onChange={handleSearch} />
                        </div>
                    </div>

                    <div className="table-responsive custom-table">
                        <Datatable
                            columns={columns}
                            dataSource={filteredReviews}
                            Selection={true}
                            searchText={searchText}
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
                reviewToEdit={selectedReview}
                reviewToDelete={reviewToDelete}
                allEmployees={allEmployees}
                allReviewTypes={allReviewTypes}
                onSave={handleSave}
                onDelete={handleDelete}
            />
        </>
    );
};

export default Reviews;
