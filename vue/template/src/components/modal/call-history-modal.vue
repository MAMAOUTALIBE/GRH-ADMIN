<template>
    <div class="modal fade" id="call_history">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="d-flex align-items-center">
                        <h6 class="modal-title">Caller Details</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div class="card shadow-none">
                            <div class="card-body">
                                <div class="text-center">
                                    <div class="avatar avatar-xxxl mb-3">
                                        <img src="@/assets/img/users/user-01.jpg" alt="img" class="rounded-circle">
                                    </div>
                                </div>
                                <div class="d-flex align-items-center justify-content-center">
                                    <router-link to="/calls/video-call" class="btn btn-light btn-icon rounded-circle p-0 d-flex align-items-center justify-content-center me-3"><i class="ti ti-video fs-13"></i></router-link>
                                    <router-link to="/appliations/chat" class="btn btn-light btn-icon rounded-circle p-0 d-flex align-items-center justify-content-center me-3"><i class="ti ti-message fs-13"></i></router-link>
                                    <router-link to="/calls/voice-call" class="btn btn-light btn-icon rounded-circle p-0 d-flex align-items-center justify-content-center"><i class="ti ti-phone fs-13"></i></router-link>
                                </div>
                            </div>
                        </div>
                        <!-- start row -->
                        <div class="row g-3">
                            <div class="col-md-6">
                                <div>
                                    <p class="mb-1 fs-13">Name</p>
                                    <h6 class="fw-medium fs-14 mb-0">Anthony Lewis</h6>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div>
                                    <p class="mb-1 fs-13">Total Calls</p>
                                    <h6 class="fw-medium fs-14 mb-0">20</h6>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div>
                                    <p class="mb-1 fs-13">Phone</p>
                                    <h6 class="fw-medium fs-14 mb-0">(123) 4567 890</h6>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div>
                                    <p class="mb-1 fs-13">Average Call Timing</p>
                                    <h6 class="fw-medium fs-14 mb-0">00:30</h6>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div>
                                    <p class="mb-1 fs-13">Email</p>
                                    <h6 class="fw-medium fs-14 mb-0">anthony@example.com</h6>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div>
                                    <p class="mb-1 fs-13">Average Waiting Time</p>
                                    <h6 class="fw-medium fs-14 mb-0">00:05</h6>
                                </div>
                            </div>
                        </div>
                        <!-- end row -->
                    </div>
                </form>
            </div>
        </div>
    </div>
    <!-- Call End -->

    <!-- Delete Modal Start -->
    <div class="modal fade" id="delete_modal">
        <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content">
                <div class="modal-body text-center">
                    <div class="mb-3">
                        <span class="avatar bg-danger"><i class="ti ti-trash fs-24"></i></span>
                    </div>
                    <h6 class="mb-1">Delete Confirmation</h6>
                    <p class="mb-3">Are you sure want to delete?</p>
                    <div class="d-flex justify-content-center">
                        <a href="javascript:void(0);" class="btn btn-light me-3" data-bs-dismiss="modal">Cancel</a>
                        <router-link to="/calls/call-history" class="btn btn-danger">Yes, Delete</router-link>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- Delete Modal End -->

</template>