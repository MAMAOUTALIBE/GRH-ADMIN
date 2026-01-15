<?php $page = 'edit-employee'; ?>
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
                        <form action="edit-employee">

                            <div class="card rounded-0">
                                <div class="card-header">
                                    <h6 class="fw-bold mb-0">Basic Details</h6>
                                </div> <!-- end card header -->
                                <div class="card-body">

                                    <div>
                                        <label class="form-label">Image</label>
                                        <div class="d-flex align-items-center mb-3">
                                            <div
                                                class="avatar avatar-xxl border border-dashed position-relative me-3 flex-shrink-0 p-2">
                                                <div class="d-felx align-items-center">
                                                    <img src="{{URL::asset('build/img/employees/employee-01.jpg')}}" class="img-fluid"
                                                        alt="User Img">
                                                </div>
                                                <div class="position-absolute top-0 end-0 m-1">
                                                    <a href="javascript:void(0);"
                                                        class="btn btn-soft-danger rounded-pill avatar-badge border-0 fs-12"><i
                                                            class="ti ti-trash"></i></a>
                                                </div>
                                            </div>
                                            <div class="d-inline-flex flex-column align-items-start">
                                                <div class="drag-upload-btn btn btn-sm btn-primary position-relative mb-2">
                                                    <i class="ti ti-photo me-1"></i>Change Image
                                                    <input type="file" class="form-control image-sign" multiple="">
                                                </div>
                                                <span class="text-dark fs-12">JPG or PNG format, not exceeding 5MB.</span>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- start row -->
                                    <div class="row">

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">First Name <span
                                                        class="text-danger">*</span></label>
                                                <input type="text" class="form-control" value="John">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Last Name <span
                                                        class="text-danger">*</span></label>
                                                <input type="text" class="form-control" value="Carter">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Email <span class="text-danger">*</span></label>
                                                <input type="email" class="form-control" value="john@example.com">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-12">
                                            <div class="form-check">
                                                <input type="checkbox" class="form-check-input" id="customCheck1">
                                                <label class="form-check-label fw-normal" for="customCheck1">Send them an
                                                    invite email so they can log in immediately</label>
                                            </div>
                                        </div> <!-- end col -->

                                    </div>
                                    <!-- end row -->

                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                            <div class="card rounded-0">
                                <div class="card-header">
                                    <h6 class="fw-bold mb-0">Employment Details</h6>
                                </div> <!-- end card header -->
                                <div class="card-body pb-0">

                                    <!-- start row -->
                                    <div class="row">

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Country of Employment <span
                                                        class="text-danger">*</span></label>
                                                <select class="select">
                                                    <option>Select</option>
                                                    <option selected>United States of America</option>
                                                    <option>Canada</option>
                                                    <option>Germany</option>
                                                    <option>France</option>
                                                </select>
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Start Date <span
                                                        class="text-danger">*</span></label>
                                                <div class="input-group w-auto input-group-flat">
                                                    <input type="text" class="form-control" data-provider="flatpickr"
                                                        data-date-format="d M, Y" value="20 Mar 2025">
                                                    <span class="input-group-text">
                                                        <i class="ti ti-calendar"></i>
                                                    </span>
                                                </div>
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Job Title <span
                                                        class="text-danger">*</span></label>
                                                <input type="text" class="form-control" value="Developer">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Employment Type <span
                                                        class="text-danger">*</span></label>
                                                <select class="select">
                                                    <option>Select</option>
                                                    <option selected>Permanent</option>
                                                    <option>Intern</option>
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
                                    <h6 class="fw-bold mb-0">Teams and Offices</h6>
                                </div> <!-- end card header -->
                                <div class="card-body pb-0">
                                    <!-- start row -->
                                    <div class="row">

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Teams <span class="text-danger">*</span></label>
                                                <select class="select">
                                                    <option>Select</option>
                                                    <option selected>React JS</option>
                                                    <option>Android</option>
                                                    <option>Testing</option>
                                                    <option>Business</option>
                                                </select>
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Line Manager <span
                                                        class="text-danger">*</span></label>
                                                <select class="select">
                                                    <option>Select</option>
                                                    <option selected>Braun Kelton</option>
                                                    <option>Sarah Michelle</option>
                                                    <option>Daniel Patrick</option>
                                                    <option>Emily Lauren</option>
                                                </select>
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Office Name <span
                                                        class="text-danger">*</span></label>
                                                <select class="select">
                                                    <option>Select</option>
                                                    <option selected>Focus Technologies</option>
                                                    <option>Prime Wave Solutions</option>
                                                    <option>Nextivity Solutions</option>
                                                    <option>Micronest Technologies</option>
                                                </select>
                                            </div>
                                        </div> <!-- end col -->

                                    </div>
                                    <!-- end row -->
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                            <div class="card rounded-0">
                                <div class="card-header">
                                    <h6 class="fw-bold mb-0">Salary Details</h6>
                                </div> <!-- end card header -->
                                <div class="card-body pb-0">
                                    <!-- start row -->
                                    <div class="row">

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Currency <span
                                                        class="text-danger">*</span></label>
                                                <select class="select">
                                                    <option>Select</option>
                                                    <option selected>$</option>
                                                    <option>€</option>
                                                    <option>£</option>
                                                    <option>¥</option>
                                                </select>
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Amount <span
                                                        class="text-danger">*</span></label>
                                                <input type="text" class="form-control" value="$4,500">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Frequency <span
                                                        class="text-danger">*</span></label>
                                                <select class="select">
                                                    <option>Select</option>
                                                    <option selected>Monthly</option>
                                                    <option>Annualy</option>
                                                    <option>Weekly</option>
                                                    <option>Daily</option>
                                                </select>
                                            </div>
                                        </div> <!-- end col -->

                                    </div>
                                    <!-- end row -->
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                            <div class="d-flex align-items-center justify-content-end">
                                <button type="button" class="btn btn-light me-2">Cancel</button>
                                <button type="submit" class="btn btn-primary">Save Changes</button>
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
