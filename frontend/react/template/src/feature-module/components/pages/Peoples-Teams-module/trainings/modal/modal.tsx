import { useEffect, useState } from "react";
import CommonSelect from "../../../../../../core/common/common-select/commonSelect";
import { DatePicker } from "antd";
import dayjs from "dayjs";

interface TrainingModalProps {
    trainingToEdit: any | null;
    trainingToDelete: any | null;
    allEmployees: any[];
    allTrainingTypes: any[];
    allProviders: any[];
    onSave: (data: any) => Promise<void>;
    onDelete: () => Promise<void>;
}

const Modal = ({
    trainingToEdit,
    // trainingToDelete,
    allEmployees,
    allTrainingTypes,
    allProviders,
    onSave,
    onDelete,
}: TrainingModalProps) => {

    const [trainingType, setTrainingType] = useState<any>(null);
    const [trainer, setTrainer] = useState("");
    const [selectedEmployees, setSelectedEmployees] = useState<any[]>([]);
    const [startDate, setStartDate] = useState<dayjs.Dayjs | null>(null);
    const [endDate, setEndDate] = useState<dayjs.Dayjs | null>(null);
    const [description, setDescription] = useState("");
    const [cost, setCost] = useState<number | string>(0);
    const [status, setStatus] = useState<any>(null);

    // New Fields
    const [mode, setMode] = useState<any>(null);
    const [provider, setProvider] = useState<any>(null);

    const [duration, setDuration] = useState("");
    const [currency, setCurrency] = useState("XOF");

    const employeeOptions = allEmployees.map(emp => ({
        value: emp.id,
        label: emp.full_name || `${emp.first_name} ${emp.last_name}`,
    }));

    const trainingTypeOptions = allTrainingTypes.map(type => ({
        value: type.id,
        label: type.name,
    }));

    const providerOptions = allProviders.map(p => ({
        value: p.id,
        label: p.name,
    }));

    const statusOptions = [
        { value: "planned", label: "Planifiée" },
        { value: "ongoing", label: "En cours" },
        { value: "done", label: "Terminée" },
        { value: "cancelled", label: "Annulée" },
    ];

    const modeOptions = [
        { value: "presentiel", label: "Présentiel" },
        { value: "distanciel", label: "Distanciel" },
        { value: "hybride", label: "Hybride" },
    ];

    useEffect(() => {
        if (trainingToEdit) {
            setTrainingType(trainingTypeOptions.find(opt => opt.value === trainingToEdit.training_type) || null);
            setTrainer(trainingToEdit.trainer || "");

            const empIds = trainingToEdit.employees || [];
            setSelectedEmployees(employeeOptions.filter(opt => empIds.includes(opt.value)));

            setStartDate(trainingToEdit.start_date ? dayjs(trainingToEdit.start_date) : null);
            setEndDate(trainingToEdit.end_date ? dayjs(trainingToEdit.end_date) : null);
            setDescription(trainingToEdit.description || "");
            setCost(trainingToEdit.cost || 0);
            setStatus(statusOptions.find(opt => opt.value === trainingToEdit.status) || null);

            // New Fields Logic
            setMode(modeOptions.find(opt => opt.value === trainingToEdit.mode) || null);
            setProvider(providerOptions.find(opt => opt.value === trainingToEdit.provider) || null);
            setDuration(trainingToEdit.duration || "");
            setCurrency(trainingToEdit.currency || "XOF");
        } else {
            setTrainingType(null);
            setTrainer("");
            setSelectedEmployees([]);
            setStartDate(null);
            setEndDate(null);
            setDescription("");
            setCost(0);
            setStatus(null);

            // New Fields Reset
            setMode(null);
            setProvider(null);
            setDuration("");
            setCurrency("XOF");
        }
    }, [trainingToEdit, allEmployees, allTrainingTypes, allProviders]);


    const handleSubmit = async (e: React.FormEvent, isEdit: boolean) => {
        e.preventDefault();
        const payload = {
            id: isEdit ? trainingToEdit?.id : undefined,
            training_type: trainingType?.value,
            trainer,
            employees: selectedEmployees.map(emp => emp.value),
            start_date: startDate ? startDate.format("YYYY-MM-DD") : null,
            end_date: endDate ? endDate.format("YYYY-MM-DD") : null,
            description,
            cost,
            status: status?.value,
            // New Payload Fields
            mode: mode?.value,
            provider: provider?.value,
            duration,
            currency
        };
        await onSave(payload);
    };

    const renderFormFields = () => (
        <div className="row">
            <div className="col-md-6">
                <div className="mb-3">
                    <label className="form-label">
                        Type de Formation <span className="text-danger">*</span>
                    </label>
                    <CommonSelect
                        options={trainingTypeOptions}
                        defaultValue={trainingType}
                        onChange={setTrainingType}
                        className="select"
                    />
                </div>
            </div>

            <div className="col-md-6">
                <div className="mb-3">
                    <label className="form-label">Mode</label>
                    <CommonSelect
                        options={modeOptions}
                        defaultValue={mode}
                        onChange={setMode}
                        className="select"
                    />
                </div>
            </div>

            <div className="col-md-6">
                <div className="mb-3">
                    <label className="form-label">Formateur (Interne) <span className="text-danger">*</span></label>
                    <input
                        type="text"
                        className="form-control"
                        value={trainer}
                        onChange={(e) => setTrainer(e.target.value)}
                        required
                    />
                </div>
            </div>

            <div className="col-md-6">
                <div className="mb-3">
                    <label className="form-label">Prestataire (Externe)</label>
                    <CommonSelect
                        options={providerOptions}
                        defaultValue={provider}
                        onChange={setProvider}
                        className="select"
                    />
                </div>
            </div>

            <div className="col-md-12">
                <div className="mb-3">
                    <label className="form-label">Participants</label>
                    <CommonSelect
                        options={employeeOptions}
                        defaultValue={selectedEmployees}
                        onChange={setSelectedEmployees}
                        className="select"
                        isMulti={true}
                    />
                </div>
            </div>

            <div className="col-md-4">
                <div className="mb-3">
                    <label className="form-label">Date de début <span className="text-danger">*</span></label>
                    <div className="input-icon-end position-relative">
                        <DatePicker
                            className="form-control datetimepicker"
                            format={{ format: "YYYY-MM-DD", type: "mask" }}
                            onChange={setStartDate}
                            value={startDate}
                        />
                        <span className="input-icon-addon">
                            <i className="ti ti-calendar" />
                        </span>
                    </div>
                </div>
            </div>

            <div className="col-md-4">
                <div className="mb-3">
                    <label className="form-label">Date de fin <span className="text-danger">*</span></label>
                    <div className="input-icon-end position-relative">
                        <DatePicker
                            className="form-control datetimepicker"
                            format={{ format: "YYYY-MM-DD", type: "mask" }}
                            onChange={setEndDate}
                            value={endDate}
                        />
                        <span className="input-icon-addon">
                            <i className="ti ti-calendar" />
                        </span>
                    </div>
                </div>
            </div>

            <div className="col-md-4">
                <div className="mb-3">
                    <label className="form-label">Durée (ex: 3 jours)</label>
                    <input
                        type="text"
                        className="form-control"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                    />
                </div>
            </div>

            <div className="col-md-6">
                <div className="mb-3">
                    <label className="form-label">Coût</label>
                    <input
                        type="number"
                        className="form-control"
                        value={cost}
                        onChange={(e) => setCost(e.target.value)}
                    />
                </div>
            </div>
            <div className="col-md-3">
                <div className="mb-3">
                    <label className="form-label">Devise</label>
                    <input
                        type="text"
                        className="form-control"
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                    />
                </div>
            </div>

            <div className="col-md-3">
                <div className="mb-3">
                    <label className="form-label">Statut</label>
                    <CommonSelect
                        options={statusOptions}
                        defaultValue={status}
                        onChange={setStatus}
                        className="select"
                    />
                </div>
            </div>

            <div className="col-md-12">
                <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                        className="form-control"
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* Add Modal */}
            <div className="modal fade" id="add_modal">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <div className="page-title">
                                <h6 className="fw-bold mb-0">Ajouter une Formation</h6>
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
                                {renderFormFields()}
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-light me-2"
                                    data-bs-dismiss="modal"
                                >
                                    Annuler
                                </button>
                                <button type="submit" className="btn btn-primary" data-bs-dismiss="modal">
                                    Ajouter
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            {/* /Add Modal */}

            {/* Edit Modal */}
            <div className="modal fade" id="edit_modal">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <div className="page-title">
                                <h6 className="fw-bold mb-0">Modifier la Formation</h6>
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
                                {renderFormFields()}
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-light me-2"
                                    data-bs-dismiss="modal"
                                >
                                    Annuler
                                </button>
                                <button type="submit" className="btn btn-primary" data-bs-dismiss="modal">
                                    Enregistrer
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            {/* /Edit Modal */}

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
                                Êtes-vous sûr de vouloir supprimer cette formation ? Cette action est irréversible.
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
                                    Oui, supprimer
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* /Delete Modal */}
        </>
    );
};

export default Modal;
