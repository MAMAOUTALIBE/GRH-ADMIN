<?php $page = 'manage'; ?>
@extends('layout.mainlayout')
@section('content')
    <!-- ========================
           Start Page Content
          ========================= -->

    <div class="page-wrapper">

        <!-- Start Content -->
        <div class="content">

            <!-- Page Header -->
            <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                <div class="flex-grow-1">
                    <h5 class="fw-bold">Manage</h5>
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                            <li class="breadcrumb-item d-flex align-items-center"><a href="{{ url('index') }}"><i
                                        class="ti ti-home me-1"></i>Home</a></li>
                            <li class="breadcrumb-item active" aria-current="page">Manage</li>
                        </ol>
                    </nav>
                </div>
                <a href="javascript:void(0);" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#add_modal"><i
                        class="ti ti-circle-plus me-1"></i>New Role</a>
            </div>
            <!-- End Page Header -->

            <div class="d-flex align-items-center flex-wrap nav-tab-dark row-gap-2 mb-3" role="tablist">
                <a href="#nav_tab_1" class="btn btn-sm btn-light border active fs-14 me-2" data-bs-toggle="tab"
                    role="tab">Account Roles</a>
                <a href="#nav_tab_2" class="btn btn-sm btn-light border fs-14 me-2" data-bs-toggle="tab"
                    role="tab">Leadership Roles</a>
            </div>

            <div class="tab-content">
                <div class="tab-pane show active" id="nav_tab_1" role="tabpanel">
                    <div class="table-responsive">
                        <table class="table table-nowrap border">
                            <thead class="table-light">
                                <tr>
                                    <th>Role</th>
                                    <th>Description</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <h6 class="fs-14 mb-0"><{{ url('manage-super-admin') }}">Super Admin</a></h6>
                                    </td>
                                    <td>Manages system settings, user roles, and company-wide controls.</td>
                                    <td>
                                        <div>
                                            <select class="select">
                                                <option selected>Active</option>
                                                <option>Inactive</option>
                                            </select>
                                        </div>
                                    </td>
                                    <td>
                                        <div class="d-inline-flex align-items-center">
                                            <a href="{{ url('manage-super-admin') }}"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                                    class="ti ti-shield"></i></a>
                                            <a href="javascript:void(0);"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                                    class="ti ti-edit"></i></a>
                                            <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                                data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                    class="ti ti-trash"></i></a>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <h6 class="fs-14 mb-0"><a href="{{ url('manage-admin') }}">Admin</a></h6>
                                    </td>
                                    <td>Admin handles daily operations, user management, and data maintenance.</td>
                                    <td>
                                        <div>
                                            <select class="select">
                                                <option selected>Active</option>
                                                <option>Inactive</option>
                                            </select>
                                        </div>
                                    </td>
                                    <td>
                                        <div class="d-inline-flex align-items-center">
                                            <a href="{{ url('manage-admin') }}"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                                    class="ti ti-shield"></i></a>
                                            <a href="javascript:void(0);"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                                    class="ti ti-edit"></i></a>
                                            <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                                data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                    class="ti ti-trash"></i></a>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <h6 class="fs-14 mb-0"><a href="{{ url('manage-payroll') }}">Payroll Admin</a></h6>
                                    </td>
                                    <td>Manages employee salaries, deductions, and payroll processing.</td>
                                    <td>
                                        <div>
                                            <select class="select">
                                                <option selected>Active</option>
                                                <option>Inactive</option>
                                            </select>
                                        </div>
                                    </td>
                                    <td>
                                        <div class="d-inline-flex align-items-center">
                                            <a href="{{ url('manage-payroll') }}"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                                    class="ti ti-shield"></i></a>
                                            <a href="javascript:void(0);"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                                    class="ti ti-edit"></i></a>
                                            <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                                data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                    class="ti ti-trash"></i></a>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <h6 class="fs-14 mb-0"><a href="{{ url('manage-team-member') }}">Team Member</a></h6>
                                    </td>
                                    <td>Supports daily tasks and collaborates on assigned projects.</td>
                                    <td>
                                        <div>
                                            <select class="select">
                                                <option selected>Active</option>
                                                <option>Inactive</option>
                                            </select>
                                        </div>
                                    </td>
                                    <td>
                                        <div class="d-inline-flex align-items-center">
                                            <a href="{{ url('manage-team-member') }}"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                                    class="ti ti-shield"></i></a>
                                            <a href="javascript:void(0);"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                                    class="ti ti-edit"></i></a>
                                            <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                                data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                    class="ti ti-trash"></i></a>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div class="tab-pane" id="nav_tab_2" role="tabpanel">
                    <div class="table-responsive">
                        <table class="table table-nowrap border">
                            <thead class="table-light">
                                <tr>
                                    <th>Role</th>
                                    <th>Description</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <h6 class="fs-14 mb-0"><a href="{{ url('manage-line-manager') }}">Line Manager</a></h6>
                                    </td>
                                    <td>Oversees team performance and ensures task completion.</td>
                                    <td>
                                        <div>
                                            <select class="select">
                                                <option selected>Active</option>
                                                <option>Inactive</option>
                                            </select>
                                        </div>
                                    </td>
                                    <td>
                                        <div class="d-inline-flex align-items-center">
                                            <a href="{{ url('manage-line-manager') }}"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                                    class="ti ti-shield"></i></a>
                                            <a href="javascript:void(0);"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                                    class="ti ti-edit"></i></a>
                                            <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                                data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                    class="ti ti-trash"></i></a>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <h6 class="fs-14 mb-0"><a href="{{ url('manage-team-lead') }}">Team Lead</a></h6>
                                    </td>
                                    <td>Guides and supports their team to achieve goals efficiently</td>
                                    <td>
                                        <div>
                                            <select class="select">
                                                <option selected>Active</option>
                                                <option>Inactive</option>
                                            </select>
                                        </div>
                                    </td>
                                    <td>
                                        <div class="d-inline-flex align-items-center">
                                            <a href="{{ url('manage-team-lead') }}"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                                    class="ti ti-shield"></i></a>
                                            <a href="javascript:void(0);"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                                    class="ti ti-edit"></i></a>
                                            <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                                data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                    class="ti ti-trash"></i></a>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <h6 class="fs-14 mb-0"><a href="{{ url('manage-time-off-approver') }}">Time Off
                                                Approver</a></h6>
                                    </td>
                                    <td>Manage & assign time off approvers to streamline leave approval workflows</td>
                                    <td>
                                        <div>
                                            <select class="select">
                                                <option selected>Active</option>
                                                <option>Inactive</option>
                                            </select>
                                        </div>
                                    </td>
                                    <td>
                                        <div class="d-inline-flex align-items-center">
                                            <a href="{{ url('manage-time-off-approver') }}"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                                    class="ti ti-shield"></i></a>
                                            <a href="javascript:void(0);"
                                                class="btn btn-icon btn-sm btn-outline-white border-0"
                                                data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                                    class="ti ti-edit"></i></a>
                                            <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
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
        <!-- End Content -->

        @component('components.footer')
        @endcomponent

    </div>

    <!-- ========================
           End Page Content
          ========================= -->
@endsection
