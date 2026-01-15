 <?php $page = 'team-report'; ?>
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
                     <h5 class="fw-bold">Reports</h5>
                     <nav aria-label="breadcrumb">
                         <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                             <li class="breadcrumb-item d-flex align-items-center"><a href="{{ url('index') }}"><i
                                         class="ti ti-home me-1"></i>Home</a></li>
                             <li class="breadcrumb-item active" aria-current="page">Reports</li>
                         </ol>
                     </nav>
                 </div>
                 <div class="dropdown">
                     <a href="javascript:void(0);" class="btn btn-primary d-inline-flex align-items-center"
                         data-bs-toggle="dropdown">
                         <i class="ti ti-file-import me-1"></i>Export
                     </a>
                     <ul class="dropdown-menu dropdown-menu-end p-1">
                         <li>
                             <a href="javascript:void(0);" class="dropdown-item rounded-1">Download as PDF</a>
                         </li>
                         <li>
                             <a href="javascript:void(0);" class="dropdown-item rounded-1">Download as Excel</a>
                         </li>
                     </ul>
                 </div>
             </div>
             <!-- End Page Header -->

             <div class="d-flex align-items-center flex-wrap row-gap-2 mb-3">
                 <a href="{{ url('team-report') }}" class="btn btn-sm btn-dark fs-14 me-2">Team Report</a>
                 <a href="{{ url('leave-report') }}" class="btn btn-sm btn-light border fs-14 me-2">Leave Report</a>
                 <a href="{{ url('payroll-report') }}" class="btn btn-sm btn-light border fs-14 me-2">Payroll Report</a>
                 <a href="{{ url('contact-report') }}" class="btn btn-sm btn-light border fs-14 me-2">Contact Report</a>
                 <a href="{{ url('email-report') }}" class="btn btn-sm btn-light border fs-14 me-2">Email Report</a>
                 <a href="{{ url('security-report') }}" class="btn btn-sm btn-light border fs-14 me-2">Security Report</a>
                 <a href="{{ url('work-from-home-report') }}" class="btn btn-sm btn-light border fs-14">Work From Home Report</a>
             </div>

             <div class="card shadow">
                 <div class="card-body">
                     <form action="#">
                         <div class="row align-items-end gy-3 gx-2">
                             <div class="col-md-9">
                                 <div class="row gy-3 gx-2">
                                     <div class="col-md-6">
                                         <div>
                                             <label class="form-label">From</label>
                                             <div class="input-group w-auto input-group-flat">
                                                 <input type="text" class="form-control" data-provider="flatpickr"
                                                     data-date-format="d M, Y" placeholder="dd/mm/yyyy">
                                                 <span class="input-group-text">
                                                     <i class="ti ti-calendar"></i>
                                                 </span>
                                             </div>
                                         </div>
                                     </div>
                                     <div class="col-md-6">
                                         <div>
                                             <label class="form-label">To</label>
                                             <div class="input-group w-auto input-group-flat">
                                                 <input type="text" class="form-control" data-provider="flatpickr"
                                                     data-date-format="d M, Y" placeholder="dd/mm/yyyy">
                                                 <span class="input-group-text">
                                                     <i class="ti ti-calendar"></i>
                                                 </span>
                                             </div>
                                         </div>
                                     </div>
                                 </div>
                             </div>
                             <div class="col-md-3">
                                 <div>
                                     <button type="submit" class="btn btn-dark w-100 btn-lg rounded">Apply Filter</button>
                                 </div>
                             </div>
                         </div>
                     </form>
                 </div>
             </div>

             <div class="d-flex align-items-center flex-wrap row-gap-2 mb-3">
                 <a href="{{ url('team-report') }}" class="btn btn-sm btn-light border fs-14 me-2">Official Report</a>
                 <a href="{{ url('team-personal-report') }}" class="btn btn-sm btn-dark fs-14">Personal Report</a>
             </div>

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
                             <th>Gender</th>
                             <th>Current Salary</th>
                             <th>Date of Birth</th>
                             <th>Phone</th>
                             <th>Location</th>
                             <th>Bank Name</th>
                             <th>Account Number</th>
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
                             <td>Male</td>
                             <td>$3000</td>
                             <td>20 Apr 1985</td>
                             <td>+1 84926 37591</td>
                             <td>Florida</td>
                             <td>JPMorgan Chase Bank</td>
                             <td>112300987652</td>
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
                             <td>Female</td>
                             <td>$2000</td>
                             <td>28 Mar 1982</td>
                             <td>+1 57283 19475</td>
                             <td>New York</td>
                             <td>Bank of America</td>
                             <td>839201746583</td>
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
                             <td>Male</td>
                             <td>$4000</td>
                             <td>15 Mar 1988</td>
                             <td>+1 63829 50713</td>
                             <td>Michigan</td>
                             <td><span class="badge badge-soft-danger">Citibank</span></td>
                             <td>745920318467</td>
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
                             <td>Female</td>
                             <td>$5000</td>
                             <td>20 Feb 1980</td>
                             <td>+1 79410 38652</td>
                             <td>California</td>
                             <td>U.S. Bank</td>
                             <td>190283746512</td>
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
                             <td>Male</td>
                             <td>$4500</td>
                             <td>10 Feb 1993</td>
                             <td>+1 41526 98043</td>
                             <td>New Jersey</td>
                             <td>Wells Fargo</td>
                             <td>603928175490</td>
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
                             <td>Female</td>
                             <td>$4800</td>
                             <td>22 Jan 1987</td>
                             <td>+1 92837 61524</td>
                             <td>Louisiana</td>
                             <td>Capital One</td>
                             <td>458120936784</td>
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
                             <td>Male</td>
                             <td>$5200</td>
                             <td>04 Jan1990</td>
                             <td>+1 36029 84751</td>
                             <td>Boston</td>
                             <td>PNC Bank</td>
                             <td>782345190627</td>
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
                             <td>Female</td>
                             <td>$3800</td>
                             <td>24 Dec 1986</td>
                             <td>+1 78240 19385</td>
                             <td>Dallas</td>
                             <td>TD Bank</td>
                             <td>321980475612</td>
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
                             <td>Male</td>
                             <td>$2500</td>
                             <td>12 Dec 1981</td>
                             <td>+1 65391 70248</td>
                             <td>Atlanta</td>
                             <td>Truist Bank</td>
                             <td>509183746201</td>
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
                             <td>Female</td>
                             <td>$3200</td>
                             <td>17 Nov 1982</td>
                             <td>+1 84976 32109</td>
                             <td>Chicago</td>
                             <td>Regions Bank</td>
                             <td>638910247385</td>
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
