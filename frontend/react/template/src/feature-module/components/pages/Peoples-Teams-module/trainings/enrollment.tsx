import { useState } from "react";
import CommonSelect from "../../../../../core/common/common-select/commonSelect";

interface EnrollmentProps {
    trainings: any[];
    allEmployees: any[];
    onSave: (trainingId: number, employeeIds: number[]) => Promise<void>;
}

const Enrollment = ({ trainings, allEmployees, onSave }: EnrollmentProps) => {
    const [selectedTraining, setSelectedTraining] = useState<any>(null);
    const [selectedEmployees, setSelectedEmployees] = useState<any[]>([]);

    // Filtre pour ne montrer que les formations actives/planifiées
    const activeTrainings = trainings.filter(t => t.status === "planifiee" || t.status === "en_cours");

    const trainingOptions = activeTrainings.map(t => ({
        value: t.id,
        label: `${t.title} (${t.start_date})`,
    }));

    const employeeOptions = allEmployees.map(emp => ({
        value: emp.id,
        label: emp.full_name || `${emp.first_name} ${emp.last_name}`,
    }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedTraining && selectedEmployees.length > 0) {
            await onSave(selectedTraining.value, selectedEmployees.map(emp => emp.value));
            // Reset fields
            setSelectedTraining(null);
            setSelectedEmployees([]);
            alert("Inscription réussie !");
        } else {
            alert("Veuillez sélectionner une formation et au moins un employé.");
        }
    };

    return (
        <div className="card">
            <div className="card-header">
                <h5 className="card-title">Inscrire un employé à une formation</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <div className="col-md-6">
                            <div className="mb-3">
                                <label className="form-label">Choisir la formation <span className="text-danger">*</span></label>
                                <CommonSelect
                                    options={trainingOptions}
                                    defaultValue={selectedTraining}
                                    onChange={setSelectedTraining}
                                    className="select"
                                />
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="mb-3">
                                <label className="form-label">Choisir les employés <span className="text-danger">*</span></label>
                                <CommonSelect
                                    options={employeeOptions}
                                    defaultValue={selectedEmployees}
                                    onChange={setSelectedEmployees}
                                    className="select"
                                    isMulti={true}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="text-end">
                        <button type="submit" className="btn btn-primary">
                            Inscrire
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Enrollment;
