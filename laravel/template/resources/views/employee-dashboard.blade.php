<?php $page = 'employee-dashboard'; ?>
@extends('layout.mainlayout')
@section('content')

    <!-- ========================
        Start Page Content
    ========================= -->
        
    <div class="page-wrapper">

        <!-- Start Content -->
        <div class="content pb-0">

            <!-- start row -->
            <div class="row">
                <div class="col-lg-8 col-xl-9">

                    <div class="card">
                        <div class="card-body">
                            <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                                <nav aria-label="breadcrumb">
                                    <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                                        <li class="breadcrumb-item d-flex align-items-center"><a href="{{url('index')}}">Home</a></li>
                                        <li class="breadcrumb-item fw-medium active" aria-current="page">Dashboard</li>
                                    </ol>
                                </nav>
                                <h5 class="fw-bold mb-0">Employee Dashboard</h5>
                            </div>
                        </div><!-- end card body -->
                    </div><!-- end card -->

                    <!-- start row -->
                    <div class="row">
                        <div class="col-md-6 col-xl-3 d-flex">
                            <div class="card flex-fill">
                                <div class="card-body">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div>
                                            <div class="avatar avtar-lg bg-teal mb-2"><img src="{{URL::asset('build/img/icons/dashboard-card-icon-01.svg')}}" class="w-auto h-auto" alt="Icon"></div>
                                            <h6 class="fs-14 fw-semibold mb-0">Employees</h6>
                                        </div>
                                        <div id="circle_chart_1"></div>
                                    </div>
                                </div><!-- end card body -->
                            </div><!-- end card -->
                        </div><!-- end col -->
                        <div class="col-md-6 col-xl-3 d-flex">
                            <div class="card flex-fill">
                                <div class="card-body">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div>
                                            <div class="avatar avtar-lg bg-warning mb-2"><img src="{{URL::asset('build/img/icons/dashboard-card-icon-01.svg')}}" class="w-auto h-auto" alt="Icon"></div>
                                            <h6 class="fs-14 fw-semibold mb-0">Companies</h6>
                                        </div>
                                        <div id="circle_chart_2"></div>
                                    </div>
                                </div><!-- end card body -->
                            </div><!-- end card -->
                        </div><!-- end col -->
                        <div class="col-md-6 col-xl-3 d-flex">
                            <div class="card flex-fill">
                                <div class="card-body">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div>
                                            <div class="avatar avtar-lg bg-orange mb-2"><img src="{{URL::asset('build/img/icons/dashboard-card-icon-01.svg')}}" class="w-auto h-auto" alt="Icon"></div>
                                            <h6 class="fs-14 fw-semibold mb-0">Leaves</h6>
                                        </div>
                                        <div id="circle_chart_3"></div>
                                    </div>
                                </div><!-- end card body -->
                            </div><!-- end card -->
                        </div><!-- end col -->
                        <div class="col-md-6 col-xl-3 d-flex">
                            <div class="card flex-fill">
                                <div class="card-body">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div>
                                            <div class="avatar avtar-lg bg-teal mb-2"><img src="{{URL::asset('build/img/icons/dashboard-card-icon-01.svg')}}" class="w-auto h-auto" alt="Icon"></div>
                                            <h6 class="fs-14 fw-semibold mb-0">Salary</h6>
                                        </div>
                                        <div id="circle_chart_7"></div>
                                    </div>
                                </div><!-- end card body -->
                            </div><!-- end card -->
                        </div><!-- end col -->
                    </div>
                    <!-- end row -->

                    <!-- start row -->
                    <div class="row">
                        <div class="col-xl-6 d-flex">
                            <div class="card flex-fill">
                                <div class="card-header">
                                    <h5 class="fw-bold mb-0">Total Employees</h5>
                                </div>
                                <div class="card-body">
                                    <div class="d-flex justify-content-center">
                                        <div id="polarchart"></div>
                                    </div>
                                    <div class="row">
                                        <div class="col-6">
                                            <h6 class="fs-14 mb-3"><i class="ti ti-square-filled text-indigo me-1"></i>Design</h6>
                                            <h6 class="fs-14 mb-0"><i class="ti ti-square-filled text-warning me-1"></i>Development</h6>
                                        </div>
                                        <div class="col-6">
                                            <h6 class="fs-14 mb-3"><i class="ti ti-square-filled text-success me-1"></i>Business</h6>
                                            <h6 class="fs-14 mb-0"><i class="ti ti-square-filled text-orange me-1"></i>Testing</h6>
                                        </div>
                                    </div>
                                    
                                </div><!-- end card body -->
                            </div><!-- end card -->
                        </div><!-- end col -->
                        <div class="col-xl-6 d-flex">
                            <div class="card flex-fill">
                                <div class="card-header">
                                    <h5 class="fw-bold mb-0">Total Applications</h5>
                                </div>
                                <div class="card-body">
                                    <div class="mb-2">
                                        <div id="applications_chart"></div>
                                    </div>
                                    <div class="row">
                                        <div class="col-6">
                                            <div class="d-flex align-items-center justify-content-between mb-3">
                                                <h6 class="fs-14 mb-0"><i class="ti ti-square-filled text-indigo me-1"></i>Total</h6>
                                                <div class="d-flex">
                                                    <span class="span-divider me-3">5358</span>
                                                    <span>44%</span>
                                                </div>
                                            </div>
                                            <div class="d-flex align-items-center justify-content-between">
                                                <h6 class="fs-14 mb-0"><i class="ti ti-square-filled text-warning me-1"></i>Shortlisted</h6>
                                                <div class="d-flex">
                                                    <span class="span-divider me-3">857</span>
                                                    <span>16%</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-6">
                                            <div class="d-flex align-items-center justify-content-between mb-3">
                                                <h6 class="fs-14 mb-0"><i class="ti ti-square-filled text-success me-1"></i>Selected </h6>
                                                <div class="d-flex">
                                                    <span class="span-divider me-3">1714</span>
                                                    <span>32%</span>
                                                </div>
                                            </div>
                                            <div class="d-flex align-items-center justify-content-between">
                                                <h6 class="fs-14 mb-0"><i class="ti ti-square-filled text-orange me-1"></i>Rejected</h6>
                                                <div class="d-flex">
                                                    <span class="span-divider me-3">428</span>
                                                    <span>08%</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div><!-- end card body -->
                            </div><!-- end card -->
                        </div><!-- end col -->
                    </div>
                    <!-- end row -->

                    <!-- start row -->
                    <div class="row">
                        <div class="col-xl-6 d-flex">
                            <div class="card shadow flex-fill">
                                <div class="card-header d-flex align-items-center justify-content-between">
                                    <h6 class="fw-bold mb-0">Upcoming Leaves</h6>
                                    <a href="{{url('leaves')}}" class="btn btn-sm btn-outline-white">Manage Leave</a>
                                </div>
                                <div class="card-body">
                                    <div class="table-responsive">
                                        <table class="table table-nowrap border">
                                            <thead>
                                                <tr>
                                                    <th>Employee</th>
                                                    <th>Date</th>
                                                    <th>Type</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>
                                                        <div class="d-flex align-items-center">
                                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                                <img src="{{URL::asset('build/img/employees/employee-09.jpg')}}" alt="img">
                                                            </a>
                                                            <div class="ms-2">
                                                                <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Daniel Martinz</a></h6>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>17 Apr 2025</td>
                                                    <td><span class="badge badge-md badge-soft-teal">Sick Leave</span></td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div class="d-flex align-items-center">
                                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                                <img src="{{URL::asset('build/img/employees/employee-04.jpg')}}" alt="img">
                                                            </a>
                                                            <div class="ms-2">
                                                                <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Emily Clark</a></h6>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>20 Apr 2025</td>
                                                    <td><span class="badge badge-md badge-soft-primary">Casual Leave</span></td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div class="d-flex align-items-center">
                                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                                <img src="{{URL::asset('build/img/managers/manager-03.jpg')}}" alt="img">
                                                            </a>
                                                            <div class="ms-2">
                                                                <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Daniel Patrick</a></h6>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>22 Apr 2025</td>
                                                    <td><span class="badge badge-md badge-soft-orange">Annual Leave</span></td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div class="d-flex align-items-center">
                                                            <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                                                <img src="{{URL::asset('build/img/employees/employee-02.jpg')}}" alt="img">
                                                            </a>
                                                            <div class="ms-2">
                                                                <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Sophia White</a></h6>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>28 Apr 2025</td>
                                                    <td><span class="badge badge-md badge-soft-teal">Sick Leave</span></td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div class="d-flex align-items-center">
                                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                                <img src="{{URL::asset('build/img/managers/manager-09.jpg')}}" alt="img">
                                                            </a>
                                                            <div class="ms-2">
                                                                <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Madison Andrew</a></h6>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>30 Apr 2025</td>
                                                    <td><span class="badge badge-md badge-soft-primary">Casual Leave</span></td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->
                        </div><!-- end col -->
                        <div class="col-xl-6 d-flex">
                            <div class="card shadow flex-fill">
                                <div class="card-header d-flex align-items-center justify-content-between">
                                    <h6 class="mb-0 fw-bold">Today</h6>
                                    <a href="#" class="btn btn-sm btn-icon btn-outline-white border-0"><i class="ti ti-refresh"></i></a>
                                </div>
                                <div class="card-body">
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div class="d-flex align-items-center">
                                            <span class="avatar avatar-sm bg-soft-primary rounded-circle text-primary flex-shrink-0 me-2">
                                                <i class="ti ti-cake fs-16"></i>
                                            </span>
                                            <p class="mb-0">Daniel Martinz’s  Birthday</p>
                                        </div>
                                        <span class="avatar avatar-sm avatar-rounded"><img src="{{URL::asset('build/img/employees/employee-10.jpg')}}" alt=""></span>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div class="d-flex align-items-center">
                                            <span class="avatar avatar-sm bg-soft-primary rounded-circle text-primary flex-shrink-0 me-2">
                                                <i class="ti ti-cake fs-16"></i>
                                            </span>
                                            <p class="mb-0">Amelia Curr’s  Birthday</p>
                                        </div>
                                        <span class="avatar avatar-sm avatar-rounded"><img src="{{URL::asset('build/img/employees/employee-09.jpg')}}" alt=""></span>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div class="d-flex align-items-center">
                                            <span class="avatar avatar-sm bg-soft-primary rounded-circle text-primary flex-shrink-0 me-2">
                                                <i class="ti ti-cake fs-16"></i>
                                            </span>
                                            <p class="mb-0">Emma Lewis’s  Birthday</p>
                                        </div>
                                        <span class="avatar avatar-sm avatar-rounded"><img src="{{URL::asset('build/img/employees/employee-08.jpg')}}" alt=""></span>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div class="d-flex align-items-center">
                                            <span class="avatar avatar-sm bg-soft-secondary rounded-circle text-secondary flex-shrink-0 me-2">
                                                <i class="ti ti-calendar-star fs-16"></i>
                                            </span>
                                            <p class="mb-0">Madison Andrew is off sick today</p>
                                        </div>
                                        <span class="avatar avatar-sm avatar-rounded"><img src="{{URL::asset('build/img/managers/manager-09.jpg')}}" alt=""></span>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div class="d-flex align-items-center">
                                            <span class="avatar avatar-sm bg-soft-secondary rounded-circle text-secondary flex-shrink-0 me-2">
                                                <i class="ti ti-calendar-star fs-16"></i>
                                            </span>
                                            <p class="mb-0">Victoria Celestie is off sick today</p>
                                        </div>
                                        <span class="avatar avatar-sm avatar-rounded"><img src="{{URL::asset('build/img/managers/manager-10.jpg')}}" alt=""></span>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div class="d-flex align-items-center">
                                            <span class="avatar avatar-sm bg-soft-secondary rounded-circle text-secondary flex-shrink-0 me-2">
                                                <i class="ti ti-calendar-star fs-16"></i>
                                            </span>
                                            <p class="mb-0">Daniel Patrick is off sick today</p>
                                        </div>
                                        <span class="avatar avatar-sm avatar-rounded"><img src="{{URL::asset('build/img/managers/manager-03.jpg')}}" alt=""></span>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="d-flex align-items-center">
                                            <span class="avatar avatar-sm bg-soft-secondary rounded-circle text-secondary flex-shrink-0 me-2">
                                                <i class="ti ti-calendar-star fs-16"></i>
                                            </span>
                                            <p class="mb-0">Jessica Renee is off sick today</p>
                                        </div>
                                        <span class="avatar avatar-sm avatar-rounded"><img src="{{URL::asset('build/img/managers/manager-06.jpg')}}" alt=""></span>
                                    </div>
                                </div>
                            </div>
                        </div><!-- end col -->
                    </div>
                    <!-- end row -->

                </div><!-- end col -->

                <div class="col-lg-4 col-xl-3">
                    <div class="card">
                        <div class="card-body">
                            <div class="index-profile text-center">
                                <img src="{{URL::asset('build/img/users/user-05.jpg')}}" alt="img" class="avatar avatar-xxl rounded-circle shadow">
                                <div class="text-center mb-0">
                                    <h5 class="fw-bold mb-1">Welcome Adrian</h5>
                                    <p class="mb-0">17 Apr 2025</p>
                                </div>
                            </div>
                            <div class="index-profile-links">
                                <a href="{{url('index')}}" class="dashboard-toggle">Admin Dashboard</a>
                                <a href="{{url('employee-dashboard')}}" class="dashboard-toggle active">Employee Dashboard</a>
                            </div>
                        </div>
                    </div>
                    <div class="card">
                        <div class="card-header d-flex align-items-center justify-content-between flex-wrap row-gap-2">
                            <h6 class="mb-0 fw-bold">Team Leads</h6>
                            <a href="{{url('manage-team-lead')}}" class="btn btn-sm btn-outline-white">Manage Team</a>
                        </div>
                        <div class="card-body">
                            <div class="table-responsive">
                                <table class="table table-nowrap border">
                                    <thead>
                                        <tr>
                                            <th>Team Lead</th>
                                            <th>Team</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm">
                                                        <img src="{{URL::asset('build/img/managers/manager-01.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Braun Kelton</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span class="badge badge-soft-secondary">Design</span></td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm">
                                                        <img src="{{URL::asset('build/img/managers/manager-02.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Sarah Michelle</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span class="badge badge-soft-primary">IOS</span></td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm">
                                                        <img src="{{URL::asset('build/img/managers/manager-03.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Daniel Patrick</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span class="badge badge-soft-success">Android</span></td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm">
                                                        <img src="{{URL::asset('build/img/managers/manager-04.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Emily Lauren</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span class="badge badge-soft-danger">Testing</span></td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm">
                                                        <img src="{{URL::asset('build/img/managers/manager-06.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Jessica Renee</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span class="badge badge-soft-info">PHP</span></td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm">
                                                        <img src="{{URL::asset('build/img/managers/manager-07.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Michael Johnson</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span class="badge badge-soft-success">UI/UX</span></td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm">
                                                        <img src="{{URL::asset('build/img/managers/manager-08.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Abigail Harper</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span class="badge badge-soft-orange">HTML</span></td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm">
                                                        <img src="{{URL::asset('build/img/managers/manager-09.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Madison Andrew</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span class="badge badge-soft-success">UI/UX</span></td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <a href="{{url('employee-details')}}" class="avatar avatar-sm">
                                                        <img src="{{URL::asset('build/img/managers/manager-10.jpg')}}" alt="img">
                                                    </a>
                                                    <div class="ms-2">
                                                        <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Victoria Celestie</a></h6>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span class="badge badge-soft-orange">HTML</span></td>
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

@endsection