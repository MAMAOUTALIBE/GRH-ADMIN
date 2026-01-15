<template>
    <layouts-header></layouts-header>
    <layouts-sidebar></layouts-sidebar>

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
                            <li class="breadcrumb-item d-flex align-items-center"><router-link to="/dashboard/admin-dashboard"><i class="ti ti-home me-1"></i>Home</router-link></li>
                            <li class="breadcrumb-item active" aria-current="page">Employees</li>
                        </ol>
                    </nav>
                </div>
                <div>
                    <router-link to="/employees/add-employee" class="btn btn-primary"><i class="ti ti-circle-plus me-1"></i>New Employee</router-link>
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
                        <router-link to="/employees/employees-list" class="btn p-1"><i class="ti ti-list"></i></router-link>
                        <router-link to="/employees/employees-grid" class="btn p-1 btn-primary"><i class="ti ti-layout-grid"></i></router-link>
                    </div>
                    <div class="dropdown">
                        <a href="javascript:void(0);" class="dropdown-toggle btn fs-14 py-1 btn-outline-white d-inline-flex align-items-center" data-bs-toggle="dropdown">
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
                                    <router-link to="/employees/employee-details"><img src="@/assets/img/employees/employee-01.jpg" alt=""></router-link>
                                </div>
                            </div>
                            <div class="text-center mb-3 pt-3">
                                <h6 class="fw-bold mb-1"><router-link to="/employees/employee-details">John Carter</router-link></h6>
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
                                    <router-link to="/employees/employee-details"><img src="@/assets/img/employees/employee-02.jpg" alt=""></router-link>
                                </div>
                            </div>
                            <div class="text-center mb-3 pt-3">
                                <h6 class="fw-bold mb-1"><router-link to="/employees/employee-details">Sophia White</router-link></h6>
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
                                    <router-link to="/employees/employee-details"><img src="@/assets/img/employees/employee-03.jpg" alt=""></router-link>
                                </div>
                            </div>
                            <div class="text-center mb-3 pt-3">
                                <h6 class="fw-bold mb-1"><router-link to="/employees/employee-details">Michael Johnson</router-link></h6>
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
                                    <router-link to="/employees/employee-details"><img src="@/assets/img/employees/employee-04.jpg" alt=""></router-link>
                                </div>
                            </div>
                            <div class="text-center mb-3 pt-3">
                                <h6 class="fw-bold mb-1"><router-link to="/employees/employee-details">Emily Clark</router-link></h6>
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
                                    <router-link to="/employees/employee-details"><img src="@/assets/img/employees/employee-05.jpg" alt=""></router-link>
                                </div>
                            </div>
                            <div class="text-center mb-3 pt-3">
                                <h6 class="fw-bold mb-1"><router-link to="/employees/employee-details">David Anderson</router-link></h6>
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
                                    <router-link to="/employees/employee-details"><img src="@/assets/img/employees/employee-06.jpg" alt=""></router-link>
                                </div>
                            </div>
                            <div class="text-center mb-3 pt-3">
                                <h6 class="fw-bold mb-1"><router-link to="/employees/employee-details">Olivia Haris</router-link></h6>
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

        <!-- Footer Start -->
        <div class="footer d-flex align-items-center justify-content-between flex-column flex-sm-row row-gap-2 border-top py-2 px-3">
            <p class="text-dark mb-0">2025 &copy; <a href="javascript:void(0);" class="link-primary">Dleo HR</a>, All Rights Reserved</p>
            <p class="text-dark mb-0">Design & Developed by <a href="https://dreamstechnologies.com/" target="_blank" class="link-primary">Dreams Technologies</a></p>
        </div>
        <!-- Footer End -->

    </div>

    <!-- ========================
        End Page Content
    ========================= -->
</template>