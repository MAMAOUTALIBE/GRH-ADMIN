@if (Route::is(['manage']))
    <div class="modal fade" id="add_modal">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Add New Role</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i
                            class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('manage')}}">
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Role Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control">
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Category <span class="text-danger">*</span></label>
                            <select class="select">
                                <option>Select</option>
                                <option>Account Roles</option>
                                <option>Leadership Roles</option>
                            </select>
                        </div>
                        <div>
                            <label class="form-label">Description</label>
                            <textarea class="form-control" rows="3"></textarea>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex align-items-center justify-content-end">
                            <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Add Role</button>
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
                        <h6 class="fw-bold mb-0">Edit Role</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('manage')}}">
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Role Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" value="Admin">
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Category <span class="text-danger">*</span></label>
                            <select class="select">
                                <option>Select</option>
                                <option selected>Account Roles</option>
                                <option>Leadership Roles</option>
                            </select>
                        </div>
                        <div>
                            <label class="form-label">Description</label>
                            <textarea class="form-control" rows="3">Admin handles daily operations, user management, and data maintenance.</textarea>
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
                    <p class="mb-3">Are you sure want to delete role?</p>
                    <div class="d-flex justify-content-center">
                        <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2"
                            data-bs-dismiss="modal">Cancel</a>
                        <a href="{{ url('manage')}}" class="btn btn-danger w-100">Yes, Delete</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Modal  -->
@endif

@if (Route::is(['report-calendar']))
    <!-- Add New Event Start -->
    <div class="modal fade" id="add_event">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h6 class="mb-0">Add New Event</h6>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('calendar')}}">
                    <div class="modal-body">

                        <!-- start row -->
                        <div class="row">
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Event Name <span class="text-danger">*</span></label>
                                    <input type="text" class="form-control">
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Event Date <span class="text-danger">*</span></label>
                                    <div class="input-group w-auto input-group-flat">
                                        <input type="text" class="form-control" data-provider="flatpickr"
                                            data-date-format="d M, Y" placeholder="dd/mm/yyyy">
                                        <span class="input-group-text">
                                            <i class="ti ti-calendar"></i>
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div class="col-12">
                                <div>
                                    <label class="form-label">Event Category <span
                                            class="text-danger">*</span></label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option>Holiday</option>
                                        <option>Interview</option>
                                        <option>Meeting</option>
                                        <option>Training</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <!-- end row -->

                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-md btn-light me-2"
                            data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-md btn-primary">Add Event</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    <!-- Add New Event End -->

    <div class="modal fade" id="add_category">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h6 class="mb-0">Add New Category</h6>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('calendar')}}">
                    <div class="modal-body">

                        <!-- start row -->
                        <div class="row">
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Category Name <span class="text-danger">*</span></label>
                                    <input type="text" class="form-control">
                                </div>
                            </div>
                            <div class="col-12">
                                <div>
                                    <label class="form-label">Category Color <span
                                            class="text-danger">*</span></label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option>Green</option>
                                        <option>Yellow</option>
                                        <option>Red</option>
                                        <option>Blue</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <!-- end row -->

                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-md btn-light me-2"
                            data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-md btn-primary">Add Category</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Start Event -->
    <div class="modal fade" id="event_modal">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header bg-dark modal-bg">
                    <div class="modal-title text-white"><span id="eventTitle"></span></div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <div class="modal-body">
                    <p class="d-flex align-items-center fw-medium text-black mb-3"><i
                            class="ti ti-calendar-check text-default me-2"></i>26 Jul,2024 to 31 Jul,2024</p>
                    <p class="d-flex align-items-center fw-medium text-black mb-3"><i
                            class="ti ti-calendar-check text-default me-2"></i>11:00 AM to 12:15 PM</p>
                    <p class="d-flex align-items-center fw-medium text-black mb-3"><i
                            class="ti ti-map-pin-bolt text-default me-2"></i>Las Vegas, US</p>
                    <p class="d-flex align-items-center fw-medium text-black mb-0"><i
                            class="ti ti-calendar-check text-default me-2"></i>A recurring or repeating event is simply
                        any event that you will occur more than once on your calendar.</p>
                </div>
            </div>
        </div>
    </div>
    <!-- End Event -->
@endif

@if (Route::is(['reviews']))
    <!-- Start Modal  -->
    <div class="modal fade" id="delete_modal">
        <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content">
                <div class="modal-body text-center">
                    <div class="mb-3">
                        <span class="avatar bg-danger"><i class="ti ti-trash fs-24"></i></span>
                    </div>
                    <h6 class="mb-1">Delete Confirmation</h6>
                    <p class="mb-3">Are you sure want to delete review?</p>
                    <div class="d-flex justify-content-center">
                        <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2"
                            data-bs-dismiss="modal">Cancel</a>
                        <a href="{{ url('reviews')}}" class="btn btn-danger w-100">Yes, Delete</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Modal  -->
@endif

