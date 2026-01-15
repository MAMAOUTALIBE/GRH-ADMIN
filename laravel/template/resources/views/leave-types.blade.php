<?php $page = 'leave-type'; ?>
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
                                <li class="breadcrumb-item d-flex align-items-center"><a href="{{ url('index') }}"><i class="ti ti-home me-1"></i>Home</a></li>
                                <li class="breadcrumb-item active" aria-current="page">Leaves</li>
                            </ol>
                        </nav>
                    </div>
                    <div>
                        <a href="javascript:void(0);" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#add_modal"><i class="ti ti-circle-plus me-1"></i>New Leave Type</a>
                    </div>
                </div>
				<!-- End Page Header -->

                <div class="d-flex align-items-center mb-3">
                    <a href="{{ url('leaves') }}" class="btn btn-sm btn-light border fs-14 me-2">All Leaves</a>
                    <a href="{{ url('leave-types') }}" class="btn btn-sm btn-dark fs-14">Leave Types</a>
                </div>

                <div class="table-responsive">
                    <table class="table table-nowrap border">
                        <thead class="thead-ight">
                            <tr>
                                <th>Leave Type</th>
                                <th>Created On</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><h6 class="mb-0 fs-14">Casual Leave</h6></td>
                                <td>14 Apr 2025</td>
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
                                        <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_modal"><i class="ti ti-edit"></i></a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td><h6 class="mb-0 fs-14">Sick Leave</h6></td>
                                <td>06 Apr 2025</td>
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
                                        <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_modal"><i class="ti ti-edit"></i></a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td><h6 class="mb-0 fs-14">Maternity</h6></td>
                                <td>27 Mar 2025</td>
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
                                        <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_modal"><i class="ti ti-edit"></i></a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td><h6 class="mb-0 fs-14">Paternity</h6></td>
                                <td>20 Mar 2025</td>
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
                                        <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_modal"><i class="ti ti-edit"></i></a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td><h6 class="mb-0 fs-14">Annual Leave</h6></td>
                                <td>16 Mar 2025</td>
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
                                        <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_modal"><i class="ti ti-edit"></i></a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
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