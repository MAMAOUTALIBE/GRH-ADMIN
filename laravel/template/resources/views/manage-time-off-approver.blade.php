<?php $page = 'manage-team-member'; ?>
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
                                            <h6 class="mb-0 fs-14">Time Off Approver</h6>
                                        </div>
                                    </div> <!-- end col -->

                                    <div class="col-sm-4">
                                        <div>
                                            <p class="mb-0">10</p>
                                        </div>
                                    </div> <!-- end col -->

                                    <div class="col-sm-4">
                                        <div class="avatar-list-stacked">
                                            <span class="avatar avatar-sm avatar-rounded">
                                                <img src="{{URL::asset('build/img/employees/employee-08.jpg')}}" alt="img">
                                            </span>
                                            <span class="avatar avatar-sm avatar-rounded">
                                                <img src="{{URL::asset('build/img/employees/employee-06.jpg')}}" alt="img">
                                            </span>
                                            <span class="avatar avatar-sm avatar-rounded">
                                                <img src="{{URL::asset('build/img/employees/employee-03.jpg')}}" alt="img">
                                            </span>
                                            <span class="avatar avatar-sm avatar-rounded">
                                                <img src="{{URL::asset('build/img/employees/employee-02.jpg')}}" alt="img">
                                            </span>
                                            <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded" href="javascript:void(0);">
                                                +6
                                            </a>
                                        </div>
                                    </div> <!-- end col -->

                                </div>
                                <!-- end row -->
                            </div>
                        </div>
                        <div class="d-flex align-items-center flex-wrap row-gap-2 mb-3 pb-1 nav-tab-dark" role="tablist">
                            <a href="#nav_tab_1" class="btn btn-sm btn-light border fs-14 active" data-bs-toggle="tab" role="tab">Manage Time Off</a>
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
                                                <h6 class="mb-0 fw-bold">Allow?</h6>    
                                            </div>
                                        </div>
                                    </div> <!-- end card header -->
                                    <div class="card-body">
                                        <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                            <div class="flex-grow-1">
                                                <h6 class="fs-14 fw-semibold mb-1">Approve or Deny Time Off</h6>
                                                <p class="mb-0 fs-13">Manage time off requests for anyone in their team.</p>
                                            </div>
                                            <div class="d-flex align-items-center">
                                                <div class="form-check form-switch custom-form-switch">
                                                    <input class="form-check-input" type="checkbox" role="switch" checked="">
                                                </div>
                                            </div>
                                        </div>
                                        <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                            <div class="flex-grow-1">
                                                <h6 class="fs-14 fw-semibold mb-1">Book Time Off Behalf</h6>
                                                <p class="mb-0 fs-13">Book time off for anyone in their team</p>
                                            </div>
                                            <div class="d-flex align-items-center">
                                                <div class="form-check form-switch custom-form-switch">
                                                    <input class="form-check-input" type="checkbox" role="switch" checked="">
                                                </div>
                                            </div>
                                        </div>
                                        <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-2 mb-3">
                                            <div class="flex-grow-1">
                                                <h6 class="fs-14 fw-semibold mb-1">Manage Allowances</h6>
                                                <p class="mb-0 fs-13">Adjust the holiday allowance for people in their team</p>
                                            </div>
                                            <div class="d-flex align-items-center">
                                                <div class="form-check form-switch custom-form-switch">
                                                    <input class="form-check-input" type="checkbox" role="switch" checked="">
                                                </div>
                                            </div>
                                        </div>
                                        <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                                            <div class="flex-grow-1">
                                                <h6 class="fs-14 fw-semibold mb-1">Manage Time Off settings for The Company</h6>
                                                <p class="mb-0 fs-13">Manage custom leave types, roll over, company holidays and restricted days, the company working week, and your company holiday allowance.</p>
                                            </div>
                                            <div class="d-flex align-items-center">
                                                <div class="form-check form-switch custom-form-switch">
                                                    <input class="form-check-input" type="checkbox" role="switch" checked="">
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