@if (Route::is(['review-types']))
    <!-- Start Modal  -->
    <div class="modal fade" id="delete_modal">
        <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content">
                <div class="modal-body text-center">
                    <div class="mb-3">
                        <span class="avatar bg-danger"><i class="ti ti-trash fs-24"></i></span>
                    </div>
                    <h6 class="mb-1">Delete Confirmation</h6>
                    <p class="mb-3">Are you sure want to delete review type?</p>
                    <div class="d-flex justify-content-center">
                        <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2"
                            data-bs-dismiss="modal">Cancel</a>
                        <a href="{{ url('reviews')}}" class="btn btn-danger w-100">Yes, Delete</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Modal  -->
@endif

@if (Route::is(['leaves']))
    <div class="modal fade" id="add_modal">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Add New Leave</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('leaves')}}">
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-sm-12">
                                <div class="mb-3">
                                    <label class="form-label">Employee Name <span class="text-danger">*</span></label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option>John Carter</option>
                                        <option>Sophia White</option>
                                        <option>Michael Johnson</option>
                                        <option>Emily Clark</option>
                                        <option>David Anderson</option>
                                    </select>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">Leave Type <span class="text-danger">*</span></label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option>Annual Leave</option>
                                        <option>Casual Leave</option>
                                        <option>Sick Leave</option>
                                    </select>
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
                                        <input type="text" class="form-control flatpickr-input"
                                            data-provider="flatpickr" data-date-format="d M, Y"
                                            placeholder="dd/mm/yyyy">
                                        <span class="input-group-text">
                                            <i class="ti ti-calendar"></i>
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">To <span class="text-danger">*</span></label>
                                    <div class="input-group w-auto input-group-flat">
                                        <input type="text" class="form-control flatpickr-input"
                                            data-provider="flatpickr" data-date-format="d M, Y"
                                            placeholder="dd/mm/yyyy">
                                        <span class="input-group-text">
                                            <i class="ti ti-calendar"></i>
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">Duration <span class="text-danger">*</span></label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option>Full Day</option>
                                        <option>First Half</option>
                                        <option>Second Half</option>
                                    </select>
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

    <div class="modal fade" id="edit_modal">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Edit Leave</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('leaves')}}">
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-sm-12">
                                <div class="mb-3">
                                    <label class="form-label">Employee Name <span class="text-danger">*</span></label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option selected>John Carter</option>
                                        <option>Sophia White</option>
                                        <option>Michael Johnson</option>
                                        <option>Emily Clark</option>
                                        <option>David Anderson</option>
                                    </select>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">Leave Type <span class="text-danger">*</span></label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option selected>Annual Leave</option>
                                        <option>Casual Leave</option>
                                        <option>Sick Leave</option>
                                    </select>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">Remaining Leaves</label>
                                    <input type="text" class="form-control" value="11" disabled>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">From <span class="text-danger">*</span></label>
                                    <div class="input-group w-auto input-group-flat">
                                        <input type="text" class="form-control flatpickr-input"
                                            data-provider="flatpickr" data-date-format="d M, Y" value="14/04/2025">
                                        <span class="input-group-text">
                                            <i class="ti ti-calendar"></i>
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">To <span class="text-danger">*</span></label>
                                    <div class="input-group w-auto input-group-flat">
                                        <input type="text" class="form-control flatpickr-input"
                                            data-provider="flatpickr" data-date-format="d M, Y" value="14/04/2025">
                                        <span class="input-group-text">
                                            <i class="ti ti-calendar"></i>
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">Duration <span class="text-danger">*</span></label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option selected>Full Day</option>
                                        <option>First Half</option>
                                        <option>Second Half</option>
                                    </select>
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="mb-3">
                                    <label class="form-label">Number of Days Leave</label>
                                    <input type="text" class="form-control" value="1" disabled>
                                </div>
                            </div>
                            <div class="col-sm-12">
                                <div>
                                    <label class="form-label">Reason</label>
                                    <textarea class="form-control" rows="3">Going to Hospital </textarea>
                                </div>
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

    <!-- Start Modal  -->
    <div class="modal fade" id="delete_modal">
        <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content">
                <div class="modal-body text-center">
                    <div class="mb-3">
                        <span class="avatar bg-danger"><i class="ti ti-trash fs-24"></i></span>
                    </div>
                    <h6 class="mb-1">Delete Confirmation</h6>
                    <p class="mb-3">Are you sure want to delete leave?</p>
                    <div class="d-flex justify-content-center">
                        <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2"
                            data-bs-dismiss="modal">Cancel</a>
                        <a href="{{ url('leaves')}}" class="btn btn-danger w-100">Yes, Delete</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Modal  -->
@endif

