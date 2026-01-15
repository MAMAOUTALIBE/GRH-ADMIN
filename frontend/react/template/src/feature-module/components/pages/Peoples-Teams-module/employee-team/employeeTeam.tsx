import { Link } from "react-router";
import { all_routes } from "../../../../routes/all_routes";
import { useEffect, useState } from "react";
import Datatable from "../../../../../core/common/dataTable";
import ImageWithBasePath from "../../../../../core/imageWithBasePath";
import Modal from "./modal/modal";
// import { useTranslation } from "react-i18next";
import {
  listTeams,
  listEmployees,
  createTeam,
  updateTeam,
  deleteTeam
} from "../../../../../core/services/employees.service";
import SearchInput from "../../../../../core/common/dataTable/dataTableSearch";
import Footer from "../../../../../core/common/footer/footer";

const EmployeeTeam = () => {
  // const { t } = useTranslation();
  const [teams, setTeams] = useState<any[]>([]);
  const [allEmployees, setAllEmployees] = useState<any[]>([]);
  const [selectedTeam, setSelectedTeam] = useState<any | null>(null);
  const [teamToDelete, setTeamToDelete] = useState<any | null>(null);
  const [searchText, setSearchText] = useState<string>("");

  const fetchData = async () => {
    try {
      const [teamsData, employeesData] = await Promise.all([
        listTeams(),
        listEmployees(),
      ]);
      setTeams(teamsData);
      setAllEmployees(employeesData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleEdit = (team: any) => {
    setSelectedTeam(team);
  };

  const handleDeleteRequest = (team: any) => {
    setTeamToDelete(team);
  };

  const handleSave = async (data: any) => {
    try {
      const payload = {
        name: data.name,
        code: (data.name || "").toUpperCase().replace(/\s+/g, '_').substring(0, 60),
        member_ids: data.member_ids
      };
      if (data.id) {
        await updateTeam(data.id, { name: data.name, member_ids: data.member_ids });
      } else {
        await createTeam(payload);
      }
      await fetchData();
    } catch (error) {
      console.error("Error saving:", error);
      alert("Erreur lors de l'enregistrement");
    }
  };

  const handleDelete = async () => {
    if (teamToDelete) {
      try {
        await deleteTeam(teamToDelete.id);
        await fetchData();
        setTeamToDelete(null);
      } catch (error) {
        console.error(error);
        alert("Erreur lors de la suppression");
      }
    }
  }

  const handleSearch = (value: string) => {
    setSearchText(value);
  };

  // Filter based on search
  const filteredTeams = teams.filter(team =>
    (team.name || "").toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: "Equipe",
      dataIndex: "name",
      render: (text: string) => <h6 className="fs-14 mb-0">{text}</h6>,
      sorter: (a: any, b: any) => (a.name || "").length - (b.name || "").length,
    },
    {
      title: "Membres Total",
      dataIndex: "members_count",
      sorter: (a: any, b: any) => (a.members_count || 0) - (b.members_count || 0),
    },
    {
      title: "Membres",
      dataIndex: "members",
      render: (members: any[], record: any) => (
        <div className="avatar-list-stacked">
          {members && members.slice(0, 4).map((member: any) => {
            const photoUrl = member.photo ? member.photo.replace(/^\/+/, "") : null;
            return (
              <span key={member.id} className="avatar avatar-sm avatar-rounded" title={member.full_name}>
                {photoUrl ? (
                  <ImageWithBasePath src={photoUrl} className="rounded-circle" alt="img" width={30} height={30} />
                ) : (
                  <span className="avatar-title rounded-circle bg-primary fs-10">
                    {(member.first_name?.[0] || "") + (member.last_name?.[0] || "")}
                  </span>
                )}
              </span>
            )
          })}
          {(record.members_count || 0) > 4 && (
            <Link
              className="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
              to="#"
            >
              +{(record.members_count || 0) - 4}
            </Link>
          )}
        </div>
      ),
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
              <h5 className="fw-bold">Equipes</h5>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-divide p-0 mb-0">
                  <li className="breadcrumb-item d-flex align-items-center">
                    <Link to={all_routes.dashboard}>
                      <i className="ti ti-home me-1" />
                      Accueil
                    </Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Equipes
                  </li>
                </ol>
              </nav>
            </div>
            <div>
              <button
                className="btn btn-primary"
                data-bs-toggle="modal"
                data-bs-target="#add_modal"
                onClick={() => setSelectedTeam(null)}
              >
                <i className="ti ti-circle-plus me-1" />
                Nouvelle Equipe
              </button>
            </div>
          </div>

          <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
            <SearchInput value={searchText} onChange={handleSearch} />
            <div className="d-flex align-items-center">
              <div className="d-flex align-items-center border rounded table-grid me-2">
                <Link
                  to={all_routes.employeesTeam}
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
              dataSource={filteredTeams}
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
        teamToEdit={selectedTeam}
        teamToDelete={teamToDelete}
        allEmployees={allEmployees}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </>
  );
};

export default EmployeeTeam;
