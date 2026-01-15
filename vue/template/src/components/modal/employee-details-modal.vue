<template>
    <div class="modal fade" id="edit_position">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Edit Position</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Team <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" value="Android Team">
                        </div>
                        <div>
                            <label class="form-label">Employment Type  <span class="text-danger">*</span></label>
                            <vue3-select 
                                v-model="selected"
                                :options="Employment"
                                placeholder="Select"
                            />
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex align-items-center justify-content-end">
                            <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Save Changes</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div> <!-- end modal -->

    <div class="modal fade" id="edit_manager">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Edit Manager</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div>
                            <label class="form-label">Manager <span class="text-danger">*</span></label>
                            <vue3-select 
                                v-model="selectedOne"
                                :options="Manager"
                                placeholder="Select"
                            />
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex align-items-center justify-content-end">
                            <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Save Changes</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div> <!-- end modal -->

    <div class="modal fade" id="add_people">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Add People</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div>
                            <label class="form-label">Add Member <span class="text-danger">*</span></label>
                            <input type="text" class="form-control">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex align-items-center justify-content-end">
                            <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Add People</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div> <!-- end modal -->

    <div class="modal fade" id="edit_office">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Edit Office</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Office Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" value="Focus Technologies">
                        </div>
                        <div>
                            <label class="form-label">Company Name <span class="text-danger">*</span></label>
                            <vue3-select 
                                v-model="selectedTwo"
                                :options="Company"
                                placeholder="Select"
                            />
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex align-items-center justify-content-end">
                            <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Save Changes</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div> <!-- end modal -->

    <div class="modal fade" id="edit_week">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Edit Working Week</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div class="d-flex align-items-center flex-wrap gap-3">
                            <div class="form-check">
                                <input type="checkbox" class="form-check-input" id="customCheck1">
                                <label class="form-check-label fw-normal" for="customCheck1">Mon</label>
                            </div>
                            <div class="form-check">
                                <input type="checkbox" class="form-check-input" id="customCheck2">
                                <label class="form-check-label fw-normal" for="customCheck2">Tue</label>
                            </div>
                            <div class="form-check">
                                <input type="checkbox" class="form-check-input" id="customCheck3">
                                <label class="form-check-label fw-normal" for="customCheck3">Wed</label>
                            </div>
                            <div class="form-check">
                                <input type="checkbox" class="form-check-input" id="customCheck4">
                                <label class="form-check-label fw-normal" for="customCheck4">Thu</label>
                            </div>
                            <div class="form-check">
                                <input type="checkbox" class="form-check-input" id="customCheck5">
                                <label class="form-check-label fw-normal" for="customCheck5">Fri</label>
                            </div>
                            <div class="form-check">
                                <input type="checkbox" class="form-check-input" id="customCheck6">
                                <label class="form-check-label fw-normal" for="customCheck6">Sat</label>
                            </div>
                            <div class="form-check">
                                <input type="checkbox" class="form-check-input" id="customCheck7">
                                <label class="form-check-label fw-normal" for="customCheck7">Sun</label>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex align-items-center justify-content-end">
                            <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Save Changes</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div> <!-- end modal -->

    <div class="modal fade" id="edit_contact">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Edit Contact</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Phone Number <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" value="+1 56598 98956">
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Web Site <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" value="www.focustechnology.com">
                        </div>
                        <div>
                            <label class="form-label">Linkedin <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" value="#johncarter">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex align-items-center justify-content-end">
                            <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Save Changes</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div> <!-- end modal -->

    <div class="modal fade" id="add_document">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Add New Document</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Document Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control">
                        </div>
                        <div>
                            <label class="form-label">Upload Document <span class="text-danger">*</span></label>
                            <div class="file-uploader">
                                <input type="file" class="form-control">
                                <a href="#" class="input-file">
                                    <span class="browse-btn">Browse Files</span>
                                    <span class="browse-text">No Files Selected</span>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex align-items-center justify-content-end">
                            <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Add Document</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div> <!-- end modal -->

    <div class="modal fade" id="edit_document">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Edit Document</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Document Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" value="Appraisal Letter">
                        </div>
                        <div>
                            <label class="form-label">Upload Document <span class="text-danger">*</span></label>
                            <div class="file-uploader">
                                <input type="file" class="form-control">
                                <a href="#" class="input-file">
                                    <span class="browse-btn">Browse Files</span>
                                    <span class="browse-text">No Files Selected</span>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex align-items-center justify-content-end">
                            <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Save Changes</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div> <!-- end modal -->

    <div class="modal fade" id="add_leave">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Add New Leave</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-sm-12">
                                <div class="mb-3">
                                    <label class="form-label">Employee Name <span class="text-danger">*</span></label>
                                    <vue3-select 
                                        v-model="selectedThree"
                                        :options="Employee"
                                        placeholder="Select"
                                    />
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">Leave Type <span class="text-danger">*</span></label>
                                    <vue3-select 
                                        v-model="selectedFour"
                                        :options="Leave"
                                        placeholder="Select"
                                    />
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">Remaining Leaves</label>
                                    <input type="text" class="form-control" placeholder="0" disabled>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">From <span class="text-danger">*</span></label>
                                    <div class="input-group w-auto input-group-flat">
                                        <a-date-picker v-model="valueOne" class="form-control flatpickr-input" placeholder="dd/mm/yyyy" />
                                    </div>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">To <span class="text-danger">*</span></label>
                                    <div class="input-group w-auto input-group-flat">
                                        <a-date-picker v-model="valueTwo" class="form-control flatpickr-input" placeholder="dd/mm/yyyy" />
                                    </div>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">Duration <span class="text-danger">*</span></label>
                                    <vue3-select 
                                        v-model="selectedFive"
                                        :options="Duration"
                                        placeholder="Select"
                                    />
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">Number of Days Leave</label>
                                    <input type="text" class="form-control" placeholder="0" disabled>
                                </div>
                            </div>
                            <div class="col-sm-12">
                                <div>
                                    <label class="form-label">Reason</label>
                                    <textarea class="form-control" rows="3"></textarea>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex align-items-center justify-content-end">
                            <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Add Leave</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div> <!-- end modal -->

    <div class="modal fade" id="delete_modal">
        <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content">
                <div class="modal-body text-center">
                    <div class="mb-3">
                        <span class="avatar bg-danger"><i class="ti ti-trash fs-24"></i></span>
                    </div>
                    <h6 class="mb-1">Delete Confirmation</h6>
                    <p class="mb-3">Are you sure want to delete document?</p>
                    <div class="d-flex justify-content-center">
                        <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2" data-bs-dismiss="modal">Cancel</a>
                        <router-link to="/employees/employee-details" class="btn btn-danger w-100">Yes, Delete</router-link>
                    </div>
                </div>
            </div>
        </div>
    </div> <!-- end modal -->
