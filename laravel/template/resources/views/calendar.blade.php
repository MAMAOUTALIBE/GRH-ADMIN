<?php $page = 'calendar'; ?>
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
                    <h5 class="fw-bold">Calendar</h5>
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                            <li class="breadcrumb-item d-flex align-items-center"><a href="{{url('index')}}"><i class="ti ti-home me-1"></i>Home</a></li>
                            <li class="breadcrumb-item active" aria-current="page">Calendar</li>
                        </ol>
                    </nav>
                </div>
                <a href="#" data-bs-toggle="modal" data-bs-target="#add_event" class="btn btn-primary">
                    <i class="ti ti-circle-plus me-1"></i>New Event
                </a>
            </div>
            <!-- End Page Header -->

            <div class="row">
                <div class="col-lg-3">
                    <div class="card">
                        <div class="card-body">
                            <h6 class="mb-3 fw-bold">Drag & Drop Event</h6>
                            <div class="border rounded px-3 py-2 mb-3">
                                <p class="text-dark d-inline-flex align-items-center mb-0"><i class="ti ti-point-filled text-success me-1"></i>Holiday</p>
                            </div>
                            <div class="border rounded px-3 py-2 mb-3">
                                <p class="text-dark d-inline-flex align-items-center mb-0"><i class="ti ti-point-filled text-secondary me-1"></i>Interview</p>
                            </div>
                            <div class="border rounded px-3 py-2 mb-3">
                                <p class="text-dark d-inline-flex align-items-center mb-0"><i class="ti ti-point-filled text-danger me-1"></i>Meeting</p>
                            </div>
                            <div class="border rounded px-3 py-2 mb-3">
                                <p class="text-dark d-inline-flex align-items-center mb-0"><i class="ti ti-point-filled text-info me-1"></i>Training</p>
                            </div>
                            <div class="form-check mb-3">
                                <input type="checkbox" class="form-check-input" id="customCheck1">
                                <label class="form-check-label fw-medium fs-14" for="customCheck1">Remove after drop</label>
                            </div>
                            <a href="#" class="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#add_category"><i class="ti ti-circle-plus me-1"></i>New Category</a>
                        </div>
                    </div>
                </div>
                <div class="col-lg-9">

                    <div class="card mb-0">
                        <div class="card-body">
                            <div id="calendar"></div>
                        </div>
                    </div>

                </div>
            </div>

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

    <!-- Add New Event Start -->
    <div class="modal fade" id="add_event">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h6 class="mb-0">Add New Event</h6>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{url('calendar')}}">
                    <div class="modal-body">

                        <!-- start row -->
                        <div class="row">
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Event Name <span class="text-danger">*</span></label>
                                    <input type="text" class="form-control">
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Event Date <span class="text-danger">*</span></label>
                                    <div class="input-group w-auto input-group-flat">
                                        <input type="text" class="form-control" data-provider="flatpickr" data-date-format="d M, Y" placeholder="dd/mm/yyyy">
                                        <span class="input-group-text">
                                            <i class="ti ti-calendar"></i>
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div class="col-12">
                                <div>
                                    <label class="form-label">Event Category <span class="text-danger">*</span></label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option>Holiday</option>
                                        <option>Interview</option>
                                        <option>Meeting</option>
                                        <option>Training</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <!-- end row -->
                            
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-md btn-light me-2" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-md btn-primary">Add Event</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    <!-- Add New Event End -->

    <div class="modal fade" id="add_category">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h6 class="mb-0">Add New Category</h6>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form action="{{url('calendar')}}">
                    <div class="modal-body">

                        <!-- start row -->
                        <div class="row">
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Category Name <span class="text-danger">*</span></label>
                                    <input type="text" class="form-control">
                                </div>
                            </div>
                            <div class="col-12">
                                <div>
                                    <label class="form-label">Category Color <span class="text-danger">*</span></label>
                                    <select class="select">
                                        <option>Select</option>
                                        <option>Green</option>
                                        <option>Yellow</option>
                                        <option>Red</option>
                                        <option>Blue</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <!-- end row -->
                            
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-md btn-light me-2" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-md btn-primary">Add Category</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Start Event -->
    <div class="modal fade" id="event_modal">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header bg-dark modal-bg">
                    <div class="modal-title text-white"><span id="eventTitle"></span></div>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <div class="modal-body">
                    <p class="d-flex align-items-center fw-medium text-black mb-3"><i class="ti ti-calendar-check text-default me-2"></i>26 Jul,2024 to 31 Jul,2024</p>
                    <p class="d-flex align-items-center fw-medium text-black mb-3"><i class="ti ti-calendar-check text-default me-2"></i>11:00 AM to 12:15 PM</p>
                    <p class="d-flex align-items-center fw-medium text-black mb-3"><i class="ti ti-map-pin-bolt text-default me-2"></i>Las Vegas, US</p>
                    <p class="d-flex align-items-center fw-medium text-black mb-0"><i class="ti ti-calendar-check text-default me-2"></i>A recurring or repeating event is simply any event that you will occur more than once on your calendar.</p>
                </div>
            </div>
        </div>
    </div>
    <!-- End Event -->

@endsection