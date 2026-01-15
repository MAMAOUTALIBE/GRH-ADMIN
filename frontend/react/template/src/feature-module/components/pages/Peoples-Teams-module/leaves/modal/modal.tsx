import { useEffect, useState } from "react";
import CommonSelect from "../../../../../../core/common/common-select/commonSelect";
import { DatePicker } from "antd";
import dayjs from "dayjs";

interface LeaveModalProps {
  leaveToEdit: any | null;
  leaveToDelete: any | null;
  allEmployees: any[];
  allLeaveTypes: any[];
  onSave: (data: any) => Promise<void>;
  onDelete: () => Promise<void>;
}

const Modal = ({
  leaveToEdit,
  // leaveToDelete,
  allEmployees,
  allLeaveTypes,
  onSave,
  onDelete,
}: LeaveModalProps) => {

  const [employee, setEmployee] = useState<any>(null);
  const [leaveType, setLeaveType] = useState<any>(null);
  const [startDate, setStartDate] = useState<dayjs.Dayjs | null>(null);
  const [endDate, setEndDate] = useState<dayjs.Dayjs | null>(null);
  const [reason, setReason] = useState("");
  const [remainingLeaves] = useState(12); // Mock value

  const employeeOptions = allEmployees.map(emp => ({
    value: emp.id,
    label: emp.full_name,
  }));

  const leaveTypeOptions = allLeaveTypes.map(type => ({
    value: type.id,
    label: type.name,
  }));

  useEffect(() => {
    if (leaveToEdit) {
      setEmployee(employeeOptions.find(opt => opt.value === leaveToEdit.employee) || null);
      setLeaveType(leaveTypeOptions.find(opt => opt.value === leaveToEdit.leave_type) || null);
      setStartDate(leaveToEdit.start_date ? dayjs(leaveToEdit.start_date) : null);
      setEndDate(leaveToEdit.end_date ? dayjs(leaveToEdit.end_date) : null);
      setReason(leaveToEdit.reason || "");
    } else {
      setEmployee(null);
      setLeaveType(null);
      setStartDate(null);
      setEndDate(null);
      setReason("");
    }
  }, [leaveToEdit, allEmployees, allLeaveTypes]);


  const handleSubmit = async (e: React.FormEvent, isEdit: boolean) => {
    e.preventDefault();
    const payload = {
      id: isEdit ? leaveToEdit?.id : undefined,
      employee: employee?.value,
      leave_type: leaveType?.value,
      start_date: startDate ? startDate.format("YYYY-MM-DD") : null,
      end_date: endDate ? endDate.format("YYYY-MM-DD") : null,
      reason: reason,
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
                <h6 className="fw-bold mb-0">Ajouter un Congé</h6>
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
                  <div className="col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">
                        Employé <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={employeeOptions}
                        className="select"
                        value={employee}
                        onChange={setEmployee}
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Type de Congé <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={leaveTypeOptions}
                        className="select"
                        value={leaveType}
                        onChange={setLeaveType}
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <label className="form-label">Jours Restants</label>
                      <input
                        type="text"
                        className="form-control"
                        value={remainingLeaves}
                        disabled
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
                      <label className="form-label">Motif</label>
                      <textarea className="form-control" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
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
                <h6 className="fw-bold mb-0">Modifier Congé</h6>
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
                  <div className="col-sm-12">
                    <div className="mb-3">
                      <label className="form-label">
                        Employé <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={employeeOptions}
                        className="select"
                        value={employee}
                        onChange={setEmployee}
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Type de Congé <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={leaveTypeOptions}
                        className="select"
                        value={leaveType}
                        onChange={setLeaveType}
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="mb-3">
                      <label className="form-label">Jours Restants</label>
                      <input
                        type="text"
                        className="form-control"
                        value={remainingLeaves}
                        disabled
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
                      <label className="form-label">Motif</label>
                      <textarea className="form-control" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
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
                Voulez-vous vraiment supprimer cette demande de congé ?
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
