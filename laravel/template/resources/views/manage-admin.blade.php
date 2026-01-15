<?php $page = 'manage-admin'; ?>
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
                    <h6 class="mb-3 fs-14"><a href="{{ url('manage') }}"><i class="ti ti-arrow-left me-1"></i>Manage</a></h6>
                    <div class="card rounded-0">
                        <div class="card-header">

                            <!-- start row -->
                            <div class="row align-items-center gy-3">

                                <div class="col-sm-4">
                                    <div>
                                        <h6 class="mb-0 fw-bold">Role</h6>
                                    </div>
                                </div> <!-- end col -->

                                <div class="col-sm-4">
                                    <div>
                                        <h6 class="mb-0 fw-bold">Total Members</h6>
                                    </div>
                                </div> <!-- end col -->

                                <div class="col-sm-4">
                                    <div>
                                        <h6 class="mb-0 fw-bold">Members</h6>
                                    </div>
                                </div> <!-- end col -->

                            </div>
                            <!-- end row -->

                        </div> <!-- end card header -->
                        <div class="card-body">
                            <!-- start row -->
                            <div class="row align-items-center gy-3">

                                <div class="col-sm-4">
                                    <div>
                                        <h6 class="mb-0 fs-14">Admin</h6>
                                    </div>
                                </div> <!-- end col -->

                                <div class="col-sm-4">
                                    <div>
                                        <p class="mb-0">06</p>
                                    </div>
                                </div> <!-- end col -->

                                <div class="col-sm-4">
                                    <div class="avatar-list-stacked">
                                        <span class="avatar avatar-sm avatar-rounded">
                                            <img src="{{ URL::asset('build/img/employees/employee-08.jpg') }}"
                                                alt="img">
                                        </span>
                                        <span class="avatar avatar-sm avatar-rounded">
                                            <img src="{{ URL::asset('build/img/employees/employee-06.jpg') }}"
                                                alt="img">
                                        </span>
                                        <span class="avatar avatar-sm avatar-rounded">
                                            <img src="{{ URL::asset('build/img/employees/employee-03.jpg') }}"
                                                alt="img">
                                        </span>
                                        <span class="avatar avatar-sm avatar-rounded">
                                            <img src="{{ URL::asset('build/img/employees/employee-02.jpg') }}"
                                                alt="img">
                                        </span>
                                        <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
                                            href="javascript:void(0);">
                                            +2
                                        </a>
                                    </div>
                                </div> <!-- end col -->

                            </div>
                            <!-- end row -->
                        </div>
                    </div>
                    <div class="d-flex align-items-center flex-wrap row-gap-2 mb-3 pb-1 nav-tab-dark" role="tablist">
                        <a href="#nav_tab_1" class="btn btn-sm btn-light border fs-14 active me-2" data-bs-toggle="tab"
                            role="tab">Manage Details</a>
                        <a href="#nav_tab_2" class="btn btn-sm btn-light border fs-14 me-2" data-bs-toggle="tab"
                            role="tab">Manage Time Off</a>
                        <a href="#nav_tab_3" class="btn btn-sm btn-light border fs-14 me-2" data-bs-toggle="tab"
                            role="tab">Manage Saleries</a>
                        <a href="#nav_tab_4" class="btn btn-sm btn-light border fs-14 me-2" data-bs-toggle="tab"
                            role="tab">Manage All</a>
                        <a href="#nav_tab_5" class="btn btn-sm btn-light border fs-14" data-bs-toggle="tab"
                            role="tab">Manage Account Settings</a>
                    </div>
                    <div class="tab-content">

                        <div class="tab-pane show active" id="nav_tab_1" role="tabpanel">

                            <div class="card mb-0">
                                <div class="card-header">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="flex-grow-1">
                                            <h6 class="mb-0 fw-bold">Description</h6>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <h6 class="mb-0 fw-bold me-4">View</h6>
                                            <h6 class="mb-0 fw-bold">Manage</h6>
                                        </div>
                                    </div>
                                </div> <!-- end card header -->
                                <div class="card-body">
                                    <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Basic Information</h6>
                                            <p class="mb-0 fs-13">Preferred Name, and birthday</p>
                                        </div>
                                        <div class="d-flex align-items-center me-4">
                                            <div class="form-check form-switch custom-form-switch me-3">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Personal Information</h6>
                                            <p class="mb-0 fs-13">Nationality, full date of birth, and home address</p>
                                        </div>
                                        <div class="d-flex align-items-center me-4">
                                            <div class="form-check form-switch custom-form-switch me-3">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Contact Information</h6>
                                            <p class="mb-0 fs-13">Email And Phone Number</p>
                                        </div>
                                        <div class="d-flex align-items-center me-4">
                                            <div class="form-check form-switch custom-form-switch me-3">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Login Information</h6>
                                            <p class="mb-0 fs-13">Login email</p>
                                        </div>
                                        <div class="d-flex align-items-center me-4">
                                            <div class="form-check form-switch custom-form-switch me-3">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Social Media</h6>
                                            <p class="mb-0 fs-13">Web Site</p>
                                        </div>
                                        <div class="d-flex align-items-center me-4">
                                            <div class="form-check form-switch custom-form-switch me-3">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Company Information</h6>
                                            <p class="mb-0 fs-13">Roll and Employment type</p>
                                        </div>
                                        <div class="d-flex align-items-center me-4">
                                            <div class="form-check form-switch custom-form-switch me-3">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Working Week</h6>
                                            <p class="mb-0 fs-13">View or Manage the days worked</p>
                                        </div>
                                        <div class="d-flex align-items-center me-4">
                                            <div class="form-check form-switch custom-form-switch me-3">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Key Dates</h6>
                                            <p class="mb-0 fs-13">Keep track of important occasions for people in your
                                                team. Such as start date, probation date, or visa expiration</p>
                                        </div>
                                        <div class="d-flex align-items-center me-4">
                                            <div class="form-check form-switch custom-form-switch me-3">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Manage Key Date Types</h6>
                                            <p class="mb-0 fs-13">Create and manage all date types that can be applied to
                                                anyone in the company.</p>
                                        </div>
                                        <div class="d-flex align-items-center me-4">
                                            <div class="form-check form-switch custom-form-switch me-3">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                        </div>

                        <div class="tab-pane" id="nav_tab_2" role="tabpanel">

                            <div class="card mb-0">
                                <div class="card-header">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="flex-grow-1">
                                            <h6 class="mb-0 fw-bold">Description</h6>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <h6 class="mb-0 fw-bold">Allow?</h6>
                                        </div>
                                    </div>
                                </div> <!-- end card header -->
                                <div class="card-body">
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Approve or Deny Time Off</h6>
                                            <p class="mb-0 fs-13">Manage time off requests for anyone in their team.</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Book Time Off Behalf</h6>
                                            <p class="mb-0 fs-13">Book time off for anyone in their team</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Manage Allowances</h6>
                                            <p class="mb-0 fs-13">Adjust the holiday allowance for people in their team</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Manage Time Off settings for The Company
                                            </h6>
                                            <p class="mb-0 fs-13">Manage custom leave types, roll over, company holidays
                                                and restricted days, the company working week, and your company holiday
                                                allowance.</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Manage Working From Home</h6>
                                            <p class="mb-0 fs-13">Create, edit, or delete working from home requests for
                                                people in their team</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                        </div>
                        <div class="tab-pane" id="nav_tab_3" role="tabpanel">

                            <div class="card mb-0">
                                <div class="card-header">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="flex-grow-1">
                                            <h6 class="mb-0 fw-bold">Description</h6>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <h6 class="mb-0 fw-bold me-4">View</h6>
                                            <h6 class="mb-0 fw-bold">Manage</h6>
                                        </div>
                                    </div>
                                </div> <!-- end card header -->
                                <div class="card-body">
                                    <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Salary</h6>
                                            <p class="mb-0 fs-13">View or manage salaries</p>
                                        </div>
                                        <div class="d-flex align-items-center me-4">
                                            <div class="form-check form-switch custom-form-switch me-3">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                        </div>
                        <div class="tab-pane" id="nav_tab_4" role="tabpanel">

                            <div class="card mb-0">
                                <div class="card-header">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="flex-grow-1">
                                            <h6 class="mb-0 fw-bold">Description</h6>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <h6 class="mb-0 fw-bold">Allow?</h6>
                                        </div>
                                    </div>
                                </div> <!-- end card header -->
                                <div class="card-body">
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Invite People To Their Team</h6>
                                            <p class="mb-0 fs-13">View or manage future starters at your company that will
                                                join their team</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Off Board Everyone Else</h6>
                                            <p class="mb-0 fs-13">Archive everyone else and revoke their access</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Manage Roles</h6>
                                            <p class="mb-0 fs-13">Edit and assign Roles to anyone in the company</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Create Teams</h6>
                                            <p class="mb-0 fs-13">Create new teams</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Edit Team Names</h6>
                                            <p class="mb-0 fs-13">Can edit team name</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Edit Team Members</h6>
                                            <p class="mb-0 fs-13">Can move people in or out of their team</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Manage Offices</h6>
                                            <p class="mb-0 fs-13">Create and edit all offices</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                        </div>
                        <div class="tab-pane" id="nav_tab_5" role="tabpanel">

                            <div class="card mb-0">
                                <div class="card-header">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="flex-grow-1">
                                            <h6 class="mb-0 fw-bold">Description</h6>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <h6 class="mb-0 fw-bold">Allow?</h6>
                                        </div>
                                    </div>
                                </div> <!-- end card header -->
                                <div class="card-body">
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Customize The Company Branding</h6>
                                            <p class="mb-0 fs-13">Set your company name, logo, mission, and cover photo</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">On-boarding Slides</h6>
                                            <p class="mb-0 fs-13">Create, edit, and delete the slides shown to new starters
                                                when they first join </p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Manage All Company Tools</h6>
                                            <p class="mb-0 fs-13">Add, update and remove tools from the company tools
                                                section</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Slack Integration</h6>
                                            <p class="mb-0 fs-13">Manage the Slack integration, including automating slack
                                                accounts for new starters, and customizing notifications</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Time Off Calendar Integration</h6>
                                            <p class="mb-0 fs-13">Ability to disable the calendar integration for everyone
                                            </p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                                        <div class="flex-grow-1">
                                            <h6 class="fs-14 fw-semibold mb-1">Manage Account Subscription</h6>
                                            <p class="mb-0 fs-13">Can update card details and see all invoices</p>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-check form-switch custom-form-switch">
                                                <input class="form-check-input" type="checkbox" role="switch"
                                                    checked="">
                                            </div>
                                        </div>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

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
