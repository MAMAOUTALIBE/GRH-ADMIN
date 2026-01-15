import { useEffect, useState } from "react";
import Select from "react-select";
// import { useTranslation } from "react-i18next";

interface TeamModalProps {
  teamToEdit: any | null;
  teamToDelete: any | null;
  allEmployees: any[];
  onSave: (data: any) => Promise<void>;
  onDelete: () => Promise<void>;
}

const Modal = ({
  teamToEdit,
  teamToDelete,
  allEmployees,
  onSave,
  onDelete,
}: TeamModalProps) => {
  const [name, setName] = useState("");
  const [memberIds, setMemberIds] = useState<number[]>([]);
  // const { t } = useTranslation();

  const employeeOptions = allEmployees.map((emp) => ({
    value: emp.id,
    label: emp.full_name || `${emp.first_name} ${emp.last_name}`,
  }));

  useEffect(() => {
    if (teamToEdit) {
      setName(teamToEdit.name || "");
      if (teamToEdit.members && Array.isArray(teamToEdit.members)) {
        setMemberIds(teamToEdit.members.map((m: any) => m.id));
      } else {
        setMemberIds([]);
      }
    } else {
      setName("");
      setMemberIds([]);
    }
  }, [teamToEdit]);

  const handleSubmit = async (e: React.FormEvent, isEdit: boolean) => {
    e.preventDefault();
    const payload = {
      id: isEdit ? teamToEdit?.id : undefined,
      name,
      member_ids: memberIds,
    };
    await onSave(payload);
  };

  const selectedMembers = employeeOptions.filter(opt => memberIds.includes(opt.value));

  const handleMemberChange = (selectedOptions: any) => {
    setMemberIds(selectedOptions ? selectedOptions.map((opt: any) => opt.value) : []);
  };

  const customStyles = {
    option: (base: any, state: any) => ({
      ...base,
      color: "#8C8E8F",
      backgroundColor: state.isSelected ? "#ddd" : "white",
      cursor: "pointer",
      "&:hover": {
        backgroundColor: state.isFocused ? "#3E007C" : "white",
        color: state.isFocused ? "#fff" : "#3E007C",
      },
    }),
  };

  return (
    <>
      {/* Add Modal */}
      <div className="modal fade" id="add_modal">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div className="page-title">
                <h6 className="fw-bold mb-0">Ajouter une équipe</h6>
              </div>
              <button
                type="button"
                className="btn-close custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="ti ti-x" />
              </button>
            </div>
            <form onSubmit={(e) => handleSubmit(e, false)}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">
                    Nom de l'équipe <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Membres
                  </label>
                  <Select
                    options={employeeOptions}
                    isMulti
                    className="select"
                    styles={customStyles}
                    value={selectedMembers}
                    onChange={handleMemberChange}
                    placeholder="Sélectionner des membres..."
                  />
                </div>
              </div>
              <div className="modal-footer">
                <div className="d-flex align-items-center justify-content-end">
                  <button
                    type="button"
                    className="btn me-2 btn-light"
                    data-bs-dismiss="modal"
                  >
                    Annuler
                  </button>
                  <button type="submit" className="btn btn-primary" data-bs-dismiss="modal">
                    Ajouter
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <div className="modal fade" id="edit_modal">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <div className="page-title">
                <h6 className="fw-bold mb-0">Modifier l'équipe</h6>
              </div>
              <button
                type="button"
                className="btn-close custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="ti ti-x" />
              </button>
            </div>
            <form onSubmit={(e) => handleSubmit(e, true)}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">
                    Nom de l'équipe <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Membres
                  </label>
                  <Select
                    options={employeeOptions}
                    isMulti
                    className="select"
                    styles={customStyles}
                    value={selectedMembers}
                    onChange={handleMemberChange}
                    placeholder="Sélectionner des membres..."
                  />
                </div>
              </div>
              <div className="modal-footer">
                <div className="d-flex align-items-center justify-content-end">
                  <button
                    type="button"
                    className="btn me-2 btn-light"
                    data-bs-dismiss="modal"
                  >
                    Annuler
                  </button>
                  <button type="submit" className="btn btn-primary" data-bs-dismiss="modal">
                    Enregistrer
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body text-center">
              <span className="avatar avatar-xl bg-transparent-danger text-danger mb-3">
                <i className="ti ti-trash-x fs-36" />
              </span>
              <h4 className="mb-1">Confirmer la suppression</h4>
              <p className="mb-3">
                Voulez-vous vraiment supprimer l'équipe{" "}
                <span className="fw-bold">
                  {teamToDelete?.name}
                </span>{" "}
                ?
              </p>
              <div className="d-flex justify-content-center">
                <button
                  type="button"
                  className="btn btn-light me-3"
                  data-bs-dismiss="modal"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  data-bs-dismiss="modal"
                  onClick={onDelete}
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Modal;
