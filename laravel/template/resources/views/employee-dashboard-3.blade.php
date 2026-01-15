<?php $page = 'employee-dashboard-3'; ?>
@extends('layout.mainlayout')
@section('content')

    <!-- ========================
        Start Page Content
    ========================= -->
        
    <div class="page-wrapper ms-0">

        <!-- Start Content -->
        <div class="content pb-0">

            <!-- start row -->
            <div class="row">
                <div class="col-lg-3 theiaStickySidebar">
                    <div>
                        <div class="card">
                            <div class="card-body">
                                <nav aria-label="breadcrumb">
                                    <ol class="breadcrumb breadcrumb-divide p-0 mb-2">
                                        <li class="breadcrumb-item d-flex align-items-center fw-medium"><a href="{{url('index')}}">Home</a></li>
                                        <li class="breadcrumb-item active fw-medium" aria-current="page">Dashboard</li>
                                    </ol>
                                </nav>
                                <h5 class="fw-bold mb-0">Employee Dashboard</h5>
                            </div> <!-- end card body -->
                        </div> <!-- end card -->

                        <div class="card">
                            <div class="card-body text-center">
                                <span class="avatar avatar-xxl avatar-rounded mb-2">
                                    <img src="{{URL::asset('build/img/managers/manager-01.jpg')}}" alt="">
                                </span>
                                <h6 class="fw-bold mb-1">Welcome Adrian</h6>
                                <p class="mb-0">17 Apr 2025</p>
                            </div> <!-- end card body -->
                        </div> <!-- end card -->

                        <div class="card vertical-sedebar">
                            <div class="card-body">
                                <div class="row g-0 horizontal-nav">
                                    <div class="col-lg-6">
                                        <a href="{{url('index-3')}}" class="d-flex flex-column align-items-center active p-3">
                                            <i class="ti ti-home fs-20 mb-1"></i>Dashboard
                                        </a>
                                    </div>
                                    <div class="col-lg-6">
                                        <a href="{{url('employees')}}" class="d-flex flex-column align-items-center p-3">
                                            <i class="ti ti-users fs-20 mb-1"></i>Employees
                                        </a>
                                    </div>
                                    <div class="col-lg-6">
                                        <a href="{{url('companies')}}" class="d-flex flex-column align-items-center p-3">
                                            <i class="ti ti-building-community fs-20 mb-1"></i>Companies
                                        </a>
                                    </div>
                                    <div class="col-lg-6">
                                        <a href="{{url('report-calendar')}}" class="d-flex flex-column align-items-center p-3">
                                            <i class="ti ti-calendar fs-20 mb-1"></i>Calendar
                                        </a>
                                    </div>
                                    <div class="col-lg-6">
                                        <a href="{{url('leaves')}}" class="d-flex flex-column align-items-center p-3">
                                            <i class="ti ti-calendar-star fs-20 mb-1"></i>Leaves
                                        </a>
                                    </div>
                                    <div class="col-lg-6">
                                        <a href="{{url('reviews')}}" class="d-flex flex-column align-items-center p-3">
                                            <i class="ti ti-stars fs-20 mb-1"></i>Reviews
                                        </a>
                                    </div>
                                    <div class="col-lg-6">
                                        <a href="{{url('team-report')}}" class="d-flex flex-column align-items-center p-3">
                                            <i class="ti ti-report fs-20 mb-1"></i>Reports
                                        </a>
                                    </div>
                                    <div class="col-lg-6">
                                        <a href="{{url('manage')}}" class="d-flex flex-column align-items-center p-3">
                                            <i class="ti ti-settings-2 fs-20 mb-1"></i>Manage
                                        </a>
                                    </div>
                                    <div class="col-lg-6">
                                        <a href="{{url('settings')}}" class="d-flex flex-column align-items-center p-3">
                                            <i class="ti ti-user-edit fs-20 mb-1"></i>Profile
                                        </a>
                                    </div>
                                    <div class="col-lg-6">
                                        <a href="{{url('settings')}}" class="d-flex flex-column align-items-center p-3">
                                            <i class="ti ti-settings fs-20 mb-1"></i>Settings
                                        </a>
                                    </div>
                                </div>
                            </div> <!-- end card body -->
                        </div> <!-- end card -->

                    </div>
                </div> <!-- end col -->

                <div class="col-lg-9">
                    <div class="card">
                        <div class="card-body">
                            <div class="d-flex align-items-center">
                                <a href="{{url('index-3')}}" class="btn btn-outline-white me-2">Admin Dashboard</a>
                                <a href="{{url('employee-dashboard-3')}}" class="btn btn-primary">Employee Dashboard</a>
                            </div>
                        </div> <!-- end card body -->
                    </div> <!-- end card -->

                    <!-- start row -->
                    <div class="row">

                        <div class="col-md-6">
                            <div class="card">
                                <div class="card-header d-flex align-items-center justify-content-between">
                                    <h6 class="fw-bold mb-0">Permission</h6>
                                    <a href="{{url('leaves')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-calendar-share"></i></a>
                                </div> <!-- end card header -->
                                <div class="card-body">
                                    <div class="row g-0">
                                        <div class="col-6">
                                            <div class="text-center border-end">
                                                <span class="badge bg-light text-dark border fs-13 fw-medium mb-2">09.00 Hrs</span>
                                                <p class="mb-0 text-dark">Approved Hours</p>
                                            </div>
                                        </div>
                                        <div class="col-6">
                                            <div class="text-center">
                                                <span class="badge bg-light text-dark border fs-13 fw-medium mb-2">11.00 Hrs</span>
                                                <p class="mb-0 text-dark">Remaining Hours</p>
                                            </div>
                                        </div>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->
                            
                        </div> <!-- end col -->

                        <div class="col-md-6">
                            <div class="card">
                                <div class="card-header d-flex align-items-center justify-content-between">
                                    <h6 class="fw-bold mb-0">Leaves</h6>
                                    <a href="{{url('leaves')}}" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-calendar-share"></i></a>
                                </div> <!-- end card header -->
                                <div class="card-body">
                                    <div class="row g-0">
                                        <div class="col-6">
                                            <div class="text-center border-end">
                                                <span class="badge bg-light text-dark border fs-13 fw-medium mb-2">4.5 Days</span>
                                                <p class="mb-0 text-dark">Days Taken</p>
                                            </div>
                                        </div>
                                        <div class="col-6">
                                            <div class="text-center">
                                                <span class="badge bg-light text-dark border fs-13 fw-medium mb-2">7.5 Days</span>
                                                <p class="mb-0 text-dark">Days Remaining</p>
                                            </div>
                                        </div>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                        </div> <!-- end col -->

                    </div>
                    <!-- end row -->

                    <!-- start row -->
                    <div class="row">

                        <div class="col-lg-5 d-flex">
                            <div class="card flex-fill">
                                <div class="card-header d-flex align-items-center justify-content-between">
                                    <h6 class="mb-0 fw-bold">Today</h6>
                                    <a href="#" class="btn btn-sm btn-icon btn-outline-white border-0"><i class="ti ti-refresh"></i></a>
                                </div> <!-- end card header -->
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
                                </div> <!-- end card body -->
                            </div> <!-- end card -->
                            
                        </div> <!-- end col -->
                        
                        <div class="col-lg-7 d-flex">
                            <div class="card shadow flex-fill">
                                <div class="card-header d-flex align-items-center justify-content-between">
                                    <h6 class="fw-bold mb-0">Team Leads</h6>
                                    <a href="{{url('manage-team-lead')}}" class="btn btn-sm btn-outline-white">Manage Team</a>
                                </div> <!-- end card header -->
                                <div class="card-body">
                                    <div class="table-responsive">
                                        <table class="table table-nowrap border">
                                            <thead>
                                                <tr>
                                                    <th>Lead Name</th>
                                                    <th>Team</th>
                                                    <th>Email</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>
                                                        <div class="d-flex align-items-center">
                                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                                <img src="{{URL::asset('build/img/employees/employee-03.jpg')}}" alt="img">
                                                            </a>
                                                            <div class="ms-2">
                                                                <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Braun Kelton</a></h6>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td><span class="badge badge-md badge-soft-primary">PHP</span></td>
                                                    <td>braun@example.com</td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div class="d-flex align-items-center">
                                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                                <img src="{{URL::asset('build/img/employees/employee-06.jpg')}}" alt="img">
                                                            </a>
                                                            <div class="ms-2">
                                                                <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Sarah Michelle</a></h6>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td><span class="badge badge-md badge-soft-pink">IOS</span></td>
                                                    <td>sarah@example.com</td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div class="d-flex align-items-center">
                                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                                <img src="{{URL::asset('build/img/managers/manager-07.jpg')}}" alt="img">
                                                            </a>
                                                            <div class="ms-2">
                                                                <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Daniel Patrick</a></h6>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td><span class="badge badge-md badge-soft-orange">HTML</span></td>
                                                    <td>daniel@example.com</td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div class="d-flex align-items-center">
                                                            <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                                                <img src="{{URL::asset('build/img/employees/employee-08.jpg')}}" alt="img">
                                                            </a>
                                                            <div class="ms-2">
                                                                <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Emily Clark</a></h6>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td><span class="badge badge-md badge-soft-success">UI/UX</span></td>
                                                    <td>emily@example.com</td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <div class="d-flex align-items-center">
                                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                                                <img src="{{URL::asset('build/img/managers/manager-05.jpg')}}" alt="img">
                                                            </a>
                                                            <div class="ms-2">
                                                                <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Ryan Christopher</a></h6>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td><span class="badge badge-md badge-soft-info">React</span></td>
                                                    <td>ryan@example.com</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->
                        </div><!-- end col -->
                    </div>
                    <!-- end row -->

                    <!-- start row -->
                    <div class="row">

                        <div class="col-xl-5 d-flex">
                            <div class="card shadow flex-fill">
                                <div class="card-header d-flex align-items-center justify-content-between">
                                    <h6 class="fw-bold mb-0">Recent Activities</h6>
                                    <a href="#" class="btn btn-sm btn-icon btn-outline-white border-0"><i class="ti ti-refresh"></i></a>
                                </div> <!-- end card header -->
                                <div class="card-body">
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div class="d-flex align-items-center">
                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded flex-shrink-0">
                                                <img src="{{URL::asset('build/img/employees/employee-01.jpg')}}" alt="img">
                                            </a>
                                            <div class="ms-2">
                                                <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">John Carter</a></h6>
                                                <p class="fs-13 mb-0 text-truncate">Added New Project HRMS Dashboard</p>
                                            </div>
                                        </div>
                                        <span class="badge badge-soft-primary"><i class="ti ti-clock-hour-3 me-1"></i>06:20 PM</span>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div class="d-flex align-items-center">
                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded flex-shrink-0">
                                                <img src="{{URL::asset('build/img/employees/employee-02.jpg')}}" alt="img">
                                            </a>
                                            <div class="ms-2">
                                                <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">Sophia White</a></h6>
                                                <p class="fs-13 mb-0 text-truncate">Commented on Uploaded Document</p>
                                            </div>
                                        </div>
                                        <span class="badge badge-soft-primary"><i class="ti ti-clock-hour-3 me-1"></i>04:00 PM</span>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div class="d-flex align-items-center">
                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded flex-shrink-0">
                                                <img src="{{URL::asset('build/img/employees/employee-03.jpg')}}" alt="img">
                                            </a>
                                            <div class="ms-2">
                                                <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">Michael Johnson</a></h6>
                                                <p class="fs-13 mb-0 text-truncate">Approved Task Projects</p>
                                            </div>
                                        </div>
                                        <span class="badge badge-soft-primary"><i class="ti ti-clock-hour-3 me-1"></i>02:30 PM</span>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div class="d-flex align-items-center">
                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded flex-shrink-0">
                                                <img src="{{URL::asset('build/img/employees/employee-04.jpg')}}" alt="img">
                                            </a>
                                            <div class="ms-2">
                                                <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">Emily Clark</a></h6>
                                                <p class="fs-13 mb-0 text-truncate">Requesting Access to Module Tickets</p>
                                            </div>
                                        </div>
                                        <span class="badge badge-soft-primary"><i class="ti ti-clock-hour-3 me-1"></i>12:10 PM</span>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div class="d-flex align-items-center">
                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded flex-shrink-0">
                                                <img src="{{URL::asset('build/img/employees/employee-05.jpg')}}" alt="img">
                                            </a>
                                            <div class="ms-2">
                                                <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">David Anderson</a></h6>
                                                <p class="fs-13 mb-0 text-truncate">Downloaded App Reports</p>
                                            </div>
                                        </div>
                                        <span class="badge badge-soft-primary"><i class="ti ti-clock-hour-3 me-1"></i>10:40 AM</span>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="d-flex align-items-center">
                                            <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded flex-shrink-0">
                                                <img src="{{URL::asset('build/img/employees/employee-06.jpg')}}" alt="img">
                                            </a>
                                            <div class="ms-2">
                                                <h6 class="fs-14 mb-1"><a href="{{url('employee-details')}}">Olivia Haris</a></h6>
                                                <p class="fs-13 mb-0 text-truncate">Completed ticket module in HRMS</p>
                                            </div>
                                        </div>
                                        <span class="badge badge-soft-primary"><i class="ti ti-clock-hour-3 me-1"></i>09:50 AM</span>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->
                        </div> <!-- end col -->

                        <div class="col-xl-7 d-flex">
                            <div class="card shadow flex-fill">
                                <div class="card-header d-flex align-items-center justify-content-between">
                                    <h6 class="fw-bold mb-0">Upcoming Leaves</h6>
                                    <a href="{{url('leaves')}}" class="btn btn-sm btn-outline-white">Manage Leave</a>
                                </div> <!-- end card header -->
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
                                                    <td><span class="badge badge-soft-teal">Sick Leave</span></td>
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
                                                    <td><span class="badge badge-soft-info">Casual Leave</span></td>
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
                                                    <td><span class="badge badge-soft-orange">Annual  Leave</span></td>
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
                                                    <td><span class="badge badge-soft-teal">Sick Leave</span></td>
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
                                                    <td><span class="badge badge-soft-info">Casual Leave</span></td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->
                        </div> <!-- end col -->

                    </div>
                    <!-- end row -->

                </div> <!-- end col -->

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