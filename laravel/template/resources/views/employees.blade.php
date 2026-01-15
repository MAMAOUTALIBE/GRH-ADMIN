 <?php $page = 'employees'; ?>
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
                     <a href="{{ url('add-employee') }}" class="btn btn-primary"><i class="ti ti-circle-plus me-1"></i>New
                         Employee</a>
                 </div>
             </div>
             <!-- End Page Header -->

             <div class="d-flex align-items-center mb-3">
                 <a href="employees" class="btn btn-sm btn-dark fs-14 me-2">All Employees</a>
                 <a href="employee-team" class="btn btn-sm btn-light border fs-14 me-2">Team</a>
                 <a href="employee-office" class="btn btn-sm btn-light border fs-14">Offices</a>
             </div>

             <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                 <div class="datatable-search">
                     <a href="javascript:void(0);" class="input-text"><i class="ti ti-search"></i></a>
                 </div>
                 <div class="d-flex align-items-center">
                     <div class="d-flex align-items-center border rounded table-grid me-2">
                         <a href="{{ url('employees') }}" class="btn p-1 btn-primary"><i class="ti ti-list"></i></a>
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
                                                             John Carter
                                                         </label>
                                                     </li>
                                                     <li>
                                                         <label
                                                             class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                             <input class="form-check-input m-0 me-2" type="checkbox">
                                                             Sophia White
                                                         </label>
                                                     </li>
                                                     <li>
                                                         <label
                                                             class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                             <input class="form-check-input m-0 me-2" type="checkbox">
                                                             Michael Johnson
                                                         </label>
                                                     </li>
                                                     <li>
                                                         <label
                                                             class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                             <input class="form-check-input m-0 me-2" type="checkbox">
                                                             Emily Clark
                                                         </label>
                                                     </li>
                                                     <li>
                                                         <label
                                                             class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                             <input class="form-check-input m-0 me-2" type="checkbox">
                                                             David Anderson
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
                             <th>Name</th>
                             <th>Line Manager</th>
                             <th>Office</th>
                             <th>Position</th>
                             <th>Team</th>
                             <th>Status</th>
                             <th class="no-sort">Action</th>
                         </tr>
                     </thead>
                     <tbody>
                         <tr>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/employees/employee-01.jpg') }}"
                                             alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">John Carter</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/managers/manager-01.jpg') }}" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Braun Kelton</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>Focus Technologies</td>
                             <td>Team Lead</td>
                             <td><span class="badge badge-soft-secondary">Design</span></td>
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
                                     <a href="{{ url('edit-employee') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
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
                                     <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/employees/employee-02.jpg') }}"
                                             alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Sophia White</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/managers/manager-02.jpg') }}" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Sarah Michelle</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>Prime Wave Solutions</td>
                             <td>Team Lead</td>
                             <td><span class="badge badge-soft-success">Android</span></td>
                             <td>
                                 <div>
                                     <select class="select">
                                         <option>Active</option>
                                         <option selected>Inactive</option>
                                         <option>Invited</option>
                                     </select>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-inline-flex align-items-center">
                                     <a href="{{ url('edit-employee') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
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
                                     <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/employees/employee-03.jpg') }}"
                                             alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Michael Johnson</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/managers/manager-03.jpg') }}" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Daniel Patrick</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>Nextivity Solutions</td>
                             <td>Team Lead</td>
                             <td><span class="badge badge-soft-danger">Testing</span></td>
                             <td>
                                 <div>
                                     <select class="select">
                                         <option>Active</option>
                                         <option>Inactive</option>
                                         <option selected>Invited</option>
                                     </select>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-inline-flex align-items-center">
                                     <a href="{{ url('edit-employee') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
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
                                     <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/employees/employee-04.jpg') }}"
                                             alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Emily Clark</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/managers/manager-04.jpg') }}" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Emily Lauren</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>Micronest Technologies</td>
                             <td>Team Lead</td>
                             <td><span class="badge badge-soft-info">Business</span></td>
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
                                     <a href="{{ url('edit-employee') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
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
                                     <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/employees/employee-05.jpg') }}"
                                             alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">David Anderson</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/managers/manager-05.jpg') }}" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Ryan Christopher</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>Skylogic Solutions</td>
                             <td>Team Lead</td>
                             <td><span class="badge badge-soft-warning">IOS</span></td>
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
                                     <a href="{{ url('edit-employee') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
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
                                     <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/employees/employee-06.jpg') }}"
                                             alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Olivia Haris</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/managers/manager-06.jpg') }}" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Jessica Renee</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>Mindora Technologies</td>
                             <td>Team Lead</td>
                             <td><span class="badge badge-soft-light text-dark">PHP</span></td>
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
                                     <a href="{{ url('edit-employee') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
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
                                     <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/employees/employee-07.jpg') }}"
                                             alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Robert Thomas</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/managers/manager-07.jpg') }}" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Michael Johnson</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>Trionix Technologies</td>
                             <td>Team Lead</td>
                             <td><span class="badge badge-soft-orange">HTML</span></td>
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
                                     <a href="{{ url('edit-employee') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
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
                                     <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/employees/employee-08.jpg') }}"
                                             alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Emma Lewis</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/managers/manager-08.jpg') }}" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Abigail Harper</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>Maventech Technologies</td>
                             <td>Team Lead</td>
                             <td><span class="badge badge-soft-pink">React JS</span></td>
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
                                     <a href="{{ url('edit-employee') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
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
                                     <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/employees/employee-09.jpg') }}"
                                             alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Daniel Martinz</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/managers/manager-09.jpg') }}" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Madison Andrew</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>Core Technologies</td>
                             <td>Team Lead</td>
                             <td><span class="badge badge-soft-secondary">Design</span></td>
                             <td>
                                 <div>
                                     <select class="select">
                                         <option>Active</option>
                                         <option>Inactive</option>
                                         <option selected>Invited</option>
                                     </select>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-inline-flex align-items-center">
                                     <a href="{{ url('edit-employee') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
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
                                     <a href="{{url('employee-details')}}" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/employees/employee-10.jpg') }}"
                                             alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="{{url('employee-details')}}">Amelia Curr</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>
                                 <div class="d-flex align-items-center">
                                     <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                         <img src="{{ URL::asset('build/img/managers/manager-10.jpg') }}" alt="img">
                                     </a>
                                     <div class="ms-2">
                                         <h6 class="fs-14 mb-0"><a href="javascript:void(0);">Victoria Celestie</a></h6>
                                     </div>
                                 </div>
                             </td>
                             <td>Zenith Technologies</td>
                             <td>Super Admin</td>
                             <td><span class="badge badge-soft-teal">Node JS</span></td>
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
                                     <a href="{{ url('edit-employee') }}" class="btn btn-icon btn-sm btn-outline-white border-0"><i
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
