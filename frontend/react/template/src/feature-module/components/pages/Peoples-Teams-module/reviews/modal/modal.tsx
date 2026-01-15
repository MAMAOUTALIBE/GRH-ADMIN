import { useEffect, useState } from "react";
import CommonSelect from "../../../../../../core/common/common-select/commonSelect";
import { DatePicker } from "antd";
import dayjs from "dayjs";

interface ReviewModalProps {
    reviewToEdit: any | null;
    reviewToDelete: any | null;
    allEmployees: any[];
    allReviewTypes: any[];
    onSave: (data: any) => Promise<void>;
    onDelete: () => Promise<void>;
}

const Modal = ({
    reviewToEdit,
    // reviewToDelete,
    allEmployees,
    allReviewTypes,
    onSave,
    onDelete,
}: ReviewModalProps) => {

    const [reviewer, setReviewer] = useState<any>(null);
    const [reviewee, setReviewee] = useState<any>(null);
    const [reviewType, setReviewType] = useState<any>(null);
    const [startDate, setStartDate] = useState<dayjs.Dayjs | null>(null);
    const [endDate, setEndDate] = useState<dayjs.Dayjs | null>(null);
    const [status, setStatus] = useState<any>(null);
    const [feedback, setFeedback] = useState("");

    const employeeOptions = allEmployees.map(emp => ({
        value: emp.id,
        label: emp.full_name,
    }));

    const reviewTypeOptions = allReviewTypes.map(type => ({
        value: type.id,
        label: type.name,
    }));

    const statusOptions = [
        { value: "Scheduled", label: "Planifié" },
        { value: "Completed", label: "Terminé" },
        { value: "Pending", label: "En attente" },
    ];

    useEffect(() => {
        if (reviewToEdit) {
            setReviewer(employeeOptions.find(opt => opt.value === reviewToEdit.reviewer) || null);
            setReviewee(employeeOptions.find(opt => opt.value === reviewToEdit.reviewee) || null);
            setReviewType(reviewTypeOptions.find(opt => opt.value === reviewToEdit.review_type) || null);
            setStartDate(reviewToEdit.start_date ? dayjs(reviewToEdit.start_date) : null);
            setEndDate(reviewToEdit.end_date ? dayjs(reviewToEdit.end_date) : null);
            setStatus(statusOptions.find(opt => opt.value === reviewToEdit.status) || null);
            setFeedback(reviewToEdit.feedback || "");
        } else {
            setReviewer(null);
            setReviewee(null);
            setReviewType(null);
            setStartDate(null);
            setEndDate(null);
            setStatus(null);
            setFeedback("");
        }
    }, [reviewToEdit, allEmployees, allReviewTypes]);


    const handleSubmit = async (e: React.FormEvent, isEdit: boolean) => {
        e.preventDefault();
        const payload = {
            id: isEdit ? reviewToEdit?.id : undefined,
            reviewer: reviewer?.value,
            reviewee: reviewee?.value,
            review_type: reviewType?.value,
            start_date: startDate ? startDate.format("YYYY-MM-DD") : null,
            end_date: endDate ? endDate.format("YYYY-MM-DD") : null,
            status: status?.value,
            feedback: feedback,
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
                                <h6 className="fw-bold mb-0">Ajouter une Évaluation</h6>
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
                                <div className="row">
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Évaluateur <span className="text-danger">*</span>
                                            </label>
                                            <CommonSelect
                                                options={employeeOptions}
                                                className="select"
                                                value={reviewer}
                                                onChange={setReviewer}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Évalué <span className="text-danger">*</span>
                                            </label>
                                            <CommonSelect
                                                options={employeeOptions}
                                                className="select"
                                                value={reviewee}
                                                onChange={setReviewee}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Type d'évaluation <span className="text-danger">*</span>
                                            </label>
                                            <CommonSelect
                                                options={reviewTypeOptions}
                                                className="select"
                                                value={reviewType}
                                                onChange={setReviewType}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Statut <span className="text-danger">*</span>
                                            </label>
                                            <CommonSelect
                                                options={statusOptions}
                                                className="select"
                                                value={status}
                                                onChange={setStatus}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Du <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group w-auto input-group-flat">
                                                <DatePicker
                                                    className="form-control"
                                                    value={startDate}
                                                    onChange={setStartDate}
                                                    format="YYYY-MM-DD"
                                                />
                                                <span className="input-group-text">
                                                    <i className="ti ti-calendar" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Au <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group w-auto input-group-flat">
                                                <DatePicker
                                                    className="form-control"
                                                    value={endDate}
                                                    onChange={setEndDate}
                                                    format="YYYY-MM-DD"
                                                />
                                                <span className="input-group-text">
                                                    <i className="ti ti-calendar" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-12">
                                        <div className="mb-3">
                                            <label className="form-label">Commentaires</label>
                                            <textarea className="form-control" rows={3} value={feedback} onChange={(e) => setFeedback(e.target.value)} />
                                        </div>
                                    </div>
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
                                <h6 className="fw-bold mb-0">Modifier Évaluation</h6>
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
                                <div className="row">
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Évaluateur <span className="text-danger">*</span>
                                            </label>
                                            <CommonSelect
                                                options={employeeOptions}
                                                className="select"
                                                value={reviewer}
                                                onChange={setReviewer}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Évalué <span className="text-danger">*</span>
                                            </label>
                                            <CommonSelect
                                                options={employeeOptions}
                                                className="select"
                                                value={reviewee}
                                                onChange={setReviewee}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Type d'évaluation <span className="text-danger">*</span>
                                            </label>
                                            <CommonSelect
                                                options={reviewTypeOptions}
                                                className="select"
                                                value={reviewType}
                                                onChange={setReviewType}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Statut <span className="text-danger">*</span>
                                            </label>
                                            <CommonSelect
                                                options={statusOptions}
                                                className="select"
                                                value={status}
                                                onChange={setStatus}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Du <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group w-auto input-group-flat">
                                                <DatePicker
                                                    className="form-control"
                                                    value={startDate}
                                                    onChange={setStartDate}
                                                    format="YYYY-MM-DD"
                                                />
                                                <span className="input-group-text">
                                                    <i className="ti ti-calendar" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Au <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group w-auto input-group-flat">
                                                <DatePicker
                                                    className="form-control"
                                                    value={endDate}
                                                    onChange={setEndDate}
                                                    format="YYYY-MM-DD"
                                                />
                                                <span className="input-group-text">
                                                    <i className="ti ti-calendar" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-12">
                                        <div className="mb-3">
                                            <label className="form-label">Commentaires</label>
                                            <textarea className="form-control" rows={3} value={feedback} onChange={(e) => setFeedback(e.target.value)} />
                                        </div>
                                    </div>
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
                                Voulez-vous vraiment supprimer cette évaluation ?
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
