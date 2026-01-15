<?php $page = 'companies'; ?>
@extends('layout.mainlayout')
@section('content')
    <!-- ========================
       Start Page Content
      ========================= -->

    <div class="page-wrapper">

        <!-- Start Content -->
        <div class="content">

            <!-- Page Header -->
            <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                <div class="flex-grow-1">
                    <h5 class="fw-bold">Companies</h5>
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                            <li class="breadcrumb-item d-flex align-items-center"><a href="{{ url('index') }}"><i
                                        class="ti ti-home me-1"></i>Home</a></li>
                            <li class="breadcrumb-item active" aria-current="page">Companies</li>
                        </ol>
                    </nav>
                </div>
                <div>
                    <a href="{{ url('add-company') }}" class="btn btn-primary"><i class="ti ti-circle-plus me-1"></i>New Company</a>
                </div>
            </div>
            <!-- End Page Header -->

            <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                <div class="datatable-search">
                    <a href="javascript:void(0);" class="input-text"><i class="ti ti-search"></i></a>
                </div>
                <div class="d-flex align-items-center">
                    <div class="dropdown me-2">
                        <a href="javascript:void(0);"
                            class="btn fs-14 py-1 btn-outline-white d-inline-flex align-items-center"
                            data-bs-toggle="dropdown" data-bs-auto-close="outside">
                            <i class="ti ti-filter me-1"></i>Filter
                        </a>
                        <div class="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0 border-0" id="filter-dropdown">
                            <div class="card mb-0">
                                <div class="card-header">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <h6 class="fw-bold mb-0">Filter</h6>
                                        <div class="d-flex align-items-center">
                                            <a href="javascript:void(0);"
                                                class="link-danger text-decoration-underline">Clear All</a>
                                        </div>
                                    </div>
                                </div>
                                <form action="#">
                                    <div class="card-body">
                                        <div class="mb-3">
                                            <div class="d-flex align-items-center justify-content-between">
                                                <label class="form-label">Name</label>
                                                <a href="javascript:void(0);" class="link-primary mb-1">Reset</a>
                                            </div>
                                            <div class="dropdown">
                                                <a href="javascript:void(0);"
                                                    class="dropdown-toggle justify-content-between btn bg-light justify-content-start border w-100"
                                                    data-bs-toggle="dropdown" data-bs-auto-close="outside"
                                                    aria-expanded="true">
                                                    Select
                                                </a>
                                                <ul class="dropdown-menu dropdown-menu w-100">
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Nexa Core Solutions
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Byte Forge Technologies
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Code Pulse Innovations
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Quantum Stack Solutions
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Cognitix Technologies
                                                        </label>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div>
                                            <div class="d-flex align-items-center justify-content-between">
                                                <label class="form-label">Status</label>
                                                <a href="javascript:void(0);" class="link-primary mb-1">Reset</a>
                                            </div>
                                            <div class="dropdown">
                                                <a href="javascript:void(0);"
                                                    class="dropdown-toggle justify-content-between btn bg-light justify-content-start border w-100"
                                                    data-bs-toggle="dropdown" data-bs-auto-close="outside"
                                                    aria-expanded="true">
                                                    Select
                                                </a>
                                                <ul class="dropdown-menu dropdown-menu w-100">
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Active
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label
                                                            class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Inactive
                                                        </label>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="card-footer d-flex align-items-center justify-content-end">
                                        <button type="button" class="btn btn-outline-white me-2"
                                            id="close-filter">Close</button>
                                        <button type="submit" class="btn btn-primary">Filter</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div class="dropdown">
                            <a href="javascript:void(0);"
                                class="dropdown-toggle btn fs-14 py-1 btn-outline-white d-inline-flex align-items-center"
                                data-bs-toggle="dropdown">
                                <i class="ti ti-sort-descending-2 text-dark me-1"></i>Sort By : Newest
                            </a>
                            <ul class="dropdown-menu dropdown-menu-end p-1">
                                <li>
                                    <a href="javascript:void(0);" class="dropdown-item rounded-1">Newest</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" class="dropdown-item rounded-1">Oldest</a>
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
            </div>

            <div class="table-responsive">
                <table class="table table-nowrap datatable">
                    <thead class="thead-ight">
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Status</th>
                            <th class="no-sort">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <div class="d-flex align-items-center">
                                    <a href="{{ url('company-details') }}" class="avatar avatar-sm rounded-circle bg-light border">
                                        <img src="{{ URL::asset('build/img/company/company-01.svg') }}"
                                            class="w-auto h-auto" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{ url('company-details') }}">Nexa Core Solutions</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>contact@nexacore.com</td>
                            <td>+1 56598 98956</td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option>Active</option>
                                        <option>Inactive</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="{{ url('edit-company') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div class="d-flex align-items-center">
                                    <a href="{{ url('company-details') }}" class="avatar avatar-sm rounded-circle bg-light border">
                                        <img src="{{ URL::asset('build/img/company/company-02.svg') }}"
                                            class="w-auto h-auto" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{ url('company-details') }}">Byte Forge Technologies</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>info@byteforge.com</td>
                            <td>+1 25669 88985</td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option>Active</option>
                                        <option selected>Inactive</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="{{ url('edit-company') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div class="d-flex align-items-center">
                                    <a href="{{ url('company-details') }}" class="avatar avatar-sm rounded-circle bg-light border">
                                        <img src="{{ URL::asset('build/img/company/company-03.svg') }}"
                                            class="w-auto h-auto" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{ url('company-details') }}">Code Pulse Innovations</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>support@codepulse.com</td>
                            <td>+1 54698 55468</td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="{{ url('edit-company') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div class="d-flex align-items-center">
                                    <a href="{{ url('company-details') }}" class="avatar avatar-sm rounded-circle bg-light border">
                                        <img src="{{ URL::asset('build/img/company/company-04.svg') }}"
                                            class="w-auto h-auto" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{ url('company-details') }}">Quantum Stack Solutions </a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>hello@quantumstack.com</td>
                            <td>+1 32569 15458</td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="{{ url('edit-company') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div class="d-flex align-items-center">
                                    <a href="{{ url('company-details') }}" class="avatar avatar-sm rounded-circle bg-light border">
                                        <img src="{{ URL::asset('build/img/company/company-05.svg') }}"
                                            class="w-auto h-auto" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{ url('company-details') }}">Cognitix Technologies</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>info@cognitix.com</td>
                            <td>+1 65895 47878</td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option>Active</option>
                                        <option selected>Inactive</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="{{ url('edit-company') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div class="d-flex align-items-center">
                                    <a href="{{ url('company-details') }}" class="avatar avatar-sm rounded-circle bg-light border">
                                        <img src="{{ URL::asset('build/img/company/company-06.svg') }}"
                                            class="w-auto h-auto" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{ url('company-details') }}">Data Spire Technologies</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>support@dataspire.com</td>
                            <td>+1 14782 14578</td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option>Active</option>
                                        <option selected>Inactive</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="{{ url('edit-company') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div class="d-flex align-items-center">
                                    <a href="{{ url('company-details') }}" class="avatar avatar-sm rounded-circle bg-light border">
                                        <img src="{{ URL::asset('build/img/company/company-07.svg') }}"
                                            class="w-auto h-auto" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{ url('company-details') }}">Nebula Technologies</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>contact@nebula.com</td>
                            <td>+1 12488 14457</td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option>Active</option>
                                        <option selected>Inactive</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="{{ url('edit-company') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div class="d-flex align-items-center">
                                    <a href="{{ url('company-details') }}" class="avatar avatar-sm rounded-circle bg-light border">
                                        <img src="{{ URL::asset('build/img/company/company-08.svg') }}"
                                            class="w-auto h-auto" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{ url('company-details') }}">Cloud Morph Technologies</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>info@cloudmorph.com</td>
                            <td>+1 12781 02567</td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option>Active</option>
                                        <option selected>Inactive</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="{{ url('edit-company') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div class="d-flex align-items-center">
                                    <a href="{{ url('company-details') }}" class="avatar avatar-sm rounded-circle bg-light border">
                                        <img src="{{ URL::asset('build/img/company/company-09.svg') }}"
                                            class="w-auto h-auto" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{ url('company-details') }}">Dock Sphere Solutions</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>hello@docksphere.com</td>
                            <td>+1 24558 56599</td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="{{ url('edit-company') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div class="d-flex align-items-center">
                                    <a href="{{ url('company-details') }}" class="avatar avatar-sm rounded-circle bg-light border">
                                        <img src="{{ URL::asset('build/img/company/company-10.svg') }}"
                                            class="w-auto h-auto" alt="img">
                                    </a>
                                    <div class="ms-2">
                                        <h6 class="fs-14 mb-0"><a href="{{ url('company-details') }}">Hexora Technologies</a></h6>
                                    </div>
                                </div>
                            </td>
                            <td>support@hexora.com</td>
                            <td>+1 12124 14255</td>
                            <td>
                                <div>
                                    <select class="select">
                                        <option selected>Active</option>
                                        <option>Inactive</option>
                                    </select>
                                </div>
                            </td>
                            <td>
                                <div class="d-inline-flex align-items-center">
                                    <a href="{{ url('edit-company') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
                                            class="ti ti-edit"></i></a>
                                    <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                        data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                            class="ti ti-trash"></i></a>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

        </div>
        <!-- End Content -->

        @component('components.footer')
        @endcomponent


    </div>

    <!-- ========================
       End Page Content
      ========================= -->
@endsection
