/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "react-router";
import { useEffect, useState } from "react";
import Footer from "../../../../../core/common/footer/footer";
import { all_routes } from "../../../../routes/all_routes";
import Datatable from "../../../../../core/common/dataTable";
import SearchInput from "../../../../../core/common/dataTable/dataTableSearch";
import Modal from "./modal/modal";
import { trainingService } from "../../../../../core/services/trainings.service";
import { listEmployees } from "../../../../../core/services/employees.service";

const Trainings = () => {
    const [trainings, setTrainings] = useState<any[]>([]);
    const [allEmployees, setAllEmployees] = useState<any[]>([]);
    const [allTrainingTypes, setAllTrainingTypes] = useState<any[]>([]);
    const [selectedTraining, setSelectedTraining] = useState<any | null>(null);
    const [trainingToDelete, setTrainingToDelete] = useState<any | null>(null);
    const [searchText, setSearchText] = useState<string>("");

    const fetchData = async () => {
        try {
            const [trainingsData, employeesData, typesData] = await Promise.all([
                trainingService.getTrainings(),
                listEmployees(),
                trainingService.getTrainingTypes(),
            ]);
            setTrainings(trainingsData);
            setAllEmployees(employeesData);
            setAllTrainingTypes(typesData);
        } catch (error) {
            console.error("Erreur lors de la récupération des données:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleEdit = (training: any) => {
        setSelectedTraining(training);
    };

    const handleDeleteRequest = (training: any) => {
        setTrainingToDelete(training);
    };

    const handleSave = async (data: any) => {
        try {
            if (data.id) {
                await trainingService.updateTraining(data.id, data);
            } else {
                await trainingService.createTraining(data);
            }
            await fetchData();
        } catch (error) {
            console.error("Erreur lors de l'enregistrement:", error);
            alert("Erreur lors de l'enregistrement");
        }
    };

    const handleDelete = async () => {
        if (trainingToDelete) {
            try {
                await trainingService.deleteTraining(trainingToDelete.id);
                await fetchData();
                setTrainingToDelete(null);
            } catch (error) {
                console.error(error);
                alert("Erreur lors de la suppression");
            }
        }
    };

    const handleSearch = (value: string) => {
        setSearchText(value);
    };

    const filteredTrainings = trainings.filter((training) => {
        const title = training.title || "";
        const trainerName = training.trainer || "";
        const providerName = training.provider || "";
        const searchDescription = training.description || "";
        const search = searchText.toLowerCase();
        return (
            title.toLowerCase().includes(search) ||
            trainerName.toLowerCase().includes(search) ||
            providerName.toLowerCase().includes(search) ||
            searchDescription.toLowerCase().includes(search)
        );
    });

    const columns = [
        {
            title: "Formation",
            dataIndex: "title",
            render: (text: string, record: any) => (
                <div>
                    <h6 className="mb-0 fs-14 fw-bold">{text}</h6>
                    <small className="text-muted">{record.training_type_details?.name}</small>
                </div>
            ),
            sorter: (a: any, b: any) => (a.title || "").localeCompare(b.title || ""),
        },
        {
            title: "Mode",
            dataIndex: "mode",
            render: (mode: string) => {
                const map: any = { "In-person": "Présentiel", "Remote": "Distanciel", "Hybrid": "Hybride" };
                return map[mode] || mode;
            }
        },
        {
            title: "Formateur / Prestataire",
            render: (_: any, record: any) => (
                <div>
                    {record.trainer && <div><i className="ti ti-user me-1"></i>{record.trainer}</div>}
                    {record.provider && <div className="text-muted"><i className="ti ti-building me-1"></i>{record.provider}</div>}
                </div>
            ),
        },
        {
            title: "Période & Durée",
            render: (_: any, record: any) => (
                <div>
                    <div className="fs-14">
                        {record.start_date} <i className="ti ti-arrow-right mx-1"></i> {record.end_date}
                    </div>
                    {record.duration && <small className="text-info">{record.duration}</small>}
                </div>
            ),
        },
        {
            title: "Participants",
            dataIndex: "employees",
            render: (employees: any[]) => (
                <div className="avatar-group">
                    {employees.slice(0, 4).map((empId: number, index: number) => {
                        const emp = allEmployees.find(e => e.id === empId);
                        if (!emp) return null;
                        return (
                            <div className="avatar avatar-sm avatar-rounded" key={index}>
                                {emp.photo ? (
                                    <img src={emp.photo} className="rounded-circle" alt="img" width={30} height={30} />
                                ) : (
                                    <span className="avatar-title rounded-circle bg-primary fs-10">
                                        {(emp.first_name?.[0] || "") + (emp.last_name?.[0] || "")}
                                    </span>
                                )}
                            </div>
                        );
                    })}
                    {employees.length > 4 && (
                        <div className="avatar avatar-sm avatar-rounded">
                            <span className="avatar-title rounded-circle bg-primary fs-10">
                                +{employees.length - 4}
                            </span>
                        </div>
                    )}
                </div>
            ),
        },
        {
            title: "Coût",
            render: (_: any, record: any) => <span>{record.cost} {record.currency}</span>,
        },
        {
            title: "Statut",
            dataIndex: "status",
            render: (status: string) => {
                let badgeClass = "badge-secondary";
                let statusLabel = status;

                switch (status) {
                    case "Scheduled":
                        badgeClass = "badge-info";
                        statusLabel = "Planifié";
                        break;
                    case "Completed":
                        badgeClass = "badge-success";
                        statusLabel = "Terminé";
                        break;
                    case "Pending":
                        badgeClass = "badge-warning";
                        statusLabel = "En attente";
                        break;
                    case "Cancelled":
                        badgeClass = "badge-danger";
                        statusLabel = "Annulé";
                        break;
                }

                return <span className={`badge ${badgeClass}`}>{statusLabel}</span>;
            }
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
                        <h4 className="page-title">Formations</h4>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <Link to={all_routes.dashboard}>Tableau de bord</Link>
                            </li>
                            <li className="breadcrumb-item active">Formations</li>
                        </ul>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                        <Link
                            to="#"
                            className="btn btn-primary d-flex align-items-center gap-2"
                            data-bs-toggle="modal"
                            data-bs-target="#add_modal"
                            onClick={() => setSelectedTraining(null)}
                        >
                            <i className="ti ti-plus" />
                            Ajouter une formation
                        </Link>
                    </div>
                </div>

                <div className="row">
                    <div className="col-sm-12">
                        <div className="card">
                            <div className="card-header d-flex align-items-center justify-content-between flex-wrap row-gap-3">
                                <h5 className="card-title">Liste des Formations</h5>
                                <div className="d-flex my-xl-auto right-content align-items-center flex-wrap row-gap-3">
                                    <div className="me-3">
                                        <SearchInput value={searchText} onChange={handleSearch} />
                                    </div>
                                </div>
                            </div>
                            <div className="card-body p-0">
                                <Datatable columns={columns} dataSource={filteredTrainings} searchText={searchText} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
            <Modal
                trainingToEdit={selectedTraining}
                trainingToDelete={trainingToDelete}
                allEmployees={allEmployees}
                allTrainingTypes={allTrainingTypes}
                onSave={handleSave}
                onDelete={handleDelete}
            />
        </div>
    );
};

export default Trainings;
