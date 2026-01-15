<?php $page = 'company-details'; ?>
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
                        <h6 class="mb-3 fs-14"><a href="{{ url('companies') }}"><i class="ti ti-arrow-left me-1"></i>Companies</a></h6>


                        <div class="card rounded-0">
                            <div class="card-header d-flex align-items-center justify-content-between">
                                <h6 class="fw-bold mb-0">Basic Details</h6>
                                <a href="#" class="btn p-1 border-0 btn-outline-white"><i class="ti ti-edit"></i></a>
                            </div> <!-- end card header -->
                            <div class="card-body pb-0">

                                <!-- start row -->
                                <div class="row justify-content-center">

                                    <div class="col-lg-4 col-md-6 d-flex">
                                        <div class="card bg-light flex-fill">
                                            <div class="card-body d-flex align-items-center p-2">
                                                <span
                                                    class="d-inline-flex align-items-center justify-content-center border border-dashed p-1 rounded flex-shrink-0 me-2">
                                                    <img src="{{URL::asset('build/img/company/company-12.svg')}}" alt="">
                                                </span>
                                                <div>
                                                    <h6 class="fw-semibold fs-14 mb-1">Nexa Core Solutions</h6>
                                                    <p class="mb-0 text-dark">Suite 12B, Silicon Valley California, United
                                                        States</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div> <!-- end col -->

                                    <div class="col-lg-4 col-md-6 d-flex">
                                        <div class="card bg-light flex-fill">
                                            <div class="card-body p-2">
                                                <p class="mb-1">Register Number <span class="text-dark">: FT0070</span>
                                                </p>
                                                <p class="mb-1">Incorporation Date <span class="text-dark">: 07 May
                                                        2000</span></p>
                                                <p class="mb-0">VAT Number <span class="text-dark">: VAT0070</span></p>
                                            </div>
                                        </div>
                                    </div> <!-- end col -->

                                    <div class="col-lg-4 col-md-6 d-flex">
                                        <div class="card bg-light flex-fill">
                                            <div class="card-body p-2">
                                                <p class="mb-1 text-dark"><i
                                                        class="ti ti-world text-body me-1"></i>nexacoresolutions.com</p>
                                                <p class="mb-1 text-dark"><i
                                                        class="ti ti-mail text-body me-1"></i>contact@nexacore.com</p>
                                                <p class="mb-0 text-dark"><i class="ti ti-phone text-body me-1"></i>+1 56598
                                                    98956</p>
                                            </div>
                                        </div>
                                    </div> <!-- end col -->

                                </div>
                                <!-- end row -->

                            </div> <!-- end card body -->
                        </div> <!-- end card -->

                        <div class="card rounded-0">
                            <div class="card-header d-flex align-items-center justify-content-between">
                                <h6 class="fw-bold mb-0">Policies</h6>
                                <div>
                                    <a href="javascript:void(0);" class="btn btn-primary" data-bs-toggle="modal"
                                        data-bs-target="#add_modal"><i class="ti ti-circle-plus me-1"></i>New Policy</a>
                                </div>
                            </div> <!-- end card header -->
                            <div class="card-body">
                                <div class="table-responsive">
                                    <table class="table table-nowrap border">
                                        <thead class="table-light">
                                            <tr>
                                                <th>Name</th>
                                                <th>Type</th>
                                                <th>Date</th>
                                                <th>Size</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <h6 class="fs-14 mb-0">Leave & Attendance Policy</h6>
                                                </td>
                                                <td><a href="#" class="link-reset"><i
                                                            class="ti ti-file-type-pdf fs-20"></i></a></td>
                                                <td>10 Jan 2025</td>
                                                <td>20 MB</td>
                                                <td>
                                                    <div class="d-inline-flex align-items-center">
                                                        <a href="javascript:void(0);"
                                                            class="btn btn-icon btn-sm btn-outline-white border-0"
                                                            data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                                                class="ti ti-edit"></i></a>
                                                        <a href="javascript:void(0);"
                                                            class="btn btn-icon btn-sm btn-outline-white border-0"
                                                            data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                                class="ti ti-trash"></i></a>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <h6 class="fs-14 mb-0">Dress Code Policy</h6>
                                                </td>
                                                <td><a href="#" class="link-reset"><i
                                                            class="ti ti-file-type-pdf fs-20"></i></a></td>
                                                <td>16 Dec 2024</td>
                                                <td>15 MB</td>
                                                <td>
                                                    <div class="d-inline-flex align-items-center">
                                                        <a href="javascript:void(0);"
                                                            class="btn btn-icon btn-sm btn-outline-white border-0"
                                                            data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                                                class="ti ti-edit"></i></a>
                                                        <a href="javascript:void(0);"
                                                            class="btn btn-icon btn-sm btn-outline-white border-0"
                                                            data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                                class="ti ti-trash"></i></a>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <h6 class="fs-14 mb-0">ID Card Policy</h6>
                                                </td>
                                                <td><a href="#" class="link-reset"><i
                                                            class="ti ti-file-type-pdf fs-20"></i></a></td>
                                                <td>24 Nov 2024</td>
                                                <td>18 MB</td>
                                                <td>
                                                    <div class="d-inline-flex align-items-center">
                                                        <a href="javascript:void(0);"
                                                            class="btn btn-icon btn-sm btn-outline-white border-0"
                                                            data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                                                class="ti ti-edit"></i></a>
                                                        <a href="javascript:void(0);"
                                                            class="btn btn-icon btn-sm btn-outline-white border-0"
                                                            data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                                class="ti ti-trash"></i></a>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <h6 class="fs-14 mb-0">Work From Home Policy</h6>
                                                </td>
                                                <td><a href="#" class="link-reset"><i
                                                            class="ti ti-file-type-pdf fs-20"></i></a></td>
                                                <td>12 Sep 2024</td>
                                                <td>25 MB</td>
                                                <td>
                                                    <div class="d-inline-flex align-items-center">
                                                        <a href="javascript:void(0);"
                                                            class="btn btn-icon btn-sm btn-outline-white border-0"
                                                            data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                                                class="ti ti-edit"></i></a>
                                                        <a href="javascript:void(0);"
                                                            class="btn btn-icon btn-sm btn-outline-white border-0"
                                                            data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                                                class="ti ti-trash"></i></a>
                                                    </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div> <!-- end card body -->
                        </div>
                        <!-- end card -->

                        <div class="card rounded-0 mb-0">
                            <div class="card-header">
                                <h6 class="fw-bold mb-0">Office Details</h6>
                            </div> <!-- end card header -->
                            <div class="card-body pb-0">
                                <div class="office-slider swiper">
                                    <div class="swiper-wrapper">
                                        <div class="card swiper-slide">
                                            <div class="card-body">
                                                <div class="d-flex align-items-center mb-3">
                                                    <span
                                                        class="avatar avatar-lg rounded-circle bg-light border flex-shrink-0 me-2">
                                                        <img src="{{URL::asset('build/img/company/company-13.svg')}}" class="w-auto h-auto"
                                                            alt="">
                                                    </span>
                                                    <div>
                                                        <h6 class="fw-semibold fs-14 mb-1">Focus Technologies</h6>
                                                        <div class="d-flex align-items-center gap-2">
                                                            <p class="mb-0"><span class="text-dark fw-medium">12
                                                                </span>Teams</p>
                                                            <small>|</small>
                                                            <p class="mb-0"><span class="text-dark fw-medium">240
                                                                </span>Employees</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="bg-light rounded p-2">
                                                    <p class="mb-1 text-dark"><i
                                                            class="ti ti-world text-body me-1"></i>focustechnologies.com
                                                    </p>
                                                    <p class="mb-1 text-dark"><i
                                                            class="ti ti-mail text-body me-1"></i>contact@focustech.com</p>
                                                    <p class="mb-0 text-dark"><i class="ti ti-phone text-body me-1"></i>+1
                                                        30189 34796</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="card swiper-slide">
                                            <div class="card-body">
                                                <div class="d-flex align-items-center mb-3">
                                                    <span
                                                        class="avatar avatar-lg rounded-circle bg-light border flex-shrink-0 me-2">
                                                        <img src="{{URL::asset('build/img/company/company-14.svg')}}" class="w-auto h-auto"
                                                            alt="">
                                                    </span>
                                                    <div>
                                                        <h6 class="fw-semibold fs-14 mb-1">Mindora Technologies</h6>
                                                        <div class="d-flex align-items-center gap-2">
                                                            <p class="mb-0"><span class="text-dark fw-medium">10
                                                                </span>Teams</p>
                                                            <small>|</small>
                                                            <p class="mb-0"><span class="text-dark fw-medium">220
                                                                </span>Employees</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="bg-light rounded p-2">
                                                    <p class="mb-1 text-dark"><i
                                                            class="ti ti-world text-body me-1"></i>mindoratechnologies.com
                                                    </p>
                                                    <p class="mb-1 text-dark"><i
                                                            class="ti ti-mail text-body me-1"></i>support@mindora.com</p>
                                                    <p class="mb-0 text-dark"><i class="ti ti-phone text-body me-1"></i>+1
                                                        37985 20795</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="card swiper-slide">
                                            <div class="card-body">
                                                <div class="d-flex align-items-center mb-3">
                                                    <span
                                                        class="avatar avatar-lg rounded-circle bg-light border flex-shrink-0 me-2">
                                                        <img src="{{URL::asset('build/img/company/company-15.svg')}}" class="w-auto h-auto"
                                                            alt="">
                                                    </span>
                                                    <div>
                                                        <h6 class="fw-semibold fs-14 mb-1">Zenith Technologies</h6>
                                                        <div class="d-flex align-items-center gap-2">
                                                            <p class="mb-0"><span class="text-dark fw-medium">08
                                                                </span>Teams</p>
                                                            <small>|</small>
                                                            <p class="mb-0"><span class="text-dark fw-medium">210
                                                                </span>Employees</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="bg-light rounded p-2">
                                                    <p class="mb-1 text-dark"><i
                                                            class="ti ti-world text-body me-1"></i>zenithtechnologies.com
                                                    </p>
                                                    <p class="mb-1 text-dark"><i
                                                            class="ti ti-mail text-body me-1"></i>info@focustech.com</p>
                                                    <p class="mb-0 text-dark"><i class="ti ti-phone text-body me-1"></i>+1
                                                        97831 31479</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="card swiper-slide">
                                            <div class="card-body">
                                                <div class="d-flex align-items-center mb-3">
                                                    <span
                                                        class="avatar avatar-lg rounded-circle bg-light border flex-shrink-0 me-2">
                                                        <img src="{{URL::asset('build/img/company/company-13.svg')}}" class="w-auto h-auto"
                                                            alt="">
                                                    </span>
                                                    <div>
                                                        <h6 class="fw-semibold fs-14 mb-1">Focus Technologies</h6>
                                                        <div class="d-flex align-items-center gap-2">
                                                            <p class="mb-0"><span class="text-dark fw-medium">12
                                                                </span>Teams</p>
                                                            <small>|</small>
                                                            <p class="mb-0"><span class="text-dark fw-medium">240
                                                                </span>Employees</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="bg-light rounded p-2">
                                                    <p class="mb-1 text-dark"><i
                                                            class="ti ti-world text-body me-1"></i>focustechnologies.com
                                                    </p>
                                                    <p class="mb-1 text-dark"><i
                                                            class="ti ti-mail text-body me-1"></i>contact@focustech.com</p>
                                                    <p class="mb-0 text-dark"><i class="ti ti-phone text-body me-1"></i>+1
                                                        30189 34796</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="swiper-button-next"></div>
                                    <div class="swiper-button-prev"></div>
                                </div>
                            </div> <!-- end card body -->
                        </div> <!-- end card -->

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
