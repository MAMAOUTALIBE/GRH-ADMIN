<?php $page = 'review-types'; ?>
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
                    <h5 class="fw-bold">Reviews</h5>
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                            <li class="breadcrumb-item d-flex align-items-center"><a href="{{ url('index') }}"><i
                                        class="ti ti-home me-1"></i>Home</a></li>
                            <li class="breadcrumb-item active" aria-current="page">Reviews</li>
                        </ol>
                    </nav>
                </div>
                <div>
                    <a href="{{ url('add-review-type') }}" class="btn btn-primary"><i class="ti ti-circle-plus me-1"></i>New Review
                        Type</a>
                </div>
            </div>
            <!-- End Page Header -->

            <div class="d-flex align-items-center mb-3">
                <a href="{{ url('reviews') }}" class="btn btn-sm btn-light border fs-14 me-2">Overview</a>
                <a href="{{ url('review-types') }}" class="btn btn-sm btn-dark fs-14">Review Types</a>
            </div>

            <div class="table-responsive">
                <table class="table table-nowrap border">
                    <thead class="thead-ight">
                        <tr>
                            <th>Review Type</th>
                            <th>Created On</th>
                            <th>Scheduled For</th>
                            <th>Status</th>
                            <th class="no-sort">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <h6 class="fs-14">Performance Review</h6>
                            </td>
                            <td>14 Apr 2025</td>
                            <td>Everyone</td>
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
                                    <a href="{{ url('edit-review-type') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h6 class="fs-14">Probation Review</h6>
                            </td>
                            <td>06 Apr 2025</td>
                            <td>Everyone</td>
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
                                    <a href="{{ url('edit-review-type') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h6 class="fs-14"> Appraisal Review</h6>
                            </td>
                            <td>27 Mar 2025</td>
                            <td>Everyone</td>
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
                                    <a href="{{ url('edit-review-type') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h6 class="fs-14">Interview Review</h6>
                            </td>
                            <td>20 Mar 2025</td>
                            <td>Everyone</td>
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
                                    <a href="{{ url('edit-review-type') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h6 class="fs-14">Training Feedback Review</h6>
                            </td>
                            <td>16 Mar 2025</td>
                            <td>Everyone</td>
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
                                    <a href="{{ url('edit-review-type') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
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
