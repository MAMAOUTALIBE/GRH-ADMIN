<?php $page = 'index-2'; ?>
@extends('layout.mainlayout')
@section('content')

    <!-- ========================
        Start Page Content
    ========================= -->
        
    <div class="page-wrapper">

        <!-- Start Content -->
        <div class="content pb-0">

            <!-- Page Header -->
            <div>
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb breadcrumb-divide p-0">
                        <li class="breadcrumb-item d-flex align-items-center"><a href="{{url('index')}}"><i class="ti ti-home me-1"></i>Home</a></li>
                        <li class="breadcrumb-item active" aria-current="page">Dashboard</li>
                    </ol>
                </nav>
            </div>
            <!-- End Page Header -->

            <div class="d-flex align-items-center mb-3 pb-1">
                <a href="{{url('index-2')}}" class="btn btn-dark fs-14 me-2">Admin Dashboard</a>
                <a href="{{url('employee-dashboard-2')}}" class="btn btn-outline-white bg-light fs-14">Employee Dashboard</a>
            </div>

            <!-- start row -->
            <div class="row">

                <div class="col-lg-3 col-sm-6">
                    <div class="card bg-teal border-0">
                        <div class="card-body d-flex align-items-center justify-content-between">
                            <div>
                                <p class="mb-1 text-white">Employees</p>
                                <h4 class="fw-bold text-white mb-0">700</h4>
                            </div>
                            <div class="avatar avtar-lg bg-white"><img src="{{URL::asset('build/img/icons/dashboard-icon-01.svg')}}" class="w-auto h-auto" alt="Icon"></div>
                        </div> <!-- end card body -->
                    </div>  <!-- end card -->
                </div> <!-- end col -->

                <div class="col-lg-3 col-sm-6">
                    <div class="card bg-primary border-0">
                        <div class="card-body d-flex align-items-center justify-content-between">
                            <div>
                                <p class="mb-1 text-white">Companies</p>
                                <h4 class="fw-bold text-white mb-0">30</h4>
                            </div>
                            <div class="avatar avtar-lg bg-white"><img src="{{URL::asset('build/img/icons/dashboard-icon-02.svg')}}" class="w-auto h-auto" alt="Icon"></div>
                        </div> <!-- end card body -->
                    </div> <!-- end card -->
                </div> <!-- end col -->

                <div class="col-lg-3 col-sm-6">
                    <div class="card bg-orange border-0">
                        <div class="card-body d-flex align-items-center justify-content-between">
                            <div>
                                <p class="mb-1 text-white">Leaves</p>
                                <h4 class="fw-bold text-white mb-0">9</h4>
                            </div>
                            <div class="avatar avtar-lg bg-white"><img src="{{URL::asset('build/img/icons/dashboard-icon-03.svg')}}" class="w-auto h-auto" alt="Icon"></div>
                        </div> <!-- end card body -->
                    </div> <!-- end card -->
                </div> <!-- end col -->

                <div class="col-lg-3 col-sm-6">
                    <div class="card bg-success border-0">
                        <div class="card-body d-flex align-items-center justify-content-between">
                            <div>
                                <p class="mb-1 text-white">Salary</p>
                                <h4 class="fw-bold text-white mb-0">$5.8M</h4>
                            </div>
                            <div class="avatar avtar-lg bg-white"><img src="{{URL::asset('build/img/icons/dashboard-icon-04.svg')}}" class="w-auto h-auto" alt="Icon"></div>
                        </div> <!-- end card body -->
                    </div> <!-- end card -->
                </div> <!-- end col -->

            </div>
            <!-- end row -->

            <!-- start row -->
            <div class="row">

                <div class="col-lg-6">
                    <div class="card shadow">
                        <div class="card-header">
                            <h6 class="fw-bold mb-0">Total Employees</h6>
                        </div>
                        <div class="card-body">
                            <div id="total-employee-chart"></div>
                        </div> <!-- end card body -->
                    </div> <!-- end card -->
                </div> <!-- end col -->

                <div class="col-lg-6">
                    <div class="card shadow">
                        <div class="card-header">
                            <h6 class="fw-bold mb-0">Total Salary By Unit</h6>
                        </div>
                        <div class="card-body">
                            <div id="salary-chart"></div>
                        </div> <!-- end card body -->
                    </div> <!-- end card -->
                </div> <!-- end col -->

            </div>
            <!-- end row -->  

            <!-- start row -->
            <div class="row">

                <div class="col-xl-4 d-flex">
                    <div class="card shadow flex-fill">
                        <div class="card-header d-flex align-items-center justify-content-between">
                            <h6 class="fw-bold mb-0">Team Leads</h6>
                            <a href="{{url('manage-team-lead')}}" class="btn btn-sm btn-outline-white">Manage Team</a>
                        </div>
                        <div class="card-body">

                            <div class="card lead-card border-0 mb-3">
                                <div class="card-body p-0 d-flex align-items-center">
                                    <div class="rounded border bg-white flex-fill p-2">
                                        <div class="d-flex align-items-center p-1">
                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                <img src="{{URL::asset('build/img/managers/manager-01.jpg')}}" alt="img">
                                            </a>
                                            <div class="ms-2">
                                                <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">Braun Kelton</a></h6>
                                                <p class="fs-13 mb-0">PHP</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="d-inline-flex action-hover">
                                        <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                        <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_modal"><i class="ti ti-edit"></i></a>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                            <div class="card lead-card border-0 mb-3">
                                <div class="card-body p-0 d-flex align-items-center">
                                    <div class="rounded border bg-white flex-fill p-2">
                                        <div class="d-flex align-items-center p-1">
                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                <img src="{{URL::asset('build/img/managers/manager-02.jpg')}}" alt="img">
                                            </a>
                                            <div class="ms-2">
                                                <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">Sarah Michelle</a></h6>
                                                <p class="fs-13 mb-0">IOS</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="d-inline-flex action-hover">
                                        <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                        <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_modal"><i class="ti ti-edit"></i></a>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                            <div class="card lead-card border-0 mb-3">
                                <div class="card-body p-0 d-flex align-items-center">
                                    <div class="rounded border bg-white flex-fill p-2">
                                        <div class="d-flex align-items-center p-1">
                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                <img src="{{URL::asset('build/img/managers/manager-03.jpg')}}" alt="img">
                                            </a>
                                            <div class="ms-2">
                                                <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">Daniel Patrick</a></h6>
                                                <p class="fs-13 mb-0">HTML</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="d-inline-flex action-hover">
                                        <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                        <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_modal"><i class="ti ti-edit"></i></a>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                            <div class="card lead-card border-0 mb-0">
                                <div class="card-body p-0 d-flex align-items-center">
                                    <div class="rounded border bg-white flex-fill p-2">
                                        <div class="d-flex align-items-center p-1">
                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                <img src="{{URL::asset('build/img/managers/manager-04.jpg')}}" alt="img">
                                            </a>
                                            <div class="ms-2">
                                                <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">Emily Lauren</a></h6>
                                                <p class="fs-13 mb-0">UI/UX</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="d-inline-flex action-hover">
                                        <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                        <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_modal"><i class="ti ti-edit"></i></a>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                        </div> <!-- end card body -->
                    </div> <!-- end card -->
                </div> <!-- end col -->

                <div class="col-xl-4 d-flex">
                    <div class="card shadow flex-fill">
                        <div class="card-header d-flex align-items-center justify-content-between">
                            <h6 class="fw-bold mb-0">Recent Activities</h6>
                            <a href="#" class="btn btn-sm btn-icon btn-outline-white border-0"><i class="ti ti-refresh"></i></a>
                        </div>
                        <div class="card-body">
                            <div class="d-flex align-items-center justify-content-between mb-3">
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded flex-shrink-0">
                                        <img src="{{URL::asset('build/img/employees/employee-01.jpg')}}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">John Carter</a></h6>
                                        <p class="fs-13 mb-0 text-truncate">Added New Project HRMS Dashboard</p>
                                    </div>
                                </div>
                                <span class="badge badge-soft-primary"><i class="ti ti-clock-hour-3 me-1"></i>06:20 PM</span>
                            </div>
                            <div class="d-flex align-items-center justify-content-between mb-3">
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded flex-shrink-0">
                                        <img src="{{URL::asset('build/img/employees/employee-02.jpg')}}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">Sophia White</a></h6>
                                        <p class="fs-13 mb-0 text-truncate">Commented on Uploaded Document</p>
                                    </div>
                                </div>
                                <span class="badge badge-soft-primary"><i class="ti ti-clock-hour-3 me-1"></i>04:00 PM</span>
                            </div>
                            <div class="d-flex align-items-center justify-content-between mb-3">
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded flex-shrink-0">
                                        <img src="{{URL::asset('build/img/employees/employee-03.jpg')}}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">Michael Johnson</a></h6>
                                        <p class="fs-13 mb-0 text-truncate">Approved Task Projects</p>
                                    </div>
                                </div>
                                <span class="badge badge-soft-primary"><i class="ti ti-clock-hour-3 me-1"></i>02:30 PM</span>
                            </div>
                            <div class="d-flex align-items-center justify-content-between mb-3">
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded flex-shrink-0">
                                        <img src="{{URL::asset('build/img/employees/employee-04.jpg')}}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">Emily Clark</a></h6>
                                        <p class="fs-13 mb-0 text-truncate">Requesting Access to Module Tickets</p>
                                    </div>
                                </div>
                                <span class="badge badge-soft-primary"><i class="ti ti-clock-hour-3 me-1"></i>12:10 PM</span>
                            </div>
                            <div class="d-flex align-items-center justify-content-between mb-3">
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded flex-shrink-0">
                                        <img src="{{URL::asset('build/img/employees/employee-05.jpg')}}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">David Anderson</a></h6>
                                        <p class="fs-13 mb-0 text-truncate">Downloaded App Reports</p>
                                    </div>
                                </div>
                                <span class="badge badge-soft-primary"><i class="ti ti-clock-hour-3 me-1"></i>10:40 AM</span>
                            </div>
                            <div class="d-flex align-items-center justify-content-between">
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded flex-shrink-0">
                                        <img src="{{URL::asset('build/img/employees/employee-06.jpg')}}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">Olivia Haris</a></h6>
                                        <p class="fs-13 mb-0 text-truncate">Completed ticket module in HRMS</p>
                                    </div>
                                </div>
                                <span class="badge badge-soft-primary"><i class="ti ti-clock-hour-3 me-1"></i>09:50 AM</span>
                            </div>
                        </div> <!-- end card body -->
                    </div> <!-- end card -->
                </div> <!-- end col -->

                <div class="col-xl-4 d-flex">
                    <div class="card shadow flex-fill">
                        <div class="card-header d-flex align-items-center justify-content-between">
                            <h6 class="fw-bold mb-0">Upcoming Leaves</h6>
                            <a href="{{url('leaves')}}" class="btn btn-sm btn-outline-white">Manage Leave</a>
                        </div>
                        <div class="card-body">
                            <div class="table-responsive">
                                <table class="table table-nowrap border">
                                    <thead>
                                        <tr>
                                            <th>Employee</th>
                                            <th>Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                        <img src="{{URL::asset('build/img/employees/employee-09.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Daniel Martinz</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>17 Apr 2025</td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                        <img src="{{URL::asset('build/img/employees/employee-04.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Emily Clark</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>20 Apr 2025</td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                        <img src="{{URL::asset('build/img/managers/manager-03.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Daniel Patrick</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>22 Apr 2025</td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                                        <img src="{{URL::asset('build/img/employees/employee-02.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Sophia White</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>28 Apr 2025</td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                        <img src="{{URL::asset('build/img/managers/manager-09.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Madison Andrew</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>30 Apr 2025</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div> <!-- end card body -->
                    </div> <!-- end card -->
                </div> <!-- end col -->

            </div>
            <!-- end row -->    

        </div>
        <!-- End Content -->

        <!-- Footer Start -->
        <div class="footer d-flex align-items-center justify-content-between flex-column flex-sm-row row-gap-2 border-top py-2 px-3">
            <p class="text-dark mb-0">2025 &copy; <a href="javascript:void(0);" class="link-primary">Dleo HR</a>, All Rights Reserved</p>
            <p class="text-dark mb-0">Design & Developed by <a href="https://dreamstechnologies.com/" target="_blank" class="link-primary">Dreams Technologies</a></p>
        </div>
        <!-- Footer End -->

    </div>

    <!-- ========================
        End Page Content
    ========================= -->

    <div class="modal fade" id="edit_modal">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="page-title">
                        <h6 class="fw-bold mb-0">Edit Role</h6>
                    </div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{url('index-2')}}">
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
                        <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2" data-bs-dismiss="modal">Cancel</a>
                        <a href="{{url('index-2')}}" class="btn btn-danger w-100">Yes, Delete</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Modal  -->

@endsection