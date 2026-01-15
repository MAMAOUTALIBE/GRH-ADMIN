import { useEffect, useState } from "react";
// import CommonSelect from "../../../../../../core/common/common-select/commonSelect";

interface OfficeModalProps {
    officeToEdit: any | null;
    officeToDelete: any | null;
    onSave: (data: any) => Promise<void>;
    onDelete: () => Promise<void>;
}

const Modal = ({
    officeToEdit,
    officeToDelete,
    onSave,
    onDelete,
}: OfficeModalProps) => {
    const [name, setName] = useState("");

    // Update state when editing
    useEffect(() => {
        if (officeToEdit) {
            setName(officeToEdit.name || "");
        } else {
            setName("");
        }
    }, [officeToEdit]);

    const handleSubmit = async (e: React.FormEvent, isEdit: boolean) => {
        e.preventDefault();
        const payload = {
            id: isEdit ? officeToEdit?.id : undefined,
            name,
        };
        await onSave(payload);
    };

    return (
        <>
            {/* Add Modal */}
            <div className="modal fade" id="add_modal">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <div className="page-title">
                                <h6 className="fw-bold mb-0">Ajouter un bureau</h6>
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
                                        Nom du bureau <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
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
                                <h6 className="fw-bold mb-0">Modifier le bureau</h6>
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
                                        Nom du bureau <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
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
                                Voulez-vous vraiment supprimer le bureau{" "}
                                <span className="fw-bold">
                                    {officeToDelete?.name}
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
