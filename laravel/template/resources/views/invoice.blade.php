<?php $page = 'invoice'; ?>
@extends('layout.mainlayout')
@section('content')

    <!-- ========================
        Start Page Content
    ========================= -->
        
    <div class="page-wrapper">

        <!-- Start Content -->
        <div class="content content-two">

            <!-- Page Header -->
            <div class="d-flex align-items-sm-center flex-sm-row flex-column gap-2 pb-3">
                <div class="flex-grow-1">
                    <h5 class="fw-bold mb-0">Invoices</h5>
                </div>
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                        <li class="breadcrumb-item d-flex align-items-center"><a href="{{url('index')}}"><i class="ti ti-home me-1"></i>Home</a></li>
                        <li class="breadcrumb-item d-flex align-items-center"><a href="javascript:void(0);">Applications</a></li>
                        <li class="breadcrumb-item active" aria-current="page">Invoices</li>
                    </ol>
                </nav>
            </div>
            <!-- End Page Header -->

            <!-- start row -->
            <div class="row">

                <div class="col-xl-3 col-sm-6">
                    <div class="card flex-fill">
                        <div class="card-body">
                            <div class="d-flex align-items-center overflow-hidden mb-2">
                                <div>
                                    <p class="mb-1 text-truncate">Total Invoice</p>
                                    <h6 class="mb-0">$3,237.94</h6>
                                </div>
                            </div>
                            <div class="attendance-report-bar mb-2">
                                <div class="progress" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 5px;">
                                    <div class="progress-bar bg-pink" style="width: 85%"></div>
                                </div>
                            </div>
                            <div>
                                <p class="d-flex align-items-center text-truncate mb-0"><span class="text-success fs-12 d-flex align-items-center me-1"><i class="ti ti-arrow-wave-right-up me-1"></i>+32.40%</span>from last month</p>
                            </div>
                        </div><!-- end card body -->
                    </div><!-- end card -->
                </div><!-- end col -->

                <div class="col-xl-3 col-sm-6">
                    <div class="card flex-fill">
                        <div class="card-body">
                            <div class="d-flex align-items-center overflow-hidden mb-2">
                                <div>
                                    <p class="mb-1 text-truncate">Outstanding</p>
                                    <h6 class="mb-0">$3,237.94</h6>
                                </div>
                            </div>
                            <div class="attendance-report-bar mb-2">
                                <div class="progress" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 5px;">
                                    <div class="progress-bar bg-purple" style="width: 50%"></div>
                                </div>
                            </div>
                            <div>
                                <p class="d-flex align-items-center text-truncate mb-0"><span class="text-danger fs-12 d-flex align-items-center me-1"><i class="ti ti-arrow-wave-right-up me-1"></i>-4.40%</span>from last month</p>
                            </div>
                        </div><!-- end card body -->
                    </div><!-- end card -->
                </div><!-- end col -->

                <div class="col-xl-3 col-sm-6">
                    <div class="card flex-fill">
                        <div class="card-body">
                            <div class="d-flex align-items-center overflow-hidden mb-2">
                                <div>
                                    <p class="mb-1 text-truncate">Draft</p>
                                    <h6 class="mb-0">$3,237.94</h6>
                                </div>
                            </div>
                            <div class="attendance-report-bar mb-2">
                                <div class="progress" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 5px;">
                                    <div class="progress-bar bg-warning" style="width: 30%"></div>
                                </div>
                            </div>
                            <div>
                                <p class="d-flex align-items-center text-truncate mb-0"><span class="text-success fs-12 d-flex align-items-center me-1"><i class="ti ti-arrow-wave-right-up me-1"></i>12%</span>from last month</p>
                            </div>
                        </div><!-- end card body -->
                    </div><!-- end card -->
                </div><!-- end col -->

                <div class="col-xl-3 col-sm-6">
                    <div class="card flex-fill">
                        <div class="card-body">
                            <div class="d-flex align-items-center overflow-hidden mb-2">
                                <div>
                                    <p class="mb-1 text-truncate">Total Overdue</p>
                                    <h6 class="mb-0">$3,237.94</h6>
                                </div>
                            </div>
                            <div class="attendance-report-bar mb-2">
                                <div class="progress" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 5px;">
                                    <div class="progress-bar bg-danger" style="width: 20%"></div>
                                </div>
                            </div>
                            <div>
                                <p class="d-flex align-items-center text-truncate mb-0"><span class="text-danger fs-12 d-flex align-items-center me-1"><i class="ti ti-arrow-wave-right-up me-1"></i>-15.40%</span>from last month</p>
                            </div>
                        </div><!-- end card body -->
                    </div><!-- end card -->
                </div><!-- end col -->

            </div>
            <!-- end row -->

            <!-- start row -->
            <div class="row">

                <div class="col-sm-12">
                    <div>
                        <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                            <h5 class="d-flex align-items-center mb-0">Invoices<span class="badge bg-soft-dark ms-2 text-dark fs-12">2000 Invoices</span></h5>
                            <a href="{{url('add-invoices')}}" class="btn btn-md btn-primary d-flex align-items-center"><i class="ti ti-circle-plus me-2"></i>Add Invoices</a>
                        </div>
                        <div class="card-body p-0">

                            <div class="table-responsive">
                                <table class="table table-nowrap border">
                                    <thead class="table-light">
                                        <tr>
                                            <th>Invoice</th>
                                            <th>Name</th>
                                            <th>Created On</th>
                                            <th>Total</th>
                                            <th>Amount Due</th>
                                            <th>Due Date</th>
                                            <th>Status</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                <a href="{{url('invoice-details')}}">INV-1454</a>
                                            </td>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="avatar avatar-sm me-2">
                                                        <img src="{{URL::asset('build/img/users/user-01.jpg')}}" class="rounded-circle" alt="user">
                                                    </a>
                                                    <div>
                                                        <h6 class="fw-medium mb-0 fs-14"><a href="{{url('invoice-details')}}">Anthony Lewis</a>
                                                        </h6>
                                                        <span class="fs-12">anthony@example.com</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>14 Jan 2024, 04:27 AM </td>
                                            <td>$300</td>
                                            <td>$0</td>
                                            <td>14 Jan 2024, 04:27 AM</td>
                                            <td>
                                                <span class="badge badge-soft-success">
                                                    Paid
                                                </span>
                                            </td>
                                            <td>
                                                <div class="d-inline-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-eye"></i></a>
                                                    <a href="{{url('edit-invoices')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-edit"></i></a>
                                                    <a href="#delete_modal" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <a href="{{url('invoice-details')}}">INV-6571</a>
                                            </td>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="avatar avatar-sm me-2">
                                                        <img src="{{URL::asset('build/img/users/user-09.jpg')}}" class="rounded-circle" alt="user">
                                                    </a>
                                                    <div>
                                                        <h6 class="fw-medium mb-0 fs-14"><a href="{{url('invoice-details')}}">Brian Villalobos</a>
                                                        </h6>
                                                        <span class="fs-12">brian@example.com</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>21 Jan 2024, 03:19 AM</td>
                                            <td>$547</td>
                                            <td>$200</td>
                                            <td>21 Jan 2024, 03:19 AM</td>
                                            <td>
                                                <span class="badge badge-soft-danger">
                                                    Overdue
                                                </span>
                                            </td>
                                            <td>
                                                <div class="d-inline-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-eye"></i></a>
                                                    <a href="{{url('edit-invoices')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-edit"></i></a>
                                                    <a href="#delete_modal" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <a href="{{url('invoice-details')}}">INV-2245</a>
                                            </td>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="avatar avatar-sm me-2">
                                                        <img src="{{URL::asset('build/img/users/user-01.jpg')}}" class="rounded-circle" alt="user">
                                                    </a>
                                                    <div>
                                                        <h6 class="fw-medium mb-0 fs-14"><a href="{{url('invoice-details')}}">Harvey Smith</a>
                                                        </h6>
                                                        <span class="fs-12">harvey@example.com</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>20 Feb 2024, 12:15 PM</td>
                                            <td>$325</td>
                                            <td>$65</td>
                                            <td>20 Feb 2024, 12:15 PM</td>
                                            <td>
                                                <span class="badge badge-soft-primary">
                                                    Pending
                                                </span>
                                            </td>
                                            <td>
                                                <div class="d-inline-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-eye"></i></a>
                                                    <a href="{{url('edit-invoices')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-edit"></i></a>
                                                    <a href="#delete_modal" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <a href="{{url('invoice-details')}}">INV-1456</a>
                                            </td>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="avatar avatar-sm me-2">
                                                        <img src="{{URL::asset('build/img/users/user-02.jpg')}}" class="rounded-circle" alt="user">
                                                    </a>
                                                    <div>
                                                        <h6 class="fw-medium mb-0 fs-14"><a href="{{url('invoice-details')}}">Stephan Peralt</a>
                                                        </h6>
                                                        <span class="fs-12">peral@example.com</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>15 Mar 2024, 12:11 AM</td>
                                            <td>$471</td>
                                            <td>$145</td>
                                            <td>15 Mar 2024, 12:11 AM</td>
                                            <td>
                                                <span class="badge badge-soft-primary">
                                                    Pending
                                                </span>
                                            </td>
                                            <td>
                                                <div class="d-inline-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-eye"></i></a>
                                                    <a href="{{url('edit-invoices')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-edit"></i></a>
                                                    <a href="#delete_modal" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <a href="{{url('invoice-details')}}">INV-0045</a>
                                            </td>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="avatar avatar-sm me-2">
                                                        <img src="{{URL::asset('build/img/users/user-03.jpg')}}" class="rounded-circle" alt="user">
                                                    </a>
                                                    <div>
                                                        <h6 class="fw-medium mb-0 fs-14"><a href="{{url('invoice-details')}}">Doglas Martini</a>
                                                        </h6>
                                                        <span class="fs-12">martniwr@example.com</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>12 Apr 2024, 05:48 PM</td>
                                            <td>$147</td>
                                            <td>$32</td>
                                            <td>12 Apr 2024, 05:48 PM</td>
                                            <td>
                                                <span class="badge badge-soft-danger">
                                                    Overdue
                                                </span>
                                            </td>
                                            <td>
                                                <div class="d-inline-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-eye"></i></a>
                                                    <a href="{{url('edit-invoices')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-edit"></i></a>
                                                    <a href="#delete_modal" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <a href="{{url('invoice-details')}}">INV-6244</a>
                                            </td>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="avatar avatar-sm me-2">
                                                        <img src="{{URL::asset('build/img/users/user-02.jpg')}}" class="rounded-circle" alt="user">
                                                    </a>
                                                    <div>
                                                        <h6 class="fw-medium mb-0 fs-14"><a href="{{url('invoice-details')}}">Linda Ray</a>
                                                        </h6>
                                                        <span class="fs-12">ray456@example.com</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>20 Apr 2024, 06:11 PM</td>
                                            <td>$654</td>
                                            <td>$140</td>
                                            <td>20 Apr 2024, 06:11 PM</td>
                                            <td>
                                                <span class="badge badge-soft-warning">
                                                    Draft
                                                </span>
                                            </td>
                                            <td>
                                                <div class="d-inline-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-eye"></i></a>
                                                    <a href="{{url('edit-invoices')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-edit"></i></a>
                                                    <a href="#delete_modal" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <a href="{{url('invoice-details')}}">INV-9565</a>
                                            </td>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="avatar avatar-sm me-2">
                                                        <img src="{{URL::asset('build/img/users/user-06.jpg')}}" class="rounded-circle" alt="user">
                                                    </a>
                                                    <div>
                                                        <h6 class="fw-medium mb-0 fs-14"><a href="{{url('invoice-details')}}">Elliot Murray</a>
                                                        </h6>
                                                        <span class="fs-12">murray@example.com</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>14 Jan 2024, 04:27 AM </td>
                                            <td>$300</td>
                                            <td>$0</td>
                                            <td>14 Jan 2024, 04:27 AM</td>
                                            <td>
                                                <span class="badge badge-soft-success">
                                                    Paid
                                                </span>
                                            </td>
                                            <td>
                                                <div class="d-inline-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-eye"></i></a>
                                                    <a href="{{url('edit-invoices')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-edit"></i></a>
                                                    <a href="#delete_modal" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <a href="{{url('invoice-details')}}">INV-6874</a>
                                            </td>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="avatar avatar-sm me-2">
                                                        <img src="{{URL::asset('build/img/users/user-07.jpg')}}" class="rounded-circle" alt="user">
                                                    </a>
                                                    <div>
                                                        <h6 class="fw-medium mb-0 fs-14"><a href="{{url('invoice-details')}}">Rebecca Smtih</a>
                                                        </h6>
                                                        <span class="fs-12">smtih@example.com</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>02 Sep 2024, 09:21 PM</td>
                                            <td>$654</td>
                                            <td>$65</td>
                                            <td>02 Sep 2024, 09:21 PM</td>
                                            <td>
                                                <span class="badge badge-soft-success">
                                                    Paid
                                                </span>
                                            </td>
                                            <td>
                                                <div class="d-inline-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-eye"></i></a>
                                                    <a href="{{url('edit-invoices')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-edit"></i></a>
                                                    <a href="#delete_modal" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <a href="{{url('invoice-details')}}">INV-1454</a>
                                            </td>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="avatar avatar-sm me-2">
                                                        <img src="{{URL::asset('build/img/users/user-08.jpg')}}" class="rounded-circle" alt="user">
                                                    </a>
                                                    <div>
                                                        <h6 class="fw-medium mb-0 fs-14"><a href="{{url('invoice-details')}}">Anthony Lewis</a>
                                                        </h6>
                                                        <span class="fs-12">anthony@example.com</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>14 Jan 2024, 04:27 AM </td>
                                            <td>$300</td>
                                            <td>$0</td>
                                            <td>14 Jan 2024, 04:27 AM</td>
                                            <td>
                                                <span class="badge badge-soft-warning">
                                                    Draft
                                                </span>
                                            </td>
                                            <td>
                                                <div class="d-inline-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-eye"></i></a>
                                                    <a href="{{url('edit-invoices')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-edit"></i></a>
                                                    <a href="#delete_modal" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <a href="{{url('invoice-details')}}">INV-6587</a>
                                            </td>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="avatar avatar-sm me-2">
                                                        <img src="{{URL::asset('build/img/users/user-09.jpg')}}" class="rounded-circle" alt="user">
                                                    </a>
                                                    <div>
                                                        <h6 class="fw-medium mb-0 fs-14"><a href="{{url('invoice-details')}}">Connie Waters</a>
                                                        </h6>
                                                        <span class="fs-12">connie@example.com</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>15 Nov 2024, 12:44 PM</td>
                                            <td>$987</td>
                                            <td>$47</td>
                                            <td>15 Nov 2024, 12:44 PM</td>
                                            <td>
                                                <span class="badge badge-soft-primary">
                                                    Pending
                                                </span>
                                            </td>
                                            <td>
                                                <div class="d-inline-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-eye"></i></a>
                                                    <a href="{{url('edit-invoices')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-edit"></i></a>
                                                    <a href="#delete_modal" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <a href="{{url('invoice-details')}}">INV-5879</a>
                                            </td>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="avatar avatar-sm me-2">
                                                        <img src="{{URL::asset('build/img/users/user-10.jpg')}}" class="rounded-circle" alt="user">
                                                    </a>
                                                    <div>
                                                        <h6 class="fw-medium mb-0 fs-14"><a href="{{url('invoice-details')}}">Lori Broaddus</a>
                                                        </h6>
                                                        <span class="fs-12">broaddus@example.com</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>10 Dec 2024, 11:23 PM</td>
                                            <td>$365</td>
                                            <td>$21</td>
                                            <td>10 Dec 2024, 11:23 PM</td>
                                            <td>
                                                <span class="badge badge-soft-danger">
                                                    Overdue
                                                </span>
                                            </td>
                                            <td>
                                                <div class="d-inline-flex align-items-center">
                                                    <a href="{{url('invoice-details')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-eye"></i></a>
                                                    <a href="{{url('edit-invoices')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-edit"></i></a>
                                                    <a href="#delete_modal" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div><!-- end col -->
                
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

    <!-- Start Modal  -->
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
                        <a href="{{url('invoice')}}" class="btn btn-danger">Yes, Delete</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Modal  -->

@endsection