/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "react-router-dom";
import Footer from "../../../../../core/common/footer/footer";
import { all_routes } from "../../../../routes/all_routes";
import Datatable from "../../../../../core/common/dataTable";
import { useEffect, useState } from "react";
// import ImageWithBasePath from "../../../../../core/imageWithBasePath";
import SearchInput from "../../../../../core/common/dataTable/dataTableSearch";
import Modal from "./modal/modal";
import { listLeaveRequests, createLeaveRequest, updateLeaveRequest, deleteLeaveRequest, listLeaveTypes } from "../../../../../core/services/leaves.service";
import { listEmployees } from "../../../../../core/services/employees.service";

const Leaves = () => {
    const [leaves, setLeaves] = useState<any[]>([]);
    const [allEmployees, setAllEmployees] = useState<any[]>([]);
    const [allLeaveTypes, setAllLeaveTypes] = useState<any[]>([]);
    const [selectedLeave, setSelectedLeave] = useState<any | null>(null);
    const [leaveToDelete, setLeaveToDelete] = useState<any | null>(null);
    const [searchText, setSearchText] = useState<string>("");

    const fetchData = async () => {
        try {
            const [leavesData, employeesData, typesData] = await Promise.all([
                listLeaveRequests(),
                listEmployees(),
                listLeaveTypes(),
            ]);
            setLeaves(leavesData);
            setAllEmployees(employeesData);
            setAllLeaveTypes(typesData);
        } catch (error) {
            console.error("Erreur lors de la récupération des données:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleEdit = (leave: any) => {
        setSelectedLeave(leave);
    };

    const handleDeleteRequest = (leave: any) => {
        setLeaveToDelete(leave);
    };

    const handleSave = async (data: any) => {
        try {
            if (data.id) {
                await updateLeaveRequest(data.id, data);
            } else {
                await createLeaveRequest(data);
            }
            await fetchData();
        } catch (error) {
            console.error("Erreur lors de l'enregistrement:", error);
            alert("Erreur lors de l'enregistrement");
        }
    };

    const handleDelete = async () => {
        if (leaveToDelete) {
            try {
                await deleteLeaveRequest(leaveToDelete.id);
                await fetchData();
                setLeaveToDelete(null);
            } catch (error) {
                console.error(error);
                alert("Erreur lors de la suppression");
            }
        }
    };

    const handleSearch = (value: string) => {
        setSearchText(value);
    };

    const filteredLeaves = leaves.filter((leave) => {
        const fullName = leave.employee_details ? `${leave.employee_details.first_name} ${leave.employee_details.last_name}` : "";
        return fullName.toLowerCase().includes(searchText.toLowerCase());
    });

    const columns = [
        {
            title: "Nom",
            dataIndex: "employee_details",
            render: (employee_details: any) => (
                <div className="d-flex align-items-center">
                    <Link
                        to={all_routes.employeeDetails}
                        className="avatar avatar-sm avatar-rounded"
                    >
                        {employee_details?.photo ? (
                            <img src={employee_details.photo} className="rounded-circle" alt="img" width={30} height={30} />
                        ) : (
                            <span className="avatar-title rounded-circle bg-primary fs-10">
                                {(employee_details?.first_name?.[0] || "") + (employee_details?.last_name?.[0] || "")}
                            </span>
                        )}
                    </Link>
                    <div className="ms-2">
                        <h6 className="fs-14 mb-0">
                            <Link to={all_routes.employeeDetails}>{employee_details?.first_name} {employee_details?.last_name}</Link>
                        </h6>
                    </div>
                </div>
            ),
            sorter: (a: any, b: any) => (a.employee_details?.first_name || "").localeCompare(b.employee_details?.first_name || ""),
        },
        {
            title: "Type de congé",
            dataIndex: "leave_type_details",
            render: (leave_type_details: any) => leave_type_details?.name || "-",
            sorter: (a: any, b: any) => (a.leave_type_details?.name || "").localeCompare(b.leave_type_details?.name || ""),
        },
        {
            title: "Du",
            dataIndex: "start_date",
            sorter: (a: any, b: any) => (a.start_date || "").localeCompare(b.start_date || ""),
        },
        {
            title: "Au",
            dataIndex: "end_date",
            sorter: (a: any, b: any) => (a.end_date || "").localeCompare(b.end_date || ""),
        },
        {
            title: "Jours",
            dataIndex: "duration",
            render: (duration: any) => duration ? `${duration} Jours` : "-",
            sorter: (a: any, b: any) => (a.duration || 0) - (b.duration || 0),
        },
        {
            title: "Jours restants",
            dataIndex: "remainingDays",
            render: () => "12", // Simulation pour l'instant
        },
        {
            title: "Statut",
            dataIndex: "approved",
            render: (approved: boolean) => (
                <span
                    className={`badge ${approved ? "badge-soft-success" : "badge-soft-warning"}`}
                >
                    {approved ? "Approuvé" : "En attente"}
                </span>
            ),
            sorter: (a: any, b: any) => Number(a.approved) - Number(b.approved),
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
                            <h5 className="fw-bold">Demandes de Congés</h5>
                            <nav aria-label="breadcrumb">
                                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                                    <li className="breadcrumb-item d-flex align-items-center">
                                        <Link to={all_routes.dashboard}>
                                            <i className="ti ti-home me-1" />
                                            Accueil
                                        </Link>
                                    </li>
                                    <li className="breadcrumb-item active" aria-current="page">
                                        Congés
                                    </li>
                                </ol>
                            </nav>
                        </div>
                        <div>
                            <button
                                className="btn btn-primary"
                                data-bs-toggle="modal"
                                data-bs-target="#add_modal"
                                onClick={() => setSelectedLeave(null)}
                            >
                                <i className="ti ti-circle-plus me-1" />
                                Nouvelle Demande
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
                            dataSource={filteredLeaves}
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
                leaveToEdit={selectedLeave}
                leaveToDelete={leaveToDelete}
                allEmployees={allEmployees}
                allLeaveTypes={allLeaveTypes}
                onSave={handleSave}
                onDelete={handleDelete}
            />
        </>
    );
};

export default Leaves;
