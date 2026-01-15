<?php $page = 'employee-team'; ?>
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
                    <h5 class="fw-bold">Employees</h5>
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                            <li class="breadcrumb-item d-flex align-items-center"><a href="{{ url('index') }}"><i
                                        class="ti ti-home me-1"></i>Home</a></li>
                            <li class="breadcrumb-item active" aria-current="page">Employees</li>
                        </ol>
                    </nav>
                </div>
                <div>
                    <a href="javascript:void(0);" class="btn btn-primary" data-bs-toggle="modal"
                        data-bs-target="#add_modal"><i class="ti ti-circle-plus me-1"></i>New Team</a>
                </div>
            </div>
            <!-- End Page Header -->

            <div class="d-flex align-items-center mb-3">
                <a href="{{ url('employees') }}" class="btn btn-sm btn-light border fs-14 me-2">All Employees</a>
                <a href="{{ url('employee-team') }}" class="btn btn-sm btn-dark fs-14 me-2">Team</a>
                <a href="{{ url('employee-office') }}" class="btn btn-sm btn-light fs-14 border">Offices</a>
            </div>

            <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                <div class="datatable-search">
                    <a href="javascript:void(0);" class="input-text"><i class="ti ti-search"></i></a>
                </div>
                <div class="d-flex align-items-center">
                    <div class="d-flex align-items-center border rounded table-grid me-2">
                        <a href="{{ url('employee-team') }}" class="btn p-1 btn-primary"><i class="ti ti-list"></i></a>
                        <a href="{{ url('employees-grid') }}" class="btn p-1"><i class="ti ti-layout-grid"></i></a>
                    </div>
                    <div class="dropdown me-2">
                        <a href="javascript:void(0);"
                            class="btn fs-14 py-1 btn-outline-white d-inline-flex align-items-center"
                            data-bs-toggle="dropdown" data-bs-auto-close="outside">
                            <i class="ti ti-filter me-1"></i>Filter
                        </a>
                        <div class="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0 border-0" id="filter-dropdown">
                            <div class="card mb-0">
                                <div class="card-header">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <h6 class="fw-bold mb-0">Filter</h6>
                                        <div class="d-flex align-items-center">
                                            <a href="javascript:void(0);"
                                                class="link-danger text-decoration-underline">Clear All</a>
                                        </div>
                                    </div>
                                </div>
                                <form action="#">
                                    <div class="card-body">
                                        <div class="mb-3">
                                            <div class="d-flex align-items-center justify-content-between">
                                                <label class="form-label">Team</label>
                                                <a href="javascript:void(0);" class="link-primary mb-1">Reset</a>
                                            </div>
                                            <div class="dropdown">
                                                <a href="javascript:void(0);"
                                                    class="dropdown-toggle justify-content-between btn bg-light justify-content-start border w-100"
                                                    data-bs-toggle="dropdown" data-bs-auto-close="outside"
                                                    aria-expanded="true">
                                                    Select
                                                </a>
                                                <ul class="dropdown-menu dropdown-menu w-100">
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Android Team
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Business Team
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Design Team
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Team
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            IOS Team
                                                        </label>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div>
                                            <div class="d-flex align-items-center justify-content-between">
                                                <label class="form-label">Status</label>
                                                <a href="javascript:void(0);" class="link-primary mb-1">Reset</a>
                                            </div>
                                            <div class="dropdown">
                                                <a href="javascript:void(0);"
                                                    class="dropdown-toggle justify-content-between btn bg-light justify-content-start border w-100"
                                                    data-bs-toggle="dropdown" data-bs-auto-close="outside"
                                                    aria-expanded="true">
                                                    Select
                                                </a>
                                                <ul class="dropdown-menu dropdown-menu w-100">
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Active
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Inactive
                                                        </label>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="card-footer d-flex align-items-center justify-content-end">
                                        <button type="button" class="btn btn-outline-white me-2"
                                            id="close-filter">Close</button>
                                        <button type="submit" class="btn btn-primary">Filter</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div class="dropdown">
                        <a href="javascript:void(0);"
                            class="dropdown-toggle btn fs-14 py-1 btn-outline-white d-inline-flex align-items-center"
                            data-bs-toggle="dropdown">
                            <i class="ti ti-sort-descending-2 text-dark me-1"></i>Sort By : Newest
                        </a>
                        <ul class="dropdown-menu dropdown-menu-end p-1">
                            <li>
                                <a href="javascript:void(0);" class="dropdown-item rounded-1">Newest</a>
                            </li>
                            <li>
                                <a href="javascript:void(0);" class="dropdown-item rounded-1">Oldest</a>
                            </li>
                            <li>
                                <a href="javascript:void(0);" class="dropdown-item rounded-1">Desending</a>
                            </li>
                            <li>
                                <a href="javascript:void(0);" class="dropdown-item rounded-1">Last Month</a>
                            </li>
                            <li>
                                <a href="javascript:void(0);" class="dropdown-item rounded-1">Last 7 Days</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="table-responsive">
                <table class="table table-nowrap datatable">
                    <thead class="thead-ight">
                        <tr>
                            <th>Team</th>
                            <th>Total Members</th>
                            <th>Members</th>
                            <th>Status</th>
                            <th class="no-sort">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <h6 class="fs-14 mb-0">Design Team</h6>
                            </td>
                            <td>12</td>
                            <td>
                                <div class="avatar-list-stacked">
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-01.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-02.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-03.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-04.jpg') }}" alt="img">
                                    </span>
                                    <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
                                        href="javascript:void(0);">
                                        +3
                                    </a>
                                </div>
                            </td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                        <option>Invited</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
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
                                <h6 class="fs-14 mb-0">Android Team</h6>
                            </td>
                            <td>10</td>
                            <td>
                                <div class="avatar-list-stacked">
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-05.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-06.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-07.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-08.jpg') }}" alt="img">
                                    </span>
                                    <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
                                        href="javascript:void(0);">
                                        +2
                                    </a>
                                </div>
                            </td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                        <option>Invited</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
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
                                <h6 class="fs-14 mb-0">Testing Team</h6>
                            </td>
                            <td>08</td>
                            <td>
                                <div class="avatar-list-stacked">
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-09.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-10.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-08.jpg') }}"
                                            alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-07.jpg') }}"
                                            alt="img">
                                    </span>
                                    <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
                                        href="javascript:void(0);">
                                        +2
                                    </a>
                                </div>
                            </td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                        <option>Invited</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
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
                                <h6 class="fs-14 mb-0">Business Team</h6>
                            </td>
                            <td>06</td>
                            <td>
                                <div class="avatar-list-stacked">
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-06.jpg') }}"
                                            alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-05.jpg') }}"
                                            alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-04.jpg') }}"
                                            alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-03.jpg') }}"
                                            alt="img">
                                    </span>
                                    <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
                                        href="javascript:void(0);">
                                        +5
                                    </a>
                                </div>
                            </td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                        <option>Invited</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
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
                                <h6 class="fs-14 mb-0">IOS Team</h6>
                            </td>
                            <td>08</td>
                            <td>
                                <div class="avatar-list-stacked">
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-01.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-02.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-03.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-04.jpg') }}" alt="img">
                                    </span>
                                    <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
                                        href="javascript:void(0);">
                                        +6
                                    </a>
                                </div>
                            </td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                        <option>Invited</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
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
                                <h6 class="fs-14 mb-0">PHP Team</h6>
                            </td>
                            <td>10</td>
                            <td>
                                <div class="avatar-list-stacked">
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-05.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-06.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-07.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-08.jpg') }}" alt="img">
                                    </span>
                                    <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
                                        href="javascript:void(0);">
                                        +2
                                    </a>
                                </div>
                            </td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                        <option>Invited</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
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
                                <h6 class="fs-14 mb-0">HTML Team</h6>
                            </td>
                            <td>15</td>
                            <td>
                                <div class="avatar-list-stacked">
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-09.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-10.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-08.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-07.jpg') }}" alt="img">
                                    </span>
                                    <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
                                        href="javascript:void(0);">
                                        +8
                                    </a>
                                </div>
                            </td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                        <option>Invited</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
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
                                <h6 class="fs-14 mb-0">ReactJS Team</h6>
                            </td>
                            <td>07</td>
                            <td>
                                <div class="avatar-list-stacked">
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-06.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-05.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-04.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-03.jpg') }}" alt="img">
                                    </span>
                                    <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
                                        href="javascript:void(0);">
                                        +6
                                    </a>
                                </div>
                            </td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                        <option>Invited</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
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
                                <h6 class="fs-14 mb-0">Node JS Team</h6>
                            </td>
                            <td>05</td>
                            <td>
                                <div class="avatar-list-stacked">
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-10.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-02.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-01.jpg') }}" alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/managers/manager-05.jpg') }}" alt="img">
                                    </span>
                                    <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
                                        href="javascript:void(0);">
                                        +4
                                    </a>
                                </div>
                            </td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                        <option>Invited</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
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
                                <h6 class="fs-14 mb-0">Vue JS Team</h6>
                            </td>
                            <td>08</td>
                            <td>
                                <div class="avatar-list-stacked">
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-10.jpg') }}"
                                            alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-02.jpg') }}"
                                            alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-01.jpg') }}"
                                            alt="img">
                                    </span>
                                    <span class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-05.jpg') }}"
                                            alt="img">
                                    </span>
                                    <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded"
                                        href="javascript:void(0);">
                                        +3
                                    </a>
                                </div>
                            </td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                        <option>Invited</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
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
        <!-- End Content -->

        @component('components.footer')
        @endcomponent


    </div>

    <!-- ========================
               End Page Content
              ========================= -->
@endsection
