<?php $page = 'report-calendar'; ?>
@extends('layout.mainlayout')
@section('content')
    <div class="page-wrapper">

        <!-- Start Content -->
        <div class="content content-two">

            <!-- Page Header -->
            <div class="d-flex align-items-sm-center flex-sm-row flex-column gap-2 pb-3">
                <div class="flex-grow-1">
                    <h5 class="fw-bold">Calendar</h5>
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                            <li class="breadcrumb-item d-flex align-items-center"><a href="{{ url('index') }}"><i
                                        class="ti ti-home me-1"></i>Home</a></li>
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
                                <p class="text-dark d-inline-flex align-items-center mb-0"><i
                                        class="ti ti-point-filled text-success me-1"></i>Holiday</p>
                            </div>
                            <div class="border rounded px-3 py-2 mb-3">
                                <p class="text-dark d-inline-flex align-items-center mb-0"><i
                                        class="ti ti-point-filled text-secondary me-1"></i>Interview</p>
                            </div>
                            <div class="border rounded px-3 py-2 mb-3">
                                <p class="text-dark d-inline-flex align-items-center mb-0"><i
                                        class="ti ti-point-filled text-danger me-1"></i>Meeting</p>
                            </div>
                            <div class="border rounded px-3 py-2 mb-3">
                                <p class="text-dark d-inline-flex align-items-center mb-0"><i
                                        class="ti ti-point-filled text-info me-1"></i>Training</p>
                            </div>
                            <div class="form-check mb-3">
                                <input type="checkbox" class="form-check-input" id="customCheck1">
                                <label class="form-check-label fw-medium fs-14" for="customCheck1">Remove after drop</label>
                            </div>
                            <a href="#" class="btn btn-primary w-100" data-bs-toggle="modal"
                                data-bs-target="#add_category"><i class="ti ti-circle-plus me-1"></i>New Category</a>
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

        @component('components.footer')
        @endcomponent

    </div>
@endsection