@if (Route::is(['leave-types']))
    <div class="modal fade" id="add_modal">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Add New Leave Type</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('leave-types')}}">
                    <div class="modal-body">
                        <div>
                            <label class="form-label">Leave Type <span class="text-danger">*</span></label>
                            <input type="text" class="form-control">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex align-items-center justify-content-end">
                            <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Add Leave Type</button>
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
                        <h6 class="fw-bold mb-0">Edit Leave</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('leave-types')}}">
                    <div class="modal-body">
                        <div>
                            <label class="form-label">Leave Type <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" value="Casual Leave">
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
                    <p class="mb-3">Are you sure want to delete leave type?</p>
                    <div class="d-flex justify-content-center">
                        <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2"
                            data-bs-dismiss="modal">Cancel</a>
                        <a href="{{ url('leave-types')}}" class="btn btn-danger w-100">Yes, Delete</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Modal  -->
@endif

@if (Route::is(['employees']))
    <!-- Start Modal  -->
    <div class="modal fade" id="delete_modal">
        <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content">
                <div class="modal-body text-center">
                    <div class="mb-3">
                        <span class="avatar bg-danger"><i class="ti ti-trash fs-24"></i></span>
                    </div>
                    <h6 class="mb-1">Delete Confirmation</h6>
                    <p class="mb-3">Are you sure want to delete employee?</p>
                    <div class="d-flex justify-content-center">
                        <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2"
                            data-bs-dismiss="modal">Cancel</a>
                        <a href="{{ url('employees')}}" class="btn btn-danger w-100">Yes, Delete</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Modal  -->
@endif

@if (Route::is(['employee-team']))
    <div class="modal fade" id="add_modal">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Add New Team</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('employee-team')}}">
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Team Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control">
                        </div>
                        <div>
                            <label class="form-label">Add Member <span class="text-danger">*</span></label>
                            <select class="select">
                                <option>Select</option>
                                <option>John Carter</option>
                                <option>Braun Kelton</option>
                                <option>Sophia White</option>
                                <option>Sarah Michelle</option>
                            </select>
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
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('employee-team')}}">
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Team Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" value="Design Team">
                        </div>
                        <div>
                            <label class="form-label">Add Member <span class="text-danger">*</span></label>
                            <select class="select">
                                <option>Select</option>
                                <option selected>John Carter</option>
                                <option>Braun Kelton</option>
                                <option>Sophia White</option>
                                <option>Sarah Michelle</option>
                            </select>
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
                        <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2"
                            data-bs-dismiss="modal">Cancel</a>
                        <a href="{{ url('employee-team')}}" class="btn btn-danger w-100">Yes, Delete</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Modal  -->
@endif

@if (Route::is(['employee-office']))
    <div class="modal fade" id="add_modal">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Add New Office</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('employee-office') }}">
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Office Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control">
                        </div>
                        <div>
                            <label class="form-label">Company Name <span class="text-danger">*</span></label>
                            <select class="select">
                                <option>Select</option>
                                <option>Nexa Core Solutions</option>
                                <option>Byte Forge Technologies</option>
                                <option>Code Pulse Innovations</option>
                                <option>Quantum Stack Solutions</option>
                            </select>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex align-items-center justify-content-end">
                            <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-primary">Add Office</button>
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
                        <h6 class="fw-bold mb-0">Edit Office</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('employee-office') }}">
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Office Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" value="Focus Technologies">
                        </div>
                        <div>
                            <label class="form-label">Company Name <span class="text-danger">*</span></label>
                            <select class="select">
                                <option>Select</option>
                                <option selected>Nexa Core Solutions</option>
                                <option>Byte Forge Technologies</option>
                                <option>Code Pulse Innovations</option>
                                <option>Quantum Stack Solutions</option>
                            </select>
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
                    <p class="mb-3">Are you sure want to delete office?</p>
                    <div class="d-flex justify-content-center">
                        <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2"
                            data-bs-dismiss="modal">Cancel</a>
                        <a href="{{ url('employee-office') }}" class="btn btn-danger w-100">Yes, Delete</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Modal  -->
@endif

@if (Route::is(['company-details']))
    <div class="modal fade" id="add_modal">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Add New Policy</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('company-details') }}">
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Policy Name <span class="text-danger">*</span></label>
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
                            <button type="submit" class="btn btn-primary">Add Policy</button>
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
                        <h6 class="fw-bold mb-0">Edit Policy</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal"
                        aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{ url('company-details') }}">
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Policy Name <span class="text-danger">*</span></label>
                            <input type="text" class="form-control" value="Leave & Attendance Policy">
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

    <div class="modal fade" id="delete_modal">
        <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content">
                <div class="modal-body text-center">
                    <div class="mb-3">
                        <span class="avatar bg-danger"><i class="ti ti-trash fs-24"></i></span>
                    </div>
                    <h6 class="mb-1">Delete Confirmation</h6>
                    <p class="mb-3">Are you sure want to delete policy?</p>
                    <div class="d-flex justify-content-center">
                        <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2"
                            data-bs-dismiss="modal">Cancel</a>
                        <a href="{{ url('company-details') }}" class="btn btn-danger w-100">Yes, Delete</a>
                    </div>
                </div>
            </div>
        </div>
    </div> <!-- end modal -->
@endif
