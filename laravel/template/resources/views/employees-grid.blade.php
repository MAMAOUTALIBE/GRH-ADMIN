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

             <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                 <div class="input-group w-auto input-group-flat">
                     <span class="input-group-text bg-white">
                         <i class="ti ti-search"></i>
                     </span>
                     <input type="text" class="form-control form-control-sm bg-white ps-1" placeholder="Search">
                 </div>
                 <div class="d-flex align-items-center">
                     <div class="d-flex align-items-center border rounded table-grid me-2">
                         <a href="{{ url('employees') }}" class="btn p-1"><i class="ti ti-list"></i></a>
                         <a href="{{ url('employees-grid') }}" class="btn p-1 btn-primary"><i class="ti ti-layout-grid"></i></a>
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

             <div class="row justify-content-center">
                 <div class="col-xl-4 col-sm-6">
                     <div class="card rounded-4 shadow">
                         <div class="card-body">
                             <div class="bg-primary-geadient rounded-top-4 text-center mb-4">
                                 <div class="avatar avatar-rounded grid-img">
                                     <a href="{{url('employee-details')}}"><img src="{{URL::asset('build/img/employees/employee-01.jpg')}}"
                                             alt=""></a>
                                 </div>
                             </div>
                             <div class="text-center mb-3 pt-3">
                                 <h6 class="fw-bold mb-1"><a href="{{url('employee-details')}}">John Carter</a></h6>
                                 <p class="mb-0"><i class="ti ti-mail text-dark me-1"></i>john@example.com</p>
                             </div>
                             <div class="d-flex align-items-center justify-content-between">
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Team</h6>
                                     <span class="fs-13">Design</span>
                                 </div>
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Postion</h6>
                                     <span class="fs-13">Team Lead</span>
                                 </div>
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Phone</h6>
                                     <span class="fs-13">+1 56598 98956</span>
                                 </div>
                             </div>
                         </div>
                     </div>
                 </div>
                 <div class="col-xl-4 col-sm-6">
                     <div class="card rounded-4 shadow">
                         <div class="card-body">
                             <div class="bg-primary-geadient rounded-top-4 text-center mb-4">
                                 <div class="avatar avatar-rounded grid-img">
                                     <a href="{{url('employee-details')}}"><img src="{{URL::asset('build/img/employees/employee-02.jpg')}}"
                                             alt=""></a>
                                 </div>
                             </div>
                             <div class="text-center mb-3 pt-3">
                                 <h6 class="fw-bold mb-1"><a href="{{url('employee-details')}}">Sophia White</a></h6>
                                 <p class="mb-0"><i class="ti ti-mail text-dark me-1"></i>sophia@example.com</p>
                             </div>
                             <div class="d-flex align-items-center justify-content-between">
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Team</h6>
                                     <span class="fs-13">Android</span>
                                 </div>
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Postion</h6>
                                     <span class="fs-13">Team Lead</span>
                                 </div>
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Phone</h6>
                                     <span class="fs-13">+1 63497 89136</span>
                                 </div>
                             </div>
                         </div>
                     </div>
                 </div>
                 <div class="col-xl-4 col-sm-6">
                     <div class="card rounded-4 shadow">
                         <div class="card-body">
                             <div class="bg-primary-geadient rounded-top-4 text-center mb-4">
                                 <div class="avatar avatar-rounded grid-img">
                                     <a href="{{url('employee-details')}}"><img src="{{URL::asset('build/img/employees/employee-03.jpg')}}"
                                             alt=""></a>
                                 </div>
                             </div>
                             <div class="text-center mb-3 pt-3">
                                 <h6 class="fw-bold mb-1"><a href="{{url('employee-details')}}">Michael Johnson</a></h6>
                                 <p class="mb-0"><i class="ti ti-mail text-dark me-1"></i>michael@example.com</p>
                             </div>
                             <div class="d-flex align-items-center justify-content-between">
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Team</h6>
                                     <span class="fs-13">Testing</span>
                                 </div>
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Postion</h6>
                                     <span class="fs-13">Team Lead</span>
                                 </div>
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Phone</h6>
                                     <span class="fs-13">+1 80175 37982</span>
                                 </div>
                             </div>
                         </div>
                     </div>
                 </div>
                 <div class="col-xl-4 col-sm-6">
                     <div class="card rounded-4 shadow">
                         <div class="card-body">
                             <div class="bg-primary-geadient rounded-top-4 text-center mb-4">
                                 <div class="avatar avatar-rounded grid-img">
                                     <a href="{{url('employee-details')}}"><img src="{{URL::asset('build/img/employees/employee-04.jpg')}}"
                                             alt=""></a>
                                 </div>
                             </div>
                             <div class="text-center mb-3 pt-3">
                                 <h6 class="fw-bold mb-1"><a href="{{url('employee-details')}}">Emily Clark</a></h6>
                                 <p class="mb-0"><i class="ti ti-mail text-dark me-1"></i>emily@example.com</p>
                             </div>
                             <div class="d-flex align-items-center justify-content-between">
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Team</h6>
                                     <span class="fs-13">Business</span>
                                 </div>
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Postion</h6>
                                     <span class="fs-13">Team Lead</span>
                                 </div>
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Phone</h6>
                                     <span class="fs-13">+1 83785 42850</span>
                                 </div>
                             </div>
                         </div>
                     </div>
                 </div>
                 <div class="col-xl-4 col-sm-6">
                     <div class="card rounded-4 shadow">
                         <div class="card-body">
                             <div class="bg-primary-geadient rounded-top-4 text-center mb-4">
                                 <div class="avatar avatar-rounded grid-img">
                                     <a href="{{url('employee-details')}}"><img src="{{URL::asset('build/img/employees/employee-05.jpg')}}"
                                             alt=""></a>
                                 </div>
                             </div>
                             <div class="text-center mb-3 pt-3">
                                 <h6 class="fw-bold mb-1"><a href="{{url('employee-details')}}">David Anderson</a></h6>
                                 <p class="mb-0"><i class="ti ti-mail text-dark me-1"></i>david@example.com</p>
                             </div>
                             <div class="d-flex align-items-center justify-content-between">
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Team</h6>
                                     <span class="fs-13">IOS</span>
                                 </div>
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Postion</h6>
                                     <span class="fs-13">Team Lead</span>
                                 </div>
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Phone</h6>
                                     <span class="fs-13">+1 49385 10796</span>
                                 </div>
                             </div>
                         </div>
                     </div>
                 </div>
                 <div class="col-xl-4 col-sm-6">
                     <div class="card rounded-4 shadow">
                         <div class="card-body">
                             <div class="bg-primary-geadient rounded-top-4 text-center mb-4">
                                 <div class="avatar avatar-rounded grid-img">
                                     <a href="{{url('employee-details')}}"><img src="{{URL::asset('build/img/employees/employee-06.jpg')}}"
                                             alt=""></a>
                                 </div>
                             </div>
                             <div class="text-center mb-3 pt-3">
                                 <h6 class="fw-bold mb-1"><a href="{{url('employee-details')}}">Olivia Haris</a></h6>
                                 <p class="mb-0"><i class="ti ti-mail text-dark me-1"></i>olivia@example.com</p>
                             </div>
                             <div class="d-flex align-items-center justify-content-between">
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Team</h6>
                                     <span class="fs-13">PHP</span>
                                 </div>
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Postion</h6>
                                     <span class="fs-13">Team Lead</span>
                                 </div>
                                 <div>
                                     <h6 class="fw-semibold mb-1 fs-14">Phone</h6>
                                     <span class="fs-13">+1 79355 18648</span>
                                 </div>
                             </div>
                         </div>
                     </div>
                 </div>
             </div>

             <div class="text-center">
                 <a href="javascript:void(0);" class="btn btn-dark"><i class="ti ti-loader-3 me-1"></i>Load More</a>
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
