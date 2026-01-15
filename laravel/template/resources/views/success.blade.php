<?php $page = 'success'; ?>
@extends('layout.mainlayout')
@section('content')
    <!-- Start Content -->
		<div class="container-fuild position-relative z-1">
			<div class="w-100 overflow-hidden position-relative flex-wrap d-block vh-100">

				<!-- start row -->
				<div class="row justify-content-center align-items-center vh-100 overflow-auto flex-wrap py-3">

					<div class="col-lg-4 mx-auto">
						<div class="d-flex flex-column justify-content-lg-center p-4 p-lg-0 pb-0 flex-fill">
							<div class=" mx-auto mb-4 text-center">
								<img src="{{URL::asset('build/img/logo.svg')}}" class="img-fluid" width="100" alt="Logo">
							</div>
							<div class="card border-0 p-lg-3 rounded-4">
								<div class="card-body">
									<div class="text-center mb-3">
										<span class="avatar avatar-lg rounded-circle bg-success"><i class="ti ti-check fs-24"></i></span>
									</div>
									<div class="text-center mb-3">
										<h5 class="mb-1 fw-bold">Success!</h5>
										<p class="mb-0">Your new password has been successfully saved.</p>
									</div>
									<div>
										<a href="{{url('login')}}" class="btn btn-primary w-100">Back to Login</a>
									</div>
								</div><!-- end card body -->
							</div><!-- end card -->
						</div>
					</div><!-- end col -->
				</div>
				<!-- end row -->
			</div>
		</div>
    <!-- End Content -->
@endsection
