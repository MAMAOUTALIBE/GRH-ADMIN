import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
// import { useTranslation } from "react-i18next";
import Datatable from "../../../../../core/common/dataTable";
import SearchInput from "../../../../../core/common/dataTable/dataTableSearch";
import Footer from "../../../../../core/common/footer/footer";
import {
    listOffices,
    createOffice,
    updateOffice,
    deleteOffice,
} from "../../../../../core/services/employees.service";
import { all_routes } from "../../../../routes/all_routes";
import Modal from "./modal/modal";

const EmployeeOffice = () => {
    // const { t } = useTranslation();
    const [offices, setOffices] = useState<any[]>([]);
    const [selectedOffice, setSelectedOffice] = useState<any | null>(null);
    const [officeToDelete, setOfficeToDelete] = useState<any | null>(null);
    const [searchText, setSearchText] = useState<string>("");

    const fetchData = async () => {
        try {
            const data = await listOffices();
            setOffices(data);
        } catch (error) {
            console.error("Error fetching offices:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleEdit = (office: any) => {
        setSelectedOffice(office);
    };

    const handleDeleteRequest = (office: any) => {
        setOfficeToDelete(office);
    };

    const handleSave = async (data: any) => {
        try {
            const payload = {
                name: data.name,
                code: (data.name || "").toUpperCase().replace(/\s+/g, '_').substring(0, 60)
            };
            if (data.id) {
                await updateOffice(data.id, { name: data.name });
            } else {
                await createOffice(payload);
            }
            await fetchData();
        } catch (error) {
            console.error("Error saving:", error);
            alert("Erreur lors de l'enregistrement");
        }
    };

    const handleDelete = async () => {
        if (officeToDelete) {
            try {
                await deleteOffice(officeToDelete.id);
                await fetchData();
                setOfficeToDelete(null);
            } catch (error) {
                console.error(error);
                alert("Erreur lors de la suppression");
            }
        }
    };

    const handleSearch = (value: string) => {
        setSearchText(value);
    };

    const filteredOffices = offices.filter((office) =>
        (office.name || "").toLowerCase().includes(searchText.toLowerCase())
    );

    const columns = [
        {
            title: "Nom du Bureau",
            dataIndex: "name",
            render: (text: string) => <h6 className="fs-14 mb-0">{text}</h6>,
            sorter: (a: any, b: any) => (a.name || "").length - (b.name || "").length,
        },
        {
            title: "Nombre d'Employés",
            dataIndex: "employees_count",
            sorter: (a: any, b: any) =>
                (a.employees_count || 0) - (b.employees_count || 0),
        },
        {
            title: "Statut",
            dataIndex: "is_active",
            render: (isActive: boolean) => (
                <span className={`badge ${isActive !== false ? "badge-soft-success" : "badge-soft-danger"}`}>
                    {isActive !== false ? "Actif" : "Inactif"}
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
        <>
            <div className="page-wrapper">
                <div className="content">
                    <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                        <div className="flex-grow-1">
                            <h5 className="fw-bold">Bureaux</h5>
                            <nav aria-label="breadcrumb">
                                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                                    <li className="breadcrumb-item d-flex align-items-center">
                                        <Link to={all_routes.dashboard}>
                                            <i className="ti ti-home me-1" />
                                            Accueil
                                        </Link>
                                    </li>
                                    <li className="breadcrumb-item active" aria-current="page">
                                        Bureaux
                                    </li>
                                </ol>
                            </nav>
                        </div>
                        <div>
                            <button
                                className="btn btn-primary"
                                data-bs-toggle="modal"
                                data-bs-target="#add_modal"
                                onClick={() => setSelectedOffice(null)}
                            >
                                <i className="ti ti-circle-plus me-1" />
                                Nouveau Bureau
                            </button>
                        </div>
                    </div>

                    <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                        <SearchInput value={searchText} onChange={handleSearch} />
                        <div className="d-flex align-items-center">
                            <div className="d-flex align-items-center border rounded table-grid me-2">
                                <Link
                                    to={all_routes.employeesOffice}
                                    className="btn p-1 btn-primary"
                                >
                                    <i className="ti ti-list" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="table-responsive custom-table">
                        <Datatable
                            columns={columns}
                            dataSource={filteredOffices}
                            Selection={true}
                            searchText={""}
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
                officeToEdit={selectedOffice}
                officeToDelete={officeToDelete}
                onSave={handleSave}
                onDelete={handleDelete}
            />
        </>
    );
};

export default EmployeeOffice;
