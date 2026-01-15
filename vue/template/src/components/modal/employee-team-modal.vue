<template>
    <div class="modal fade" id="add_modal">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Add New Team</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Team Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control">
                        </div>
                        <div>
                            <label class="form-label">Add Member <span class="text-danger">*</span></label>
                            <vue3-select 
                                v-model="selected"
                                :options="AddMember"
                                placeholder="Select"
                            />
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex align-items-center justify-content-end">
                            <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Add Team</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div> <!-- end modal -->

    <div class="modal fade" id="edit_modal">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Edit Team</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Team Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" value="Design Team">
                        </div>
                        <div>
                            <label class="form-label">Add Member <span class="text-danger">*</span></label>
                            <vue3-select 
                                v-model="selectedOne"
                                :options="AddMember"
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

    <!-- Start Modal  -->
    <div class="modal fade" id="delete_modal">
        <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content">
                <div class="modal-body text-center">
                    <div class="mb-3">
                        <span class="avatar bg-danger"><i class="ti ti-trash fs-24"></i></span>
                    </div>
                    <h6 class="mb-1">Delete Confirmation</h6>
                    <p class="mb-3">Are you sure want to delete team?</p>
                    <div class="d-flex justify-content-center">
                        <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2" data-bs-dismiss="modal">Cancel</a>
                        <router-link to="/employees/employee-team" class="btn btn-danger w-100">Yes, Delete</router-link>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Modal  -->
</template>

<script>
export default {
    data(){
        return{
            selected: null,
            selectedOne: "John Carter",
            AddMember: [
                { label: "John Carter", value: "John Carter" },
                { label: "Braun Kelton", value: "Braun Kelton" },
                { label: "Sophia White", value: "Sophia White" },
                { label: "Sarah Michelle", value: "Sarah Michelle" },
            ]
        }
    }
}
</script>