</template>

<script>
import { ref } from 'vue';
const valueOne = ref();
const valueTwo = ref();

export default {
    data(){
        return{
            valueOne,
            valueTwo,
            selected: "Permanent",
            selectedOne: "Victoria Celestie",
            selectedTwo: "Nexa Core Solutions",
            selectedThree: null,
            selectedFour: null,
            selectedFive: null,
            Employment: [
                { label: "Permanent", value: "Permanent" },
                { label: "Intern", value: "Intern" },
            ],
            Manager: [
                { label: "Victoria Celestie", value: "Victoria Celestie" },
                { label: "Madison Andrew", value: "Madison Andrew" },
                { label: "Ryan Christopher", value: "Ryan Christopher" },
                { label: "Emily Lauren", value: "Emily Lauren" },
            ],
            Company: [
                { label: "Nexa Core Solutions", value: "Nexa Core Solutions" },
                { label: "Byte Forge Technologies", value: "Byte Forge Technologies" },
                { label: "Code Pulse Innovations", value: "Code Pulse Innovations" },
                { label: "Quantum Stack Solutions", value: "Quantum Stack Solutions" },
            ],
            Employee: [
                { label: "John Carter", value: "John Carter" },
                { label: "Sophia White", value: "Sophia White" },
                { label: "Michael Johnson", value: "Michael Johnson" },
                { label: "Emily Clark", value: "Emily Clark" },
                { label: "David Anderson", value: "David Anderson" },
            ],
            Leave: [
                { label: "Annual Leave", value: "Annual Leave" },
                { label: "Casual Leave", value: "Casual Leave" },
                { label: "Sick Leave", value: "Sick Leave" },
            ],
            Duration: [
                { label: "Full Day", value: "Full Day"},
                { label: "First Half", value: "First Half"},
                { label: "Second Half", value: "Second Half"},
            ]
        }
    }
}
</script>