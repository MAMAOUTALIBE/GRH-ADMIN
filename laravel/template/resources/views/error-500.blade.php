<?php $page = 'error-500'; ?>
@extends('layout.mainlayout')
@section('content')
    <!-- Start Content -->
    <div class="container-fuild">
        <div class="w-100 overflow-hidden position-relative flex-wrap d-block vh-100 z-1">
            <div class="row justify-content-center align-items-center vh-100 overflow-auto flex-wrap ">
                <div class="col-lg-6">
                    <div class="d-flex flex-column align-items-center justify-content-center">
                        <div class=" mx-auto my-4 text-center">
                            <img src="{{ URL::asset('build/img/logo.svg') }}" class="img-fluid" width="100" alt="Logo">
                        </div>
                        <div class="error-images mb-4">
                            <img src="{{ URL::asset('build/img/auth/error-500.svg') }}" alt="image" width="400"
                                class="img-fluid">
                        </div>
                        <div class="text-center">
                            <h4 class="mb-2 fw-bold">Oops, something went wrong</h4>
                            <p class="fs-14 text-center">Server Error 500. We apologise and are fixing the problem <br>
                                Please try again at a later stage</p>
                            <div class="d-flex justify-content-center pb-3">
                                <a href="{{ url('index') }}" class="btn btn-primary d-flex align-items-center "><i
                                        class="ti ti-arrow-left me-2"></i>Back to Dashboard</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Content -->
@endsection
