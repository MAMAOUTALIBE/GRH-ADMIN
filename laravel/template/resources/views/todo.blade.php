<?php $page = 'todo'; ?>
@extends('layout.mainlayout')
@section('content')

    <!-- ========================
        Start Page Content
    ========================= -->

    <div class="page-wrapper">
        
        <!-- Start Content -->
        <div class="content">                

            <!-- Page Header -->
            <div class="d-flex align-items-sm-center flex-sm-row flex-column gap-2 pb-3">
                <div class="flex-grow-1">
                    <h5 class="fw-bold mb-0">Todo</h5>
                </div>
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                        <li class="breadcrumb-item d-flex align-items-center"><a href="{{url('index')}}"><i class="ti ti-home me-1"></i>Home</a></li>
                        <li class="breadcrumb-item d-flex align-items-center"><a href="javascript:void(0);">Applications</a></li>
                        <li class="breadcrumb-item active" aria-current="page">Todo</li>
                    </ol>
                </nav>
            </div>
            <!-- End Page Header -->
            
            <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                <a href="#" class="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#add_todo"><i class="ti ti-circle-plus me-1"></i>Create New</a>
                <ul class="d-flex align-items-center flex-shrink-0 list-unstyled mb-0">
                    <li>
                        <a href="{{url('todo')}}" class="btn btn-icon btn-sm bg-primary text-white active me-2"><i class="ti ti-layout-grid"></i></a>
                    </li>
                    <li>
                        <a href="{{url('todo-list')}}" class="btn btn-icon btn-outline-white btn-sm text-dark me-2"><i class="ti ti-list-tree"></i></a>
                    </li>
                </ul>
            </div>

            <div class="card shadow-none mb-0">
                <div class="card-body">

                    <!-- start row -->
                    <div class="row gy-3 mb-3">

                        <div class="col-sm-4">
                            <div class="d-flex align-items-center">
                                <h6 class="fs-16 mb-0">Total Todo</h6>
                                <span class="badge badge-dark rounded-pill badge-xs ms-2">+1</span>
                            </div>
                        </div> <!-- end col -->

                        <div class="col-sm-8">
                            <div class="d-flex align-items-center justify-content-end">
                                <p class="mb-0 me-2 pe-2 border-end fs-14">Total Task : <span class="text-dark"> 55 </span></p>
                                <p class="mb-0 me-2 pe-2 border-end fs-14">Pending : <span class="text-dark"> 15 </span></p>
                                <p class="mb-0 fs-14">Completed : <span class="text-dark"> 40 </span></p>
                            </div>
                        </div> <!-- end col -->

                    </div>
                    <!-- end row -->

                    <div class="border-bottom mb-3">

                        <!-- start row -->
                        <div class="row">

                            <div class="col-lg-12">
                                <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                                    <div class="input-group input-group-flat w-auto">
                                        <span class="input-group-text">
                                            <i class="ti ti-calendar"></i>
                                        </span>
                                        <input type="text" class="form-control form-control-sm" placeholder="Due Date"  data-provider="flatpickr" data-date-format="d-m-Y">                                            
                                    </div>

                                    <div class="d-flex align-items-center flex-wrap gap-2">
                                        <div class="dropdown">
                                            <a href="javascript:void(0);" class="dropdown-toggle btn btn-sm fs-14 border bg-white rounded text-dark d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                                All Tags
                                            </a>
                                            <ul class="dropdown-menu  dropdown-menu-end">
                                                <li>
                                                    <a href="javascript:void(0);" class="dropdown-item rounded-1">All Tags</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);" class="dropdown-item rounded-1">Internal</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);" class="dropdown-item rounded-1">Projects</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);" class="dropdown-item rounded-1">Meetings</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);" class="dropdown-item rounded-1">Reminder</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);" class="dropdown-item rounded-1">Research</a>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="dropdown">
                                            <a href="javascript:void(0);" class="dropdown-toggle btn btn-sm fs-14 border bg-white rounded text-dark d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                            <span  class="text-body me-1"> Sort By : </span>  Recent
                                            </a>
                                            <ul class="dropdown-menu  dropdown-menu-end">
                                                <li>
                                                    <a href="javascript:void(0);" class="dropdown-item rounded-1">Recently Added</a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);" class="dropdown-item rounded-1">Ascending</a>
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
                            </div> <!-- end col -->

                        </div>
                        <!-- end row -->

                    </div>
                    
                    <div class="accordion  accordion-arrow-none" id="accordionExample">

                        <!-- Accordion Start -->
                        <div class="accordion-item mb-3 border-0 border-bottom pb-2">

                            <!-- start row -->
                            <div class="row align-items-center mb-2 row-gap-3">

                                <div class="col-lg-4 col-sm-6">
                                    <div class="accordion-header cursor-pointer" id="headingTwo">
                                        <div class="accordion-button bg-transparent shadow-none p-0" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-controls="collapseTwo">
                                            <div class="d-flex align-items-center w-100">
                                                <div class="me-2">
                                                    <a href="javascript:void(0);">
                                                        <span><i class="ti ti-chevron-down"></i></span>
                                                    </a>
                                                </div>
                                                <div class="d-flex align-items-center">
                                                    <span><i class="ti ti-square-rounded text-purple me-2"></i></span>
                                                    <h5 class="fw-semibold mb-0">High</h5>
                                                    <span class="badge bg-light text-dark rounded-pill ms-2">15</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div> <!-- end col -->

                                <div class="col-lg-8 col-sm-6">
                                    <div class="d-flex align-items-center justify-content-sm-end">
                                        <a href="#" class="btn btn-light btn-sm">See All<i class="ti ti-arrow-right ms-2"></i></a>
                                    </div>
                                </div> <!-- end col -->

                            </div>
                            <!-- end row -->

                            <div id="collapseTwo" class="accordion-collapse collapse show" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                                <div class="accordion-body p-0">
                                    <div class="list-group list-group-flush">
                                        <div class="list-group-item list-item-hover border rounded mb-2 p-3">

                                            <!-- start row -->
                                            <div class="row align-items-center row-gap-3">

                                                <div class="col-lg-6 col-md-7">
                                                    <div class="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                                        <span class="me-2 d-flex align-items-center"><i class="ti ti-grid-dots text-dark"></i></span>
                                                        <div class="form-check form-check-md me-2">
                                                            <input class="form-check-input" type="checkbox">
                                                        </div>
                                                        <span class="me-2 d-flex align-items-center rating-select"><i class="ti ti-star-filled filled"></i></span>
                                                        <div class="strike-info">
                                                            <h4 class="fs-14 mb-0">Finalize project proposal</h4>
                                                        </div>
                                                        <span class="badge badge-soft-info ms-2 d-inline-flex align-items-center p-1"><i class="ti ti-calendar me-1"></i>15 Jan 2025</span>
                                                    </div>
                                                </div> <!-- end col -->

                                                <div class="col-lg-6 col-md-5">
                                                    <div class="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                                        <span class="badge badge-success bg-success me-2">Projects</span>
                                                        <span class="badge badge-soft-danger d-inline-flex align-items-center me-2"><i class="fas fa-circle fs-6 me-1"></i>Onhold</span>
                                                        <div class="d-flex align-items-center">
                                                            <div class="avatar-list-stacked avatar-group-sm">
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-01.jpg')}}" alt="img">
                                                                </span>
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-02.jpg')}}" alt="img">
                                                                </span>
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-03.jpg')}}" alt="img">
                                                                </span>
                                                            </div>
                                                            <div class="dropdown ms-2">
                                                                <a href="javascript:void(0);" class="d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                                                    <i class="ti ti-dots-vertical"></i>
                                                                </a>
                                                                <ul class="dropdown-menu dropdown-menu-end">
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#edit_todo"><i class="ti ti-edit me-2"></i>Edit</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash me-2"></i>Delete</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#view_todo"><i class="ti ti-eye me-2"></i>View</a>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div> <!-- end col -->

                                            </div>
                                            <!-- end row -->

                                        </div>
                                        <div class="list-group-item list-item-hover border rounded mb-2 p-3">

                                            <!-- start row -->
                                            <div class="row align-items-center row-gap-3">

                                                <div class="col-lg-6 col-md-7">
                                                    <div class="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                                        <span class="me-2 d-flex align-items-center"><i class="ti ti-grid-dots text-dark"></i></span>
                                                        <div class="form-check form-check-md me-2">
                                                            <input class="form-check-input" type="checkbox">
                                                        </div>
                                                        <span class="me-2 rating-select d-flex align-items-center"><i class="ti ti-star"></i></span>
                                                        <div class="strike-info">
                                                            <h4 class="fs-14 mb-0">Submit to supervisor by EOD</h4>
                                                        </div>
                                                        <span class="badge badge-soft-info ms-2 d-inline-flex align-items-center p-1"><i class="ti ti-calendar me-1"></i>25 May 2024</span>
                                                    </div>
                                                </div> <!-- end col -->

                                                <div class="col-lg-6 col-md-5">
                                                    <div class="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                                        <span class="badge bg-danger me-2">Internal</span>
                                                        <span class="badge badge-soft-secondary d-flex align-items-center me-2"><i class="fas fa-circle fs-6 me-1"></i>Inprogress</span>
                                                        <div class="d-flex align-items-center">
                                                            <div class="avatar-list-stacked avatar-group-sm">
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-01.jpg')}}" alt="img">
                                                                </span>
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-02.jpg')}}" alt="img">
                                                                </span>
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-03.jpg')}}" alt="img">
                                                                </span>
                                                            </div>
                                                            <div class="dropdown ms-2">
                                                                <a href="javascript:void(0);" class="d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                                                    <i class="ti ti-dots-vertical"></i>
                                                                </a>
                                                                <ul class="dropdown-menu dropdown-menu-end">
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#edit_todo"><i class="ti ti-edit me-2"></i>Edit</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash me-2"></i>Delete</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#view_todo"><i class="ti ti-eye me-2"></i>View</a>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div> <!-- end col -->

                                            </div>
                                            <!-- end row -->

                                        </div>
                                        <div class="list-group-item list-item-hover border rounded mb-2 p-3">

                                            <!-- start row -->
                                            <div class="row align-items-center row-gap-3">

                                                <div class="col-lg-6 col-md-7">
                                                    <div class="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3 todo-strike-content">
                                                        <span class="me-2 d-flex align-items-center"><i class="ti ti-grid-dots text-dark"></i></span>
                                                        <div class="form-check form-check-md me-2">
                                                            <input class="form-check-input" type="checkbox" checked>
                                                        </div>
                                                        <span class="me-2 rating-select d-flex align-items-center"><i class="ti ti-star"></i></span>
                                                        <div class="strike-info">
                                                            <h4 class="fs-14 mb-0">Prepare presentation slides</h4>
                                                        </div>
                                                        <span class="badge badge-soft-info ms-2 d-inline-flex align-items-center p-1"><i class="ti ti-calendar me-1"></i>15 Jan 2025</span>
                                                    </div>
                                                </div> <!-- end col -->

                                                <div class="col-lg-6 col-md-5">
                                                    <div class="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                                        <span class="badge bg-info me-2">Reminder</span>
                                                        <span class="badge badge-soft-info d-flex align-items-center me-2"><i class="fas fa-circle fs-6 me-1"></i>Pending</span>
                                                        <div class="d-flex align-items-center">
                                                            <div class="avatar-list-stacked avatar-group-sm">
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-01.jpg')}}" alt="img">
                                                                </span>
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-02.jpg')}}" alt="img">
                                                                </span>
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-03.jpg')}}" alt="img">
                                                                </span>
                                                            </div>
                                                            <div class="dropdown ms-2">
                                                                <a href="javascript:void(0);" class="d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                                                    <i class="ti ti-dots-vertical"></i>
                                                                </a>
                                                                <ul class="dropdown-menu dropdown-menu-end">
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#edit_todo"><i class="ti ti-edit me-2"></i>Edit</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash me-2"></i>Delete</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#view_todo"><i class="ti ti-eye me-2"></i>View</a>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div> <!-- end col -->

                                            </div>
                                            <!-- end row -->

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Accordion End -->

                        <!-- Accordion Start -->
                        <div class="accordion-item mb-3 border-0 border-bottom pb-2">

                            <!-- start row -->
                            <div class="row align-items-center mb-2 row-gap-3">

                                <div class="col-lg-4 col-sm-6">
                                    <div class="accordion-header cursor-pointer" id="headingThree">
                                        <div class="accordion-button bg-transparent shadow-none p-0" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-controls="collapseThree">
                                            <div class="d-flex align-items-center w-100">
                                                <div class="me-2">
                                                    <a href="javascript:void(0);">
                                                        <span><i class="ti ti-chevron-down"></i></span>
                                                    </a>
                                                </div>
                                                <div class="d-flex align-items-center">
                                                    <span><i class="ti ti-square-rounded text-warning me-2"></i></span>
                                                    <h5 class="fw-semibold mb-0">Medium</h5>
                                                    <span class="badge bg-light text-dark rounded-pill ms-2">05</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div> <!-- end col -->

                                <div class="col-lg-8 col-sm-6">
                                    <div class="d-flex align-items-center justify-content-sm-end">
                                        <a href="#" class="btn btn-light btn-sm">See All<i class="ti ti-arrow-right ms-2"></i></a>
                                    </div>
                                </div> <!-- end col -->

                            </div>
                            <!-- end row -->

                            <div id="collapseThree" class="accordion-collapse collapse show" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                                <div class="accordion-body p-0">
                                    <div class="list-group list-group-flush">
                                        <div class="list-group-item list-item-hover border rounded mb-2 p-3">

                                            <!-- start row -->
                                            <div class="row align-items-center row-gap-3">

                                                <div class="col-lg-6 col-md-7">
                                                    <div class="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                                        <span class="me-2 d-flex align-items-center"><i class="ti ti-grid-dots text-dark"></i></span>
                                                        <div class="form-check form-check-md me-2">
                                                            <input class="form-check-input" type="checkbox">
                                                        </div>
                                                        <span class="me-2 rating-select d-flex align-items-center"><i class="ti ti-star"></i></span>
                                                        <div class="strike-info">
                                                            <h4 class="fs-14 mb-0">Check and respond to emails</h4>
                                                        </div>
                                                        <span class="badge badge-soft-info ms-2 d-inline-flex align-items-center p-1"><i class="ti ti-calendar me-1"></i>Tomorrow</span>
                                                    </div>
                                                </div> <!-- end col -->

                                                <div class="col-lg-6 col-md-5">
                                                    <div class="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                                        <span class="badge bg-info me-2">Reminder</span>
                                                        <span class="badge badge-soft-success d-inline-flex align-items-center me-2"><i class="fas fa-circle fs-6 me-1"></i>Completed</span>
                                                        <div class="d-flex align-items-center">
                                                            <div class="avatar-list-stacked avatar-group-sm">
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-01.jpg')}}" alt="img">
                                                                </span>
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-02.jpg')}}" alt="img">
                                                                </span>
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-03.jpg')}}" alt="img">
                                                                </span>
                                                            </div>
                                                            <div class="dropdown ms-2">
                                                                <a href="javascript:void(0);" class="d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                                                    <i class="ti ti-dots-vertical"></i>
                                                                </a>
                                                                <ul class="dropdown-menu dropdown-menu-end">
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#edit_todo"><i class="ti ti-edit me-2"></i>Edit</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash me-2"></i>Delete</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#view_todo"><i class="ti ti-eye me-2"></i>View</a>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div> <!-- end col -->

                                            </div>
                                            <!-- end row -->

                                        </div>

                                        <div class="list-group-item list-item-hover border rounded mb-2 p-3">

                                            <!-- start row -->
                                            <div class="row align-items-center row-gap-3">

                                                <div class="col-lg-6 col-md-7">
                                                    <div class="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                                        <span class="me-2 d-flex align-items-center"><i class="ti ti-grid-dots text-dark"></i></span>
                                                        <div class="form-check form-check-md me-2">
                                                            <input class="form-check-input" type="checkbox">
                                                        </div>
                                                        <span class="me-2 rating-select d-flex align-items-center"><i class="ti ti-star"></i></span>
                                                        <div class="strike-info">
                                                            <h4 class="fs-14 mb-0">Coordinate with department head on progress</h4>
                                                        </div>
                                                        <span class="badge badge-soft-info ms-2 d-inline-flex align-items-center p-1"><i class="ti ti-calendar me-1"></i>25 May 2024</span>
                                                    </div>
                                                </div> <!-- end col -->

                                                <div class="col-lg-6 col-md-5">
                                                    <div class="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                                        <span class="badge bg-danger me-2">Internal</span>
                                                        <span class="badge badge-soft-secondary d-flex align-items-center me-2"><i class="fas fa-circle fs-6 me-1"></i>Inprogress</span>
                                                        <div class="d-flex align-items-center">
                                                            <div class="avatar-list-stacked avatar-group-sm">
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-06.jpg')}}" alt="img">
                                                                </span>
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-09.jpg')}}" alt="img">
                                                                </span>
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-02.jpg')}}" alt="img">
                                                                </span>
                                                            </div>
                                                            <div class="dropdown ms-2">
                                                                <a href="javascript:void(0);" class="d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                                                    <i class="ti ti-dots-vertical"></i>
                                                                </a>
                                                                <ul class="dropdown-menu dropdown-menu-end">
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#edit_todo"><i class="ti ti-edit me-2"></i>Edit</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash me-2"></i>Delete</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#view_todo"><i class="ti ti-eye me-2"></i>View</a>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div> <!-- end col -->

                                            </div>
                                            <!-- end row -->

                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Accordion End -->

                        <!-- Accordion Start -->
                        <div class="accordion-item border-0 pb-2">

                            <!-- start row -->
                            <div class="row align-items-center mb-2 row-gap-3">

                                <div class="col-lg-4 col-sm-6">
                                    <div class="accordion-header cursor-pointer" id="headingFour">
                                        <div class="accordion-button bg-transparent shadow-none p-0" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-controls="collapseFour">
                                            <div class="d-flex align-items-center w-100">
                                                <div class="me-2">
                                                    <a href="javascript:void(0);">
                                                        <span><i class="ti ti-chevron-down"></i></span>
                                                    </a>
                                                </div>
                                                <div class="d-flex align-items-center">
                                                    <span><i class="ti ti-square-rounded text-success me-2"></i></span>
                                                    <h5 class="fw-semibold mb-0">Low</h5>
                                                    <span class="badge bg-light text-dark rounded-pill ms-2">24</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div> <!-- end col -->

                                <div class="col-lg-8 col-sm-6">
                                    <div class="d-flex align-items-center justify-content-sm-end">
                                        <a href="#" class="btn btn-light btn-sm">See All<i class="ti ti-arrow-right ms-2"></i></a>
                                    </div>
                                </div> <!-- end col -->
                            </div>
                            <!-- end row -->

                            <div id="collapseFour" class="accordion-collapse collapse show" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
                                <div class="accordion-body p-0">
                                    <div class="list-group list-group-flush">
                                        <div class="list-group-item list-item-hover border rounded mb-2 p-3">

                                            <!-- start row -->
                                            <div class="row align-items-center row-gap-3">

                                                <div class="col-lg-6 col-md-7">
                                                    <div class="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                                        <span class="me-2 d-flex align-items-center"><i class="ti ti-grid-dots text-dark"></i></span>
                                                        <div class="form-check form-check-md me-2">
                                                            <input class="form-check-input" type="checkbox">
                                                        </div>
                                                        <span class="me-2 rating-select d-flex align-items-center"><i class="ti ti-star"></i></span>
                                                        <div class="strike-info">
                                                            <h4 class="fs-14 mb-0">Plan tasks for the next day</h4>
                                                        </div>
                                                        <span class="badge badge-soft-info ms-2 d-inline-flex align-items-center p-1"><i class="ti ti-calendar me-1"></i>Today</span>
                                                    </div>
                                                </div> <!-- end col -->

                                                <div class="col-lg-6 col-md-5">
                                                    <div class="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                                        <span class="badge bg-info me-2">Social</span>
                                                        <span class="badge badge-soft-info d-flex align-items-center me-2"><i class="fas fa-circle fs-6 me-1"></i>Pending</span>
                                                        <div class="d-flex align-items-center">
                                                            <div class="avatar-list-stacked avatar-group-sm">
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-01.jpg')}}" alt="img">
                                                                </span>
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-02.jpg')}}" alt="img">
                                                                </span>
                                                                <span class="avatar avatar-rounded">
                                                                    <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-03.jpg')}}" alt="img">
                                                                </span>
                                                            </div>
                                                            <div class="dropdown ms-2">
                                                                <a href="javascript:void(0);" class="d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                                                    <i class="ti ti-dots-vertical"></i>
                                                                </a>
                                                                <ul class="dropdown-menu dropdown-menu-end">
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#edit_todo"><i class="ti ti-edit me-2"></i>Edit</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash me-2"></i>Delete</a>
                                                                    </li>
                                                                    <li>
                                                                        <a href="javascript:void(0);" class="dropdown-item rounded-1" data-bs-toggle="modal" data-bs-target="#view_todo"><i class="ti ti-eye me-2"></i>View</a>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div> <!-- end col -->

                                            </div>
                                            <!-- end row -->

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Accordion End -->

                    </div>

                    <div class="text-center">
                        <a href="#" class="btn btn-primary btn-sm"><i class="ti ti-loader me-2"></i>Load More</a>
                    </div>
                </div><!-- end card body -->
            </div><!-- end card -->
                            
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

    <!-- Add Todo -->
    <div class="modal fade" id="add_todo">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h6 class="modal-title">Add New Todo</h6>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{url('todo')}}">
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Todo Title</label>
                                    <input type="text" class="form-control">
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="mb-3">
                                    <label class="form-label">Tag</label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option>Internal</option>
                                        <option>Projects</option>
                                        <option>Meetings</option>
                                        <option>Reminder</option>
                                    </select>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="mb-3">
                                    <label class="form-label">Priority</label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option>Medium</option>
                                        <option>High</option>
                                        <option>Low</option>
                                    </select>
                                </div>
                            </div>
                            <div class="col-lg-12">
                                <div class="mb-3">
                                    <label class="form-label">Descriptions</label>
                                    <div class="snow-editor"></div>
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Add Assignee</label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option>Sophie</option>
                                        <option>Cameron</option>
                                        <option>Doris</option>
                                        <option>Rufana</option>
                                    </select>
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="mb-0">
                                    <label class="form-label">Status</label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option>Completed</option>
                                        <option>Pending</option>
                                        <option>Onhold</option>
                                        <option>Inprogress</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-light me-2" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary">Add New Todo</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    <!-- Add Todo end -->

    <!-- Edit Todo -->
    <div class="modal fade" id="edit_todo">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h6 class="modal-title">Edit Todo</h6>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close">
                        <i class="ti ti-x"></i>
                    </button>
                </div>
                <form action="{{url('todo')}}">
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Todo Title</label>
                                    <input type="text" class="form-control" value="Update calendar and schedule">
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="mb-3">
                                    <label class="form-label">Tag</label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option selected>Internal</option>
                                        <option>Projects</option>
                                        <option>Meetings</option>
                                        <option>Reminder</option>
                                    </select>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="mb-3">
                                    <label class="form-label">Priority</label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option>High</option>
                                        <option selected>Medium</option>
                                        <option>Low</option>
                                    </select>
                                </div>
                            </div>
                            <div class="col-lg-12">
                                <div class="mb-3">
                                    <label class="form-label">Descriptions</label>
                                    <div class="snow-editor"></div>
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Add Assignee</label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option selected>Sophie</option>
                                        <option>Cameron</option>
                                        <option>Doris</option>
                                        <option>Rufana</option>
                                    </select>
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="mb-0">
                                    <label class="form-label">Status</label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option selected>Completed</option>
                                        <option>Pending</option>
                                        <option>Onhold</option>
                                        <option>Inprogress</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-light me-2" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary">Submit</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    <!-- Edit Todo end -->

    <!-- Todo Details -->
    <div class="modal fade" id="view_todo">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h4 class="modal-title me-1">Plan tasks for the next day</h4>
                    <span class="badge bg-danger d-inline-flex align-items-center p-1 me-1"><i class="ti ti-square me-1"></i>Urgent</span>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <div class="modal-body">
                    <h5 class="mb-2">Task Details</h5>
                    <div class="border rounded mb-3 p-2">
                        <div class="row row-gap-3">
                            <div class="col-md-4">
                                <div class="text-center">
                                    <span class="d-block mb-1">Created On</span>
                                    <p class="text-dark mb-0">22 July 2025</p>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="text-center">
                                    <span class="d-block mb-1">Due Date</span>
                                    <p class="text-dark mb-0">22 July 2025</p>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="text-center">
                                    <span class="d-block mb-1">Status</span>
                                    <span class="badge badge-soft-success d-inline-flex align-items-center">
                                        <i class="fas fa-circle fs-6 me-1"></i>Completed
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="mb-3">
                        <h5 class="mb-2">Description</h5>
                        <p>Hiking is a long, vigorous walk, usually on trails or footpaths in the countryside. Walking for pleasure developed in Europe during the eighteenth century. Religious pilgrimages have existed much longer but they involve walking
                            long distances for a spiritual purpose associated with specific religions and also we achieve inner peace while we hike at a local park.
                        </p>
                    </div>
                    <div class="mb-3">
                        <h5 class="mb-2">Tags</h5>
                        <div class="d-flex align-items-center">
                            <span class="badge bg-danger me-2">Internal</span>
                            <span class="badge bg-success me-2">Projects</span>
                            <span class="badge bg-secondary">Reminder</span>
                        </div>
                    </div>
                    <div>
                        <h5 class="mb-2">Assignee</h5>
                        <div class="avatar-list-stacked avatar-group-sm">
                            <span class="avatar avatar-rounded">
                                <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-01.jpg')}}" alt="img">
                            </span>
                            <span class="avatar avatar-rounded">
                                <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-02.jpg')}}" alt="img">
                            </span>
                            <span class="avatar avatar-rounded">
                                <img class="border border-white" src="{{URL::asset('build/img/profiles/avatar-03.jpg')}}" alt="img">
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- Todo Details end -->

    <!-- Start Modal  -->
    <div class="modal fade" id="delete_modal">
        <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content">
                <div class="modal-body text-center">
                    <div class="mb-3">
                        <span class="avatar bg-danger"><i class="ti ti-trash fs-24"></i></span>
                    </div>
                    <h6 class="fs-16 mb-1">Delete Confirmation</h6>
                    <p class="mb-3">Are you sure want to delete?</p>
                    <div class="d-flex justify-content-center">
                        <a href="javascript:void(0);" class="btn btn-light me-3" data-bs-dismiss="modal">Cancel</a>
                        <a href="{{url('todo')}}" class="btn btn-danger">Yes, Delete</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Modal  -->

@endsection