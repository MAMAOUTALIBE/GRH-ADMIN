<?php $page = 'add-review-type'; ?>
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
                        <h6 class="mb-3 fs-14"><a href="{{ url('review-types') }}"><i class="ti ti-arrow-left me-1"></i>Reviews</a></h6>
                        <form action="add-review-type">

                            <div class="card rounded-0">
                                <div class="card-header">
                                    <h6 class="fw-bold mb-0">Setup</h6>
                                </div> <!-- end card header -->
                                <div class="card-body pb-0">

                                    <!-- start row -->
                                    <div class="row">

                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label">Review Name <span
                                                        class="text-danger">*</span></label>
                                                <input type="text" class="form-control">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label">Review Begin On <span
                                                        class="text-danger">*</span></label>
                                                <div class="input-group w-auto input-group-flat">
                                                    <input type="text" class="form-control" data-provider="flatpickr"
                                                        data-date-format="d M, Y" placeholder="dd/mm/yyyy">
                                                    <span class="input-group-text">
                                                        <i class="ti ti-calendar"></i>
                                                    </span>
                                                </div>
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label">Review Completion On <span
                                                        class="text-danger">*</span></label>
                                                <div class="input-group w-auto input-group-flat">
                                                    <input type="text" class="form-control" data-provider="flatpickr"
                                                        data-date-format="d M, Y" placeholder="dd/mm/yyyy">
                                                    <span class="input-group-text">
                                                        <i class="ti ti-calendar"></i>
                                                    </span>
                                                </div>
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label">Review Frequency <span
                                                        class="text-danger">*</span></label>
                                                <select class="select">
                                                    <option>Select</option>
                                                    <option>3 months</option>
                                                    <option>5 months</option>
                                                    <option>6 months</option>
                                                </select>
                                            </div>
                                        </div> <!-- end col -->

                                    </div>
                                    <!-- end row -->

                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                            <div class="card rounded-0">
                                <div class="card-header">
                                    <h6 class="fw-bold mb-0">Participants</h6>
                                </div> <!-- end card header -->
                                <div class="card-body pb-0">

                                    <!-- start row -->
                                    <div class="row">

                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label">Reviewee</label>
                                                <select class="select">
                                                    <option>Select</option>
                                                    <option>Everyone</option>
                                                </select>
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label">Reviewer</label>
                                                <select class="select">
                                                    <option>Select</option>
                                                    <option>John Carter</option>
                                                    <option>Michael Johnson</option>
                                                    <option>David Anderson</option>
                                                    <option>Robert Thomas</option>
                                                </select>
                                            </div>
                                        </div> <!-- end col -->

                                    </div>
                                    <!-- end row -->

                                </div> <!-- end card body -->
                            </div>
                            <!-- end card -->

                            <div class="card rounded-0">
                                <div class="card-header">
                                    <h6 class="fw-bold mb-0">Form</h6>
                                </div> <!-- end card header -->
                                <div class="card-body">
                                    <div class="add-new-question">
                                        <div class="mb-3">
                                            <label class="form-label">Question</label>
                                            <textarea rows="3" class="form-control bg-white"></textarea>
                                        </div>
                                    </div>
                                    <div class="mt-1">
                                        <a href="#" class="link-primary add-question">Add a Question</a>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                            <div class="d-flex align-items-center justify-content-end">
                                <button type="button" class="btn btn-light me-2">Cancel</button>
                                <button type="submit" class="btn btn-primary">Add Review</button>
                            </div>

                        </form> <!-- end form -->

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
