/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "react-router-dom";
import Footer from "../../../../../core/common/footer/footer";
import { all_routes } from "../../../../routes/all_routes";
import Datatable from "../../../../../core/common/dataTable";
import { useEffect, useState } from "react";
import Modal from "./modal/modal";
import { listLeaveTypes, createLeaveType, updateLeaveType, deleteLeaveType } from "../../../../../core/services/leaves.service";
import SearchInput from "../../../../../core/common/dataTable/dataTableSearch";

const LeaveTypes = () => {
  const [leaveTypes, setLeaveTypes] = useState<any[]>([]);
  const [selectedType, setSelectedType] = useState<any | null>(null);
  const [typeToDelete, setTypeToDelete] = useState<any | null>(null);
  const [searchText, setSearchText] = useState<string>("");

  const fetchData = async () => {
    try {
      const data = await listLeaveTypes();
      setLeaveTypes(data);
    } catch (error) {
      console.error("Erreur lors de la récupération des types de congés:", error);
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
        await updateLeaveType(data.id, data);
      } else {
        await createLeaveType(data);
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
        await deleteLeaveType(typeToDelete.id);
        await fetchData();
        setTypeToDelete(null);
      } catch (error) {
        console.error(error);
        alert("Erreur lors de la suppression");
      }
    }
  };

  const handleSearch = (value: string) => {
    setSearchText(value);
  };

  const filteredTypes = leaveTypes.filter((type) => {
    return type.name.toLowerCase().includes(searchText.toLowerCase());
  });

  const columns = [
    {
      title: "Type de Congé",
      dataIndex: "name",
      sorter: (a: any, b: any) => (a.name || "").localeCompare(b.name || ""),
    },
    {
      title: "Description",
      dataIndex: "description",
      render: (text: string) => text || "-",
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
              <h5 className="fw-bold">Types de Congés</h5>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                  <li className="breadcrumb-item d-flex align-items-center">
                    <Link to={all_routes.dashboard}>
                      <i className="ti ti-home me-1" />
                      Accueil
                    </Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Types de Congés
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

          <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
            <div className="d-flex align-items-center flex-wrap row-gap-3">
              <SearchInput value={searchText} onChange={handleSearch} />
            </div>
          </div>

          <div className="table-responsive custom-table">
            <Datatable
              columns={columns}
              dataSource={filteredTypes}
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
        typeToEdit={selectedType}
        typeToDelete={typeToDelete}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </>
  );
};

export default LeaveTypes;
