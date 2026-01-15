<!DOCTYPE html>
<html lang="en">

@include('layout.partials.title-meta')

@if (!Route::is(['index-3', 'index-4', 'employee-dashboard-3', 'employee-dashboard-4']))
<body>
@endif

    
@if (Route::is(['index-3', 'index-4', 'employee-dashboard-3', 'employee-dashboard-4']))
<body class="dashboard-vertical">
@endif

    @if (!Route::is(['login','error-404','error-500','lock-screen','two-step-verification',
    'email-success','email-verification','reset-password','forgot-password','success','register']))
    <!-- Start Main Wrapper -->    
    <div class="main-wrapper">
    @endif

    @if (Route::is(['login','error-404','error-500','lock-screen','two-step-verification',
    'email-success','email-verification','reset-password','forgot-password','success','register']))
    <!-- Start Main Wrapper -->    
	<div class="main-wrapper auth-bg position-relative overflow-hidden">
    @endif    

    @if (!Route::is(['login','error-404','error-500','lock-screen','two-step-verification',
    'email-success','email-verification','reset-password','forgot-password','success','register']))
        @include('layout.partials.header')

        @if (!Route::is(['index-3', 'index-4', 'employee-dashboard-3', 'employee-dashboard-4']))
        @include('layout.partials.sidebar')
        @endif 
    @endif

        @yield('content')   

        @component('components.modal-popup')
        @endcomponent

    </div>
    <!-- End Main Wrapper -->

    @include('layout.partials.footer-scripts')

</body>
</html>