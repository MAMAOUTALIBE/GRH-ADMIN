<?php $page = 'employee-details'; ?>
@extends('layout.mainlayout')
@section('content')
    <!-- ========================
       Start Page Content
      ========================= -->

    <div class="page-wrapper">

        <!-- Start Content -->
        <div class="content">

            <!-- start row -->
            <div class="row">

                <div class="col-lg-10 mx-auto">
                    <div>
                        <h6 class="mb-3 fs-14"><a href="{{ url('employees') }}"><i class="ti ti-arrow-left me-1"></i>Employees</a></h6>
                    </div>
                    <div class="d-flex align-items-center flex-wrap row-gap-2 mb-3 pb-1 nav-tab-dark" role="tablist">
                        <a href="#nav_tab_1" class="btn btn-sm btn-light border fs-14 active me-2" data-bs-toggle="tab"
                            role="tab">Employment</a>
                        <a href="#nav_tab_2" class="btn btn-sm btn-light border fs-14 me-2" data-bs-toggle="tab"
                            role="tab">Detail</a>
                        <a href="#nav_tab_3" class="btn btn-sm btn-light border fs-14 me-2" data-bs-toggle="tab"
                            role="tab">Document</a>
                        <a href="#nav_tab_4" class="btn btn-sm btn-light border fs-14 me-2" data-bs-toggle="tab"
                            role="tab">Payroll</a>
                        <a href="#nav_tab_5" class="btn btn-sm btn-light border fs-14 me-2" data-bs-toggle="tab"
                            role="tab">Timeoff</a>
                        <a href="#nav_tab_6" class="btn btn-sm btn-light border fs-14 me-2" data-bs-toggle="tab"
                            role="tab">Reviews</a>
                        <a href="#nav_tab_7" class="btn btn-sm btn-light border fs-14" data-bs-toggle="tab"
                            role="tab">Settings</a>
                    </div>
                    <div class="tab-content">
                        <div class="tab-pane show active" id="nav_tab_1" role="tabpanel">
                            <div>
                                <div class="card shadow card-sm mb-3">
                                    <div class="card-body">

                                        <!-- start row -->
                                        <div class="row align-items-center gy-3">

                                            <div class="col-md-5">
                                                <div>
                                                    <h6 class="fw-semibold fs-14 mb-0">Position</h6>
                                                </div>
                                            </div> <!-- end col -->

                                            <div class="col-md-6">
                                                <div class="d-flex align-items-center">
                                                    <span
                                                        class="bg-light border py-1 px-2 rounded fs-13 fw-medium text-primary d-inline-flex me-2">Team
                                                        Lead</span>
                                                    <span
                                                        class="bg-light border py-1 px-2 rounded fs-13 fw-medium text-dark d-inline-flex">Permanent</span>
                                                </div>
                                            </div> <!-- end col -->

                                            <div class="col-md-1">
                                                <div class="text-md-end">
                                                    <a href="#" class="btn p-1 border-0 btn-outline-white"
                                                        data-bs-toggle="modal" data-bs-target="#edit_position"><i
                                                            class="ti ti-edit"></i></a>
                                                </div>
                                            </div> <!-- end col -->

                                        </div>
                                        <!-- end row -->

                                    </div> <!-- end card header -->
                                </div> <!-- end card -->

                                <div class="card shadow card-sm mb-3">
                                    <div class="card-body">

                                        <!-- start row -->
                                        <div class="row align-items-center gy-3">

                                            <div class="col-md-5">
                                                <div>
                                                    <h6 class="fw-semibold fs-14 mb-0">Manager</h6>
                                                </div>
                                            </div> <!-- end col -->

                                            <div class="col-md-6">
                                                <div class="d-flex align-items-center">
                                                    <span class="avatar avatar-sm avatar-rounded flex-shrink-0 me-2"><img
                                                            src="{{ URL::asset('build/img/managers/manager-01.jpg') }}"
                                                            alt=""></span>
                                                    <p class="mb-0">Braun Kelton</p>
                                                </div>
                                            </div> <!-- end col -->

                                            <div class="col-md-1">
                                                <div class="text-md-end">
                                                    <a href="#" class="btn p-1 border-0 btn-outline-white"
                                                        data-bs-toggle="modal" data-bs-target="#edit_manager"><i
                                                            class="ti ti-edit"></i></a>
                                                </div>
                                            </div> <!-- end col -->

                                        </div>
                                        <!-- end row -->

                                    </div> <!-- end card header -->
                                </div> <!-- end card -->

                                <div class="card shadow card-sm mb-3">
                                    <div class="card-body">

                                        <!-- start row -->
                                        <div class="row align-items-center gy-3">

                                            <div class="col-md-5">
                                                <div>
                                                    <h6 class="fw-semibold fs-14 mb-0">Who Reports to James Carter</h6>
                                                </div>
                                            </div> <!-- end col -->

                                            <div class="col-md-6">
                                                <div class="avatar-list-stacked">
                                                    <span class="avatar avatar-sm avatar-rounded">
                                                        <img src="{{ URL::asset('build/img/employees/employee-01.jpg') }}"
                                                            alt="img">
                                                    </span>
                                                    <span class="avatar avatar-sm avatar-rounded">
                                                        <img src="{{ URL::asset('build/img/employees/employee-02.jpg') }}"
                                                            alt="img">
                                                    </span>
                                                    <span class="avatar avatar-sm avatar-rounded">
                                                        <img src="{{ URL::asset('build/img/employees/employee-03.jpg') }}"
                                                            alt="img">
                                                    </span>
                                                    <span class="avatar avatar-sm avatar-rounded">
                                                        <img src="{{ URL::asset('build/img/employees/employee-04.jpg') }}"
                                                            alt="img">
                                                    </span>
                                                    <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
                                                        href="javascript:void(0);">
                                                        +3
                                                    </a>
                                                </div>
                                            </div> <!-- end col -->

                                            <div class="col-md-1">
                                                <div class="text-md-end">
                                                    <a href="#" class="btn p-1 border-0 btn-outline-white"
                                                        data-bs-toggle="modal" data-bs-target="#add_people"><i
                                                            class="ti ti-plus"></i></a>
                                                </div>
                                            </div> <!-- end col -->

                                        </div>
                                        <!-- end row -->

                                    </div> <!-- end card header -->
                                </div> <!-- end card -->

                                <div class="card shadow card-sm mb-3">
                                    <div class="card-body">

                                        <!-- start row -->
                                        <div class="row align-items-center gy-3">

                                            <div class="col-md-5">
                                                <div>
                                                    <h6 class="fw-semibold fs-14 mb-0">Office</h6>
                                                </div>
                                            </div> <!-- end col -->

                                            <div class="col-md-6">
                                                <div class="d-flex align-items-center">
                                                    <span
                                                        class="avatar avatar-sm rounded-circle flex-shrink-0 bg-light border me-2">
                                                        <img src="{{ URL::asset('build/img/office/office-01.svg') }}"
                                                            class="w-auto h-auto" alt="img">
                                                    </span>
                                                    <p class="mb-0">Focus Technolgies</p>
                                                </div>
                                            </div> <!-- end col -->

                                            <div class="col-md-1">
                                                <div class="text-md-end">
                                                    <a href="#" class="btn p-1 border-0 btn-outline-white"
                                                        data-bs-toggle="modal" data-bs-target="#edit_office"><i
                                                            class="ti ti-edit"></i></a>
                                                </div>
                                            </div> <!-- end col -->

                                        </div>
                                        <!-- end row -->

                                    </div> <!-- end card header -->
                                </div> <!-- end card -->

                                <div class="card shadow card-sm mb-0">
                                    <div class="card-body">

                                        <!-- start row -->
                                        <div class="row align-items-center gy-3">

                                            <div class="col-md-5">
                                                <div>
                                                    <h6 class="fw-semibold fs-14 mb-0">Working Week</h6>
                                                </div>
                                            </div> <!-- end col -->

                                            <div class="col-md-6">
                                                <div class="d-flex align-items-center flex-wrap gap-2">
                                                    <span class="badge badge-soft-success">Mon</span>
                                                    <span class="badge badge-soft-success">Tue</span>
                                                    <span class="badge badge-soft-success">Wed</span>
                                                    <span class="badge badge-soft-success">Thu</span>
                                                    <span class="badge badge-soft-success">Fri</span>
                                                    <span class="badge badge-soft-danger">Sat</span>
                                                    <span class="badge badge-soft-danger">Sun</span>
                                                </div>
                                            </div> <!-- end col -->

                                            <div class="col-md-1">
                                                <div class="text-md-end">
                                                    <a href="#" class="btn p-1 border-0 btn-outline-white"
                                                        data-bs-toggle="modal" data-bs-target="#edit_week"><i
                                                            class="ti ti-edit"></i></a>
                                                </div>
                                            </div> <!-- end col -->

                                        </div>
                                        <!-- end row -->

                                    </div> <!-- end card header -->
                                </div> <!-- end card -->

                            </div>
                        </div>
                        <div class="tab-pane" id="nav_tab_2" role="tabpanel">
                            <div class="row">
                                <div class="col-xl-6 d-flex">
                                    <div class="card rounded-0 shadow flex-fill mb-xl-0">
                                        <div class="card-body">
                                            <div class="text-center mb-3">
                                                <span class="avatar avatar-xxxl avatar-rounded mb-3"><img
                                                        src="{{ URL::asset('build/img/employees/employee-01.jpg') }}"
                                                        alt=""></span>
                                                <h6 class="fs-16 mb-1">John Carter</h6>
                                                <p class="mb-0">john@example.com</p>
                                            </div>
                                            <div class="d-flex align-items-center gap-3 flex-wrap">
                                                <div class="flex-fill">
                                                    <div class="bg-light border rounded p-2">
                                                        <h6 class="fw-semibold fs-14 mb-1">Nationality</h6>
                                                        <p class="mb-0">American</p>
                                                    </div>
                                                </div>
                                                <div class="flex-fill">
                                                    <div class="bg-light border rounded p-2">
                                                        <h6 class="fw-semibold fs-14 mb-1">Date of Birth</h6>
                                                        <p class="mb-0">05 May 1990</p>
                                                    </div>
                                                </div>
                                                <div class="flex-fill">
                                                    <div class="bg-light border rounded p-2">
                                                        <h6 class="fw-semibold fs-14 mb-1">Blood Group</h6>
                                                        <p class="mb-0">O positive</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-xl-6 d-flex">
                                    <div class="card rounded-0 shadow flex-fill mb-0">
                                        <div class="card-header d-flex align-items-center justify-content-between">
                                            <h6 class="mb-0 fw-bold">Contact Details</h6>
                                            <a href="#" class="btn p-1 border-0 btn-outline-white"
                                                data-bs-toggle="modal" data-bs-target="#edit_contact"><i
                                                    class="ti ti-edit"></i></a>
                                        </div>
                                        <div class="card-body">
                                            <div>
                                                <div class="bg-light border rounded d-flex align-items-center p-2 mb-3">
                                                    <span
                                                        class="btn btn-icon btn-sm bg-white text-dark border flex-shrink-0 me-2"><i
                                                            class="ti ti-phone"></i></span>
                                                    <p class="mb-0 fs-13 text-dark">+1 56598 98956</p>
                                                </div>
                                                <div class="bg-light border rounded d-flex align-items-center p-2 mb-3">
                                                    <span
                                                        class="btn btn-icon btn-sm bg-white text-dark border flex-shrink-0 me-2"><i
                                                            class="ti ti-world"></i></span>
                                                    <p class="mb-0 fs-13 text-dark">www.focustechnology.com</p>
                                                </div>
                                                <div class="bg-light border rounded d-flex align-items-center p-2">
                                                    <span
                                                        class="btn btn-icon btn-sm bg-white text-dark border flex-shrink-0 me-2"><i
                                                            class="ti ti-brand-linkedin"></i></span>
                                                    <p class="mb-0 fs-13 text-dark">#johncarter</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="tab-pane" id="nav_tab_3" role="tabpanel">
                            <div class="card rounded-0 mb-0">
                                <div class="card-header d-flex align-items-center justify-content-between">
                                    <h6 class="fw-bold mb-0">Documents</h6>
                                    <a href="javascript:void(0);" class="btn btn-primary fs-12 py-1"
                                        data-bs-toggle="modal" data-bs-target="#add_document"><i
                                            class="ti ti-circle-plus me-1"></i>New Document</a>
                                </div>
                                <div class="card-body">
                                    <div class="table-responsive">
                                        <table class="table table-nowrap border">
                                            <thead class="table-light">
                                                <tr>
                                                    <th>Name</th>
                                                    <th>Type</th>
                                                    <th>Date</th>
                                                    <th>Size</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>
                                                        <h6 class="mb-0 fs-14">Appraisal Letter</h6>
                                                    </td>
                                                    <td><a href="javascript:void(0);" class="link-reset"><i
                                                                class="ti ti-file-type-pdf fs-20"></i></a></td>
                                                    <td>10 Jan 2025</td>
                                                    <td>20 MB</td>
                                                    <td>
                                                        <div class="d-inline-flex align-items-center">
                                                            <a href="javascript:void(0);"
                                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                                data-bs-toggle="modal" data-bs-target="#edit_document"><i
                                                                    class="ti ti-edit"></i></a>
                                                            <a href="javascript:void(0);"
                                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                                data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                                    class="ti ti-trash"></i></a>
                                                        </div>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <h6 class="mb-0 fs-14">Passport</h6>
                                                    </td>
                                                    <td><a href="javascript:void(0);" class="link-reset"><i
                                                                class="ti ti-file-type-pdf fs-20"></i></a></td>
                                                    <td>16 Dec 2024</td>
                                                    <td>15 MB</td>
                                                    <td>
                                                        <div class="d-inline-flex align-items-center">
                                                            <a href="javascript:void(0);"
                                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                                data-bs-toggle="modal" data-bs-target="#edit_document"><i
                                                                    class="ti ti-edit"></i></a>
                                                            <a href="javascript:void(0);"
                                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                                data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                                    class="ti ti-trash"></i></a>
                                                        </div>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <h6 class="mb-0 fs-14">Certification</h6>
                                                    </td>
                                                    <td><a href="javascript:void(0);" class="link-reset"><i
                                                                class="ti ti-file-type-pdf fs-20"></i></a></td>
                                                    <td>24 Nov 2024</td>
                                                    <td>18 MB</td>
                                                    <td>
                                                        <div class="d-inline-flex align-items-center">
                                                            <a href="javascript:void(0);"
                                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                                data-bs-toggle="modal" data-bs-target="#edit_document"><i
                                                                    class="ti ti-edit"></i></a>
                                                            <a href="javascript:void(0);"
                                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                                data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                                    class="ti ti-trash"></i></a>
                                                        </div>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <h6 class="mb-0 fs-14">Appointment Letter</h6>
                                                    </td>
                                                    <td><a href="javascript:void(0);" class="link-reset"><i
                                                                class="ti ti-file-type-pdf fs-20"></i></a></td>
                                                    <td>12 Sep 2024</td>
                                                    <td>25 MB</td>
                                                    <td>
                                                        <div class="d-inline-flex align-items-center">
                                                            <a href="javascript:void(0);"
                                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                                data-bs-toggle="modal" data-bs-target="#edit_document"><i
                                                                    class="ti ti-edit"></i></a>
                                                            <a href="javascript:void(0);"
                                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                                data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                                    class="ti ti-trash"></i></a>
                                                        </div>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="tab-pane" id="nav_tab_4" role="tabpanel">
                            <div>
                                <div class="card bg-light shadow">
                                    <div class="card-body">
                                        <p class="mb-2">Current Salary <span class="text-dark">: $4500</span></p>
                                        <p class="mb-2">Bank Name <span class="text-dark">: JPMorgan Chase Bank</span>
                                        </p>
                                        <p class="mb-2">Bank Account Number <span class="text-dark">:
                                                112300987652</span></p>
                                        <p class="mb-0">Bank Sort Code <span class="text-dark">: LE00652</span></p>
                                    </div>
                                </div>
                                <div class="card rounded-0 mb-0">
                                    <div class="card-header d-flex align-items-center justify-content-between">
                                        <h6 class="fw-bold mb-0">Transactions</h6>
                                    </div>
                                    <div class="card-body">
                                        <div class="table-responsive">
                                            <table class="table table-nowrap border">
                                                <thead class="table-light">
                                                    <tr>
                                                        <th>Date</th>
                                                        <th>Amount</th>
                                                        <th>Salary for</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <td>15 May 2025</td>
                                                        <td>$4500</td>
                                                        <td>Apr 2025</td>
                                                    </tr>
                                                    <tr>
                                                        <td>10 Apr 2025</td>
                                                        <td>$4500</td>
                                                        <td>Mar 2025</td>
                                                    </tr>
                                                    <tr>
                                                        <td>13 Mar 2025</td>
                                                        <td>$4500</td>
                                                        <td>Feb 2025</td>
                                                    </tr>
                                                    <tr>
                                                        <td>12 Feb 2025</td>
                                                        <td>$4500</td>
                                                        <td>Jan 2025</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="tab-pane" id="nav_tab_5" role="tabpanel">
                            <div class="card rounded-0">
                                <div class="card-header d-flex align-items-center justify-content-between">
                                    <h6 class="fw-bold mb-0">Holidays</h6>
                                </div>
                                <div class="card-body">
                                    <div class="table-responsive">
                                        <table class="table table-nowrap border">
                                            <thead class="table-light">
                                                <tr>
                                                    <th>Date</th>
                                                    <th>Description</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>01 Jan 2025</td>
                                                    <td class="text-dark">New Year</td>
                                                </tr>
                                                <tr>
                                                    <td>19 Feb 2025</td>
                                                    <td class="text-dark">President’s Day</td>
                                                </tr>
                                                <tr>
                                                    <td>29 Mar 2025</td>
                                                    <td class="text-dark">Good Friday</td>
                                                </tr>
                                                <tr>
                                                    <td>01 Apr 2025</td>
                                                    <td class="text-dark">Easter Monday</td>
                                                </tr>
                                                <tr>
                                                    <td>01 May 2025</td>
                                                    <td class="text-dark">Labour Day</td>
                                                </tr>
                                                <tr>
                                                    <td>15 Aug 2025</td>
                                                    <td class="text-dark">Independance Day</td>
                                                </tr>

                                                <tr>
                                                    <td>11 Nov 2025</td>
                                                    <td class="text-dark">Veterans Day</td>
                                                </tr>
                                                <tr>
                                                    <td>25 Dec 2025</td>
                                                    <td class="text-dark">Christmas Day</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-xl-3 col-sm-6">
                                    <div class="card card-sm shadow">
                                        <div class="card-body d-flex align-items-center">
                                            <span class="avatar avatar-md bg-secondary me-2"><i
                                                    class="ti ti-calendar-star fs-20"></i></span>
                                            <div>
                                                <p class="mb-0">Total Leaves</p>
                                                <h6 class="fw-semibold fs-16 mb-0">12</h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-xl-3 col-sm-6">
                                    <div class="card card-sm shadow">
                                        <div class="card-body d-flex align-items-center">
                                            <span class="avatar avatar-md bg-success me-2"><i
                                                    class="ti ti-calendar-x fs-20"></i></span>
                                            <div>
                                                <p class="mb-0">Leaves Taken</p>
                                                <h6 class="fw-semibold fs-16 mb-0">06</h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-xl-3 col-sm-6">
                                    <div class="card card-sm shadow">
                                        <div class="card-body d-flex align-items-center">
                                            <span class="avatar avatar-md bg-orange me-2"><i
                                                    class="ti ti-calendar-x fs-20"></i></span>
                                            <div>
                                                <p class="mb-0">Leaves Remaining</p>
                                                <h6 class="fw-semibold fs-16 mb-0">06</h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-xl-3 col-sm-6">
                                    <div class="card card-sm shadow">
                                        <div class="card-body d-flex align-items-center">
                                            <span class="avatar avatar-md bg-purple me-2"><i
                                                    class="ti ti-smart-home fs-20"></i></span>
                                            <div>
                                                <p class="mb-0">Work From Home</p>
                                                <h6 class="fw-semibold fs-16 mb-0">03</h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="card rounded-0">
                                <div class="card-header d-flex align-items-center justify-content-between">
                                    <h6 class="fw-bold mb-0">Leave Off Details</h6>
                                    <a href="javascript:void(0);" class="btn btn-primary fs-12 py-1"
                                        data-bs-toggle="modal" data-bs-target="#add_leave"><i
                                            class="ti ti-circle-plus me-1"></i>New Leave</a>
                                </div>
                                <div class="card-body">
                                    <div class="table-responsive">
                                        <table class="table table-nowrap border">
                                            <thead class="table-light">
                                                <tr>
                                                    <th>Leave Type</th>
                                                    <th>From</th>
                                                    <th>To</th>
                                                    <th>Days</th>
                                                    <th>Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td class="text-dark">Annual Leave</td>
                                                    <td>14 Apr 2025</td>
                                                    <td>14 Apr 2025</td>
                                                    <td>01</td>
                                                    <td><span class="badge badge-soft-success">Approved</span></td>
                                                </tr>
                                                <tr>
                                                    <td class="text-dark">Casual Leave</td>
                                                    <td>06 Apr 2025</td>
                                                    <td>07 Apr 2025</td>
                                                    <td>02</td>
                                                    <td><span class="badge badge-soft-success">Approved</span></td>
                                                </tr>
                                                <tr>
                                                    <td class="text-dark">Sick Leave</td>
                                                    <td>16 Mar 2025</td>
                                                    <td>18 Mar 2025</td>
                                                    <td>03</td>
                                                    <td><span class="badge badge-soft-success">Approved</span></td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                            <div class="card shadow card-sm bg-light mb-0">
                                <div class="card-body">

                                    <!-- start row -->
                                    <div class="row align-items-center gy-3">

                                        <div class="col-md-5">
                                            <div>
                                                <h6 class="fw-semibold fs-14 mb-0">Time Off Approver</h6>
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-6">
                                            <div class="d-flex align-items-center">
                                                <span class="avatar avatar-sm avatar-rounded flex-shrink-0 me-2"><img
                                                        src="{{ URL::asset('build/img/managers/manager-01.jpg') }}"
                                                        alt=""></span>
                                                <p class="mb-0">Braun Kelton</p>
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-1">
                                            <div class="text-md-end">
                                                <a href="#" class="btn p-1 border-0 btn-outline-white"><i
                                                        class="ti ti-edit"></i></a>
                                            </div>
                                        </div> <!-- end col -->

                                    </div>
                                    <!-- end row -->

                                </div> <!-- end card header -->
                            </div> <!-- end card -->
                        </div>
                        <div class="tab-pane" id="nav_tab_6" role="tabpanel">
                            <div class="table-responsive">
                                <table class="table table-nowrap border">
                                    <thead class="table-light">
                                        <tr>
                                            <th>Review Type</th>
                                            <th>Begin On</th>
                                            <th>Due By</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Appraisal Review</td>
                                            <td>14 Apr 2025</td>
                                            <td>17 Apr 2025</td>
                                            <td>
                                                <div>
                                                    <select class="select">
                                                        <option>Inprogress</option>
                                                        <option>Completed</option>
                                                    </select>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Employee Review</td>
                                            <td>06 Apr 2025</td>
                                            <td>09 Apr 2025</td>
                                            <td>
                                                <div>
                                                    <select class="select">
                                                        <option>Inprogress</option>
                                                        <option selected>Completed</option>
                                                    </select>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Monthly Review</td>
                                            <td>27 Mar 2025</td>
                                            <td>30 Mar 2025</td>
                                            <td>
                                                <div>
                                                    <select class="select">
                                                        <option>Inprogress</option>
                                                        <option selected>Completed</option>
                                                    </select>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Employee Review</td>
                                            <td>20 Mar 2025</td>
                                            <td>23 Mar 2025</td>
                                            <td>
                                                <div>
                                                    <select class="select">
                                                        <option>Inprogress</option>
                                                        <option selected>Completed</option>
                                                    </select>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Monthly Review</td>
                                            <td>16 Mar 2025</td>
                                            <td>19 Mar 2025</td>
                                            <td>
                                                <div>
                                                    <select class="select">
                                                        <option>Inprogress</option>
                                                        <option selected>Completed</option>
                                                    </select>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div class="tab-pane" id="nav_tab_7" role="tabpanel">
                            <div class="card rounded-0">
                                <div
                                    class="card-header d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                                    <h6 class="fw-bold mb-0">Team Member Notification Settings</h6>
                                    <h6 class="fw-bold mb-0">Allow?</h6>
                                </div>
                                <div class="card-body">
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div>
                                            <h6 class="fs-14 fw-semibold mb-1">Birthdays</h6>
                                            <p class="mb-0 fs-13">Reasons to party with reminders a week and a day before a
                                                team member’s birthday.</p>
                                        </div>
                                        <div class="form-check form-switch custom-form-switch">
                                            <input class="form-check-input" type="checkbox" role="switch" checked>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div>
                                            <h6 class="fs-14 fw-semibold mb-1">Work Anniversaries</h6>
                                            <p class="mb-0 fs-13">Never miss work anniversaries with reminders the week and
                                                the day before</p>
                                        </div>
                                        <div class="form-check form-switch custom-form-switch">
                                            <input class="form-check-input" type="checkbox" role="switch" checked>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div>
                                            <h6 class="fs-14 fw-semibold mb-1">Key Dates</h6>
                                            <p class="mb-0 fs-13">Informs and notify the day before key dates for each team
                                                member.</p>
                                        </div>
                                        <div class="form-check form-switch custom-form-switch">
                                            <input class="form-check-input" type="checkbox" role="switch" checked>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div>
                                            <h6 class="fs-14 fw-semibold mb-1">Off Boardings</h6>
                                            <p class="mb-0 fs-13">Informs you when a team member has a leaving date set and
                                                reminds you the day before.</p>
                                        </div>
                                        <div class="form-check form-switch custom-form-switch">
                                            <input class="form-check-input" type="checkbox" role="switch" checked>
                                        </div>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                                        <div>
                                            <h6 class="fs-14 fw-semibold mb-1">Work From Home Notifications</h6>
                                            <p class="mb-0 fs-13">Never miss a notification that someone will be working
                                                from home.</p>
                                        </div>
                                        <div class="form-check form-switch custom-form-switch">
                                            <input class="form-check-input" type="checkbox" role="switch" checked>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-xl-7">
                                    <div class="card rounded-0 mb-xl-0">
                                        <div
                                            class="card-header d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                                            <h6 class="fw-bold mb-0">Company Notification Settings</h6>
                                            <h6 class="fw-bold mb-0">Allow?</h6>
                                        </div>
                                        <div class="card-body">
                                            <div
                                                class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                                <div>
                                                    <h6 class="fs-14 fw-semibold mb-1">Weekly Summarize</h6>
                                                    <p class="mb-0 fs-13">Keeping you in the loop with a weekly email
                                                        summarizing</p>
                                                </div>
                                                <div class="form-check form-switch custom-form-switch">
                                                    <input class="form-check-input" type="checkbox" role="switch"
                                                        checked>
                                                </div>
                                            </div>
                                            <div
                                                class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                                <div>
                                                    <h6 class="fs-14 fw-semibold mb-1">Weekly Payroll Summarize</h6>
                                                    <p class="mb-0 fs-13">A weekly email containing all changes related to
                                                        your payroll..</p>
                                                </div>
                                                <div class="form-check form-switch custom-form-switch">
                                                    <input class="form-check-input" type="checkbox" role="switch"
                                                        checked>
                                                </div>
                                            </div>
                                            <div
                                                class="d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                                                <div>
                                                    <h6 class="fs-14 fw-semibold mb-1">Visa Dates</h6>
                                                    <p class="mb-0 fs-13">Informs and notify the day before Visa dates for
                                                        each team member.</p>
                                                </div>
                                                <div class="form-check form-switch custom-form-switch">
                                                    <input class="form-check-input" type="checkbox" role="switch"
                                                        checked>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-xl-5">
                                    <div class="card rounded-0 mb-0">
                                        <div
                                            class="card-header d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                                            <h6 class="fw-bold mb-0">Change Password</h6>
                                        </div>
                                        <form action="{{ url('company-details') }}">
                                            <div class="card-body">
                                                <div class="mb-3">
                                                    <label class="form-label">Current Password <span
                                                            class="text-danger">*</span></label>
                                                    <div class="input-group input-group-flat">
                                                        <span class="input-group-text">
                                                            <i class="ti ti-lock-open"></i>
                                                        </span>
                                                        <input type="password" class="pass-input form-control ps-1"
                                                            placeholder="************">
                                                        <span
                                                            class="toggle-password input-group-text ti ti-eye-off"></span>
                                                    </div>
                                                </div>
                                                <div class="mb-3">
                                                    <label class="form-label">New Password <span
                                                            class="text-danger">*</span></label>
                                                    <div class="input-group input-group-flat">
                                                        <span class="input-group-text">
                                                            <i class="ti ti-lock-open"></i>
                                                        </span>
                                                        <input type="password" class="pass-input2 form-control ps-1"
                                                            placeholder="************">
                                                        <span
                                                            class="toggle-password2 input-group-text ti ti-eye-off"></span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <label class="form-label">Confirm Password <span
                                                            class="text-danger">*</span></label>
                                                    <div class="input-group input-group-flat">
                                                        <span class="input-group-text">
                                                            <i class="ti ti-lock-open"></i>
                                                        </span>
                                                        <input type="password" class="pass-input3 form-control ps-1"
                                                            placeholder="************">
                                                        <span
                                                            class="toggle-password3 input-group-text ti ti-eye-off"></span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="card-footer">
                                                <div class="d-flex align-items-center justify-content-end">
                                                    <button type="button" class="btn btn-light me-2">Cancel</button>
                                                    <button type="button" class="btn btn-primary">Change
                                                        Password</button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div> <!-- end col -->

            </div>
            <!-- end row -->

        </div>
        <!-- End Content -->

        @component('components.footer')
        @endcomponent


    </div>

    <!-- ========================
       End Page Content
      ========================= -->
@endsection
