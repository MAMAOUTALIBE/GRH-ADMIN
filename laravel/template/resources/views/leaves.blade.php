<?php $page = 'leaves'; ?>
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
                    <h5 class="fw-bold">Leaves</h5>
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                            <li class="breadcrumb-item d-flex align-items-center"><a href="{{ url('index') }}"><i
                                        class="ti ti-home me-1"></i>Home</a></li>
                            <li class="breadcrumb-item active" aria-current="page">Leaves</li>
                        </ol>
                    </nav>
                </div>
                <div>
                    <a href="javascript:void(0);" class="btn btn-primary" data-bs-toggle="modal"
                        data-bs-target="#add_modal"><i class="ti ti-circle-plus me-1"></i>New Leave</a>
                </div>
            </div>
            <!-- End Page Header -->

            <div class="d-flex align-items-center mb-3">
                <a href="{{ url('leaves') }}" class="btn btn-sm btn-dark fs-14 me-2">All Leaves</a>
                <a href="{{ url('leave-types') }}" class="btn btn-sm btn-light fs-14 border">Leave Types</a>
            </div>

            <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                <div class="datatable-search">
                    <a href="javascript:void(0);" class="input-text"><i class="ti ti-search"></i></a>
                </div>
                <div class="d-flex align-items-center">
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
                                                <label class="form-label">Leave Type</label>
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
                                                            Annual Leave
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Casual Leave
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Sick Leave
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
                                                            Approved
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Rejected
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
                            <th>Name</th>
                            <th>Leave Type</th>
                            <th>From</th>
                            <th>To</th>
                            <th>Days</th>
                            <th>Remaining Days</th>
                            <th>Status</th>
                            <th class="no-sort">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-01.jpg') }}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">John Carter</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>Annual Leave</td>
                            <td>14 Apr 2025</td>
                            <td>14 Apr 2025</td>
                            <td>01</td>
                            <td>11</td>
                            <td><span class="badge badge-soft-success">Approved</span></td>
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
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-02.jpg') }}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Sophia White</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>Casual Leave</td>
                            <td>06 Apr 2025</td>
                            <td>07 Apr 2025</td>
                            <td>02</td>
                            <td>10</td>
                            <td><span class="badge badge-soft-success">Approved</span></td>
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
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-03.jpg') }}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Michael Johnson</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>Sick Leave</td>
                            <td>27 Mar 2025</td>
                            <td>27 Mar 2025</td>
                            <td>01</td>
                            <td>11</td>
                            <td><span class="badge badge-soft-success">Approved</span></td>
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
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-04.jpg') }}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Emily Clark</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>Annual Leave</td>
                            <td>20 Mar 2025</td>
                            <td>23 Mar 2025</td>
                            <td>04</td>
                            <td>08</td>
                            <td><span class="badge badge-soft-success">Approved</span></td>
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
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-05.jpg') }}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">David Anderson</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>Sick Leave</td>
                            <td>16 Mar 2025</td>
                            <td>18 Mar 2025</td>
                            <td>03</td>
                            <td>09</td>
                            <td><span class="badge badge-soft-success">Approved</span></td>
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
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-06.jpg') }}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Olivia Haris</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>Casual Leave</td>
                            <td>20 Feb 2025</td>
                            <td>20 Feb 2025</td>
                            <td>01</td>
                            <td>11</td>
                            <td><span class="badge badge-soft-success">Approved</span></td>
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
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-07.jpg') }}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Robert Thomas</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>Sick Leave</td>
                            <td>15 Feb 2025</td>
                            <td>16 Feb 2025</td>
                            <td>02</td>
                            <td>10</td>
                            <td><span class="badge badge-soft-success">Approved</span></td>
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
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-08.jpg') }}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Emma Lewis</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>Sick Leave</td>
                            <td>29 Jan 2025</td>
                            <td>29 Jan 2025</td>
                            <td>01</td>
                            <td>11</td>
                            <td><span class="badge badge-soft-success">Approved</span></td>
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
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-09.jpg') }}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Daniel Martinz</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>Casual Leave</td>
                            <td>18 Jan 2025</td>
                            <td>20 Jan 2025</td>
                            <td>03</td>
                            <td>09</td>
                            <td><span class="badge badge-soft-success">Approved</span></td>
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
                                <div class="d-flex align-items-center">
                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                        <img src="{{ URL::asset('build/img/employees/employee-10.jpg') }}" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Amelia Curr</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>Sick Leave</td>
                            <td>10 Jan 2025</td>
                            <td>11 Jan 2025</td>
                            <td>02</td>
                            <td>10</td>
                            <td><span class="badge badge-soft-success">Approved</span></td>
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
