 <?php $page = 'employee-office'; ?>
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
                     <h5 class="fw-bold">Employees</h5>
                     <nav aria-label="breadcrumb">
                         <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                             <li class="breadcrumb-item d-flex align-items-center"><a href="{{ url('index') }}"><i
                                         class="ti ti-home me-1"></i>Home</a></li>
                             <li class="breadcrumb-item active" aria-current="page">Employees</li>
                         </ol>
                     </nav>
                 </div>
                 <div>
                     <a href="javascript:void(0);" class="btn btn-primary" data-bs-toggle="modal"
                         data-bs-target="#add_modal"><i class="ti ti-circle-plus me-1"></i>New Office</a>
                 </div>
             </div>
             <!-- End Page Header -->

             <div class="d-flex align-items-center mb-3">
                 <a href="{{ url('employees') }}" class="btn btn-sm btn-light border fs-14 me-2">All Employees</a>
                 <a href="{{ url('employee-team') }}" class="btn btn-sm btn-light border fs-14 me-2">Team</a>
                 <a href="{{ url('employee-office') }}" class="btn btn-sm btn-dark fs-14">Offices</a>
             </div>

             <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                 <div class="datatable-search">
                     <a href="javascript:void(0);" class="input-text"><i class="ti ti-search"></i></a>
                 </div>
                 <div class="d-flex align-items-center">
                     <div class="d-flex align-items-center border rounded table-grid me-2">
                         <a href="{{ url('employee-office') }}" class="btn p-1 btn-primary"><i class="ti ti-list"></i></a>
                         <a href="{{ url('employees-grid') }}" class="btn p-1"><i class="ti ti-layout-grid"></i></a>
                     </div>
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
                                                 <label class="form-label">Office Name</label>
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
                                                             Focus Technologies
                                                         </label>
                                                     </li>
                                                     <li>
                                                         <label
                                                             class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                             <input class="form-check-input m-0 me-2" type="checkbox">
                                                             Prime Wave Solutions
                                                         </label>
                                                     </li>
                                                     <li>
                                                         <label
                                                             class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                             <input class="form-check-input m-0 me-2" type="checkbox">
                                                             Nextivity Solutions
                                                         </label>
                                                     </li>
                                                     <li>
                                                         <label
                                                             class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                             <input class="form-check-input m-0 me-2" type="checkbox">
                                                             Micronest Technologies
                                                         </label>
                                                     </li>
                                                     <li>
                                                         <label
                                                             class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                             <input class="form-check-input m-0 me-2" type="checkbox">
                                                             Skylogic Solutions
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

             <div class="table-responsive">
                 <table class="table table-nowrap datatable">
                     <thead class="thead-ight">
                         <tr>
                             <th>Office Name</th>
                             <th>Total Teams</th>
                             <th>Total Employees</th>
                             <th>Status</th>
                             <th class="no-sort">Action</th>
                         </tr>
                     </thead>
                     <tbody>
                         <tr>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);"
                                         class="avatar avatar-sm rounded-circle bg-light border">
                                         <img src="{{ URL::asset('build/img/office/office-01.svg') }}"
                                             class="w-auto h-auto" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Focus Technologies</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>12</td>
                             <td>240</td>
                             <td>
                                 <div>
                                     <select class="select">
                                         <option selected>Active</option>
                                         <option>Inactive</option>
                                         <option>Invited</option>
                                     </select>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-inline-flex align-items-center">
                                     <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                             class="ti ti-edit"></i></a>
                                     <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                             class="ti ti-trash"></i></a>
                                 </div>
                             </td>
                         </tr>
                         <tr>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);"
                                         class="avatar avatar-sm rounded-circle bg-light border">
                                         <img src="{{ URL::asset('build/img/office/office-02.svg') }}"
                                             class="w-auto h-auto" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Prime Wave Solutions</a>
                                         </h6>
                                     </div>
                                 </div>
                             </td>
                             <td>10</td>
                             <td>170</td>
                             <td>
                                 <div>
                                     <select class="select">
                                         <option selected>Active</option>
                                         <option>Inactive</option>
                                         <option>Invited</option>
                                     </select>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-inline-flex align-items-center">
                                     <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                             class="ti ti-edit"></i></a>
                                     <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                             class="ti ti-trash"></i></a>
                                 </div>
                             </td>
                         </tr>
                         <tr>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);"
                                         class="avatar avatar-sm rounded-circle bg-light border">
                                         <img src="{{ URL::asset('build/img/office/office-03.svg') }}"
                                             class="w-auto h-auto" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Nextivity Solutions</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>08</td>
                             <td>150</td>
                             <td>
                                 <div>
                                     <select class="select">
                                         <option selected>Active</option>
                                         <option>Inactive</option>
                                         <option>Invited</option>
                                     </select>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-inline-flex align-items-center">
                                     <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                             class="ti ti-edit"></i></a>
                                     <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                             class="ti ti-trash"></i></a>
                                 </div>
                             </td>
                         </tr>
                         <tr>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);"
                                         class="avatar avatar-sm rounded-circle bg-light border">
                                         <img src="{{ URL::asset('build/img/office/office-04.svg') }}"
                                             class="w-auto h-auto" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Micronest Technologies</a>
                                         </h6>
                                     </div>
                                 </div>
                             </td>
                             <td>06</td>
                             <td>180</td>
                             <td>
                                 <div>
                                     <select class="select">
                                         <option selected>Active</option>
                                         <option>Inactive</option>
                                         <option>Invited</option>
                                     </select>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-inline-flex align-items-center">
                                     <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                             class="ti ti-edit"></i></a>
                                     <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                             class="ti ti-trash"></i></a>
                                 </div>
                             </td>
                         </tr>
                         <tr>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);"
                                         class="avatar avatar-sm rounded-circle bg-light border">
                                         <img src="{{ URL::asset('build/img/office/office-05.svg') }}"
                                             class="w-auto h-auto" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Skylogic Solutions</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>08</td>
                             <td>200</td>
                             <td>
                                 <div>
                                     <select class="select">
                                         <option selected>Active</option>
                                         <option>Inactive</option>
                                         <option>Invited</option>
                                     </select>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-inline-flex align-items-center">
                                     <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                             class="ti ti-edit"></i></a>
                                     <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                             class="ti ti-trash"></i></a>
                                 </div>
                             </td>
                         </tr>
                         <tr>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);"
                                         class="avatar avatar-sm rounded-circle bg-light border">
                                         <img src="{{ URL::asset('build/img/office/office-06.svg') }}"
                                             class="w-auto h-auto" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Mindora Technologies</a>
                                         </h6>
                                     </div>
                                 </div>
                             </td>
                             <td>10</td>
                             <td>220</td>
                             <td>
                                 <div>
                                     <select class="select">
                                         <option selected>Active</option>
                                         <option>Inactive</option>
                                         <option>Invited</option>
                                     </select>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-inline-flex align-items-center">
                                     <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                             class="ti ti-edit"></i></a>
                                     <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                             class="ti ti-trash"></i></a>
                                 </div>
                             </td>
                         </tr>
                         <tr>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);"
                                         class="avatar avatar-sm rounded-circle bg-light border">
                                         <img src="{{ URL::asset('build/img/office/office-07.svg') }}"
                                             class="w-auto h-auto" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Trionix Technologies</a>
                                         </h6>
                                     </div>
                                 </div>
                             </td>
                             <td>15</td>
                             <td>160</td>
                             <td>
                                 <div>
                                     <select class="select">
                                         <option selected>Active</option>
                                         <option>Inactive</option>
                                         <option>Invited</option>
                                     </select>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-inline-flex align-items-center">
                                     <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                             class="ti ti-edit"></i></a>
                                     <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                             class="ti ti-trash"></i></a>
                                 </div>
                             </td>
                         </tr>
                         <tr>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);"
                                         class="avatar avatar-sm rounded-circle bg-light border">
                                         <img src="{{ URL::asset('build/img/office/office-08.svg') }}"
                                             class="w-auto h-auto" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Maventech Technologies</a>
                                         </h6>
                                     </div>
                                 </div>
                             </td>
                             <td>07</td>
                             <td>140</td>
                             <td>
                                 <div>
                                     <select class="select">
                                         <option selected>Active</option>
                                         <option>Inactive</option>
                                         <option>Invited</option>
                                     </select>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-inline-flex align-items-center">
                                     <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                             class="ti ti-edit"></i></a>
                                     <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                             class="ti ti-trash"></i></a>
                                 </div>
                             </td>
                         </tr>
                         <tr>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);"
                                         class="avatar avatar-sm rounded-circle bg-light border">
                                         <img src="{{ URL::asset('build/img/office/office-09.svg') }}"
                                             class="w-auto h-auto" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Core Technologies</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>05</td>
                             <td>155</td>
                             <td>
                                 <div>
                                     <select class="select">
                                         <option selected>Active</option>
                                         <option>Inactive</option>
                                         <option>Invited</option>
                                     </select>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-inline-flex align-items-center">
                                     <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                             class="ti ti-edit"></i></a>
                                     <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#delete_modal"><i
                                             class="ti ti-trash"></i></a>
                                 </div>
                             </td>
                         </tr>
                         <tr>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);"
                                         class="avatar avatar-sm rounded-circle bg-light border">
                                         <img src="{{ URL::asset('build/img/office/office-10.svg') }}"
                                             class="w-auto h-auto" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Zenith Technologies</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>08</td>
                             <td>210</td>
                             <td>
                                 <div>
                                     <select class="select">
                                         <option selected>Active</option>
                                         <option>Inactive</option>
                                         <option>Invited</option>
                                     </select>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-inline-flex align-items-center">
                                     <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0"
                                         data-bs-toggle="modal" data-bs-target="#edit_modal"><i
                                             class="ti ti-edit"></i></a>
                                     <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0"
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
