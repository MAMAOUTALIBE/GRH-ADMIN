<template>
    <layouts-header></layouts-header>
    <layouts-sidebar></layouts-sidebar>

    <!-- ========================
        Start Page Content
    ========================= -->

    <div class="page-wrapper">
        
        <!-- Start Content -->
        <div class="content content-two">

            <!-- Page Header -->
            <div class="d-flex align-items-sm-center flex-sm-row flex-column gap-2 pb-3">
                <div class="flex-grow-1">
                    <h5 class="fw-bold mb-0">Todo List</h5>
                </div>
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                        <li class="breadcrumb-item d-flex align-items-center"><router-link to="/dashboard/admin-dashboard"><i class="ti ti-home me-1"></i>Home</router-link></li>
                        <li class="breadcrumb-item d-flex align-items-center"><a href="javascript:void(0);">Applications</a></li>
                        <li class="breadcrumb-item active" aria-current="page">Todo List</li>
                    </ol>
                </nav>
            </div>
            <!-- End Page Header -->
            
            <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                <a href="#" class="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#add_todo"><i class="ti ti-circle-plus me-1"></i>Create New</a>
                <ul class="d-flex align-items-center flex-shrink-0 list-unstyled mb-0">
                    <li>
                        <router-link to="/applications/todo" class="btn btn-icon btn-sm btn-outline-white text-dark me-2"><i class="ti ti-layout-grid"></i></router-link>
                    </li>
                    <li>
                        <router-link to="/applications/todo-list" class="btn btn-icon btn-sm bg-primary text-white active me-2"><i class="ti ti-list-tree"></i></router-link>
                    </li>
                </ul>
            </div>

            <div>

                <div class="table-responsive">
                    <table class="table table-nowrap border">
                        <thead class="table-light">
                            <tr>
                                <th>Company Name</th>
                                <th>Tags</th>
                                <th>Assignee</th>
                                <th>Created On</th>
                                <th>Progress</th>
                                <th>Due Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <p class="fw-medium text-dark mb-0">Respond to any pending messages</p>
                                </td>
                                <td>
                                    <span class="badge bg-info">Social</span>
                                </td>
                                <td>
                                    <div class="avatar-list-stacked avatar-group-sm">
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-01.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-02.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-05.jpg" alt="img">
                                        </span>
                                    </div>
                                </td>
                                <td>14 Jan 2024</td>
                                <td>
                                    <span class="d-block mb-1">Progress : 100%</span>
                                    <div class="progress progress-xs flex-grow-1 mb-2" style="width: 190px;">
                                        <div class="progress-bar bg-success rounded" role="progressbar" style="width: 100%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </td>
                                <td>14 Jan 2024</td>
                                <td>
                                    <span class="badge badge-soft-success">
                                        Completed
                                    </span>
                                </td>
                                <td>
                                    <div class="d-inline-flex align-items-center">
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_todo">
                                            <i class="ti ti-edit"></i>
                                        </a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal">
                                            <i class="ti ti-trash"></i>
                                        </a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p class="fw-medium text-dark mb-0">Update calendar and schedule</p>
                                </td>
                                <td>
                                    <span class="badge bg-primary">Meetings</span>
                                </td>
                                <td>
                                    <div class="avatar-list-stacked avatar-group-sm">
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-01.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-02.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-03.jpg" alt="img">
                                        </span>
                                    </div>
                                </td>
                                <td>21 Jan 2024</td>
                                <td>
                                    <span class="d-block mb-1">Progress : 15%</span>
                                    <div class="progress progress-xs flex-grow-1 mb-2" style="width: 190px;">
                                        <div class="progress-bar bg-danger rounded" role="progressbar" style="width: 15%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </td>
                                <td>21 Jan 2024</td>
                                <td>
                                    <span class="badge badge-soft-secondary">
                                        Pending
                                    </span>
                                </td>
                                <td>
                                    <div class="d-inline-flex align-items-center">
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_todo">
                                            <i class="ti ti-edit"></i>
                                        </a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal">
                                            <i class="ti ti-trash"></i>
                                        </a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p class="fw-medium text-dark mb-0">Respond to any pending messages</p>
                                </td>
                                <td>
                                    <span class="badge bg-danger">Research</span>
                                </td>
                                <td>
                                    <div class="avatar-list-stacked avatar-group-sm">
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-04.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-05.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-06.jpg" alt="img">
                                        </span>
                                    </div>
                                </td>
                                <td>20 Feb 2024</td>
                                <td>
                                    <span class="d-block mb-1">Progress : 45%</span>
                                    <div class="progress progress-xs flex-grow-1 mb-2" style="width: 190px;">
                                        <div class="progress-bar bg-warning rounded" role="progressbar" style="width: 45%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </td>
                                <td>20 Feb 2024</td>
                                <td>
                                    <span class="badge badge-soft-primary">
                                        Inprogress
                                    </span>
                                </td>
                                <td>
                                    <div class="d-inline-flex align-items-center">
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_todo">
                                            <i class="ti ti-edit"></i>
                                        </a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal">
                                            <i class="ti ti-trash"></i>
                                        </a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p class="fw-medium text-dark mb-0">Attend team meeting at 10:00 AM</p>
                                </td>
                                <td>
                                    <span class="badge bg-primary">Web Design</span>
                                </td>
                                <td>
                                    <div class="avatar-list-stacked avatar-group-sm">
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-05.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-06.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-07.jpg" alt="img">
                                        </span>
                                    </div>
                                </td>
                                <td>15 Mar 2024</td>
                                <td>
                                    <span class="d-block mb-1">Progress : 40%</span>
                                    <div class="progress progress-xs flex-grow-1 mb-2" style="width: 190px;">
                                        <div class="progress-bar bg-warning rounded" role="progressbar" style="width: 40%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </td>
                                <td>15 Mar 2024</td>
                                <td>
                                    <span class="badge badge-soft-primary">
                                        Inprogress
                                    </span>
                                </td>
                                <td>
                                    <div class="d-inline-flex align-items-center">
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_todo">
                                            <i class="ti ti-edit"></i>
                                        </a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal">
                                            <i class="ti ti-trash"></i>
                                        </a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p class="fw-medium text-dark mb-0">Check and respond to emails</p>
                                </td>
                                <td>
                                    <span class="badge bg-info">Reminder</span>
                                </td>
                                <td>
                                    <div class="avatar-list-stacked avatar-group-sm">
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-08.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-09.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-10.jpg" alt="img">
                                        </span>
                                    </div>
                                </td>
                                <td>12 Apr 2024</td>
                                <td>
                                    <span class="d-block mb-1">Progress : 65%</span>
                                    <div class="progress progress-xs flex-grow-1 mb-2" style="width: 190px;">
                                        <div class="progress-bar bg-purple rounded" role="progressbar" style="width: 65%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </td>
                                <td>12 Apr 2024</td>
                                <td>
                                    <span class="badge badge-soft-secondary">
                                        Pending
                                    </span>
                                </td>
                                <td>
                                    <div class="d-inline-flex align-items-center">
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_todo">
                                            <i class="ti ti-edit"></i>
                                        </a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal">
                                            <i class="ti ti-trash"></i>
                                        </a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p class="fw-medium text-dark mb-0">Coordinate with department head</p>
                                </td>
                                <td>
                                    <span class="badge bg-danger">Internal</span>
                                </td>
                                <td>
                                    <div class="avatar-list-stacked avatar-group-sm">
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-11.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-12.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-13.jpg" alt="img">
                                        </span>
                                    </div>
                                </td>
                                <td>20 Apr 2024</td>
                                <td>
                                    <span class="d-block mb-1">Progress : 85%</span>
                                    <div class="progress progress-xs flex-grow-1 mb-2" style="width: 190px;">
                                        <div class="progress-bar bg-pink rounded" role="progressbar" style="width: 85%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </td>
                                <td>20 Apr 2024</td>
                                <td>
                                    <span class="badge badge-soft-danger">
                                        Onhold
                                    </span>
                                </td>
                                <td>
                                    <div class="d-inline-flex align-items-center">
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_todo">
                                            <i class="ti ti-edit"></i>
                                        </a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal">
                                            <i class="ti ti-trash"></i>
                                        </a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p class="fw-medium text-dark mb-0">Plan tasks for the next day</p>
                                </td>
                                <td>
                                    <span class="badge bg-info">Social</span>
                                </td>
                                <td>
                                    <div class="avatar-list-stacked avatar-group-sm">
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-14.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-15.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-16.jpg" alt="img">
                                        </span>
                                    </div>
                                </td>
                                <td>06 Jul 2024</td>
                                <td>
                                    <span class="d-block mb-1">Progress : 100%</span>
                                    <div class="progress progress-xs flex-grow-1 mb-2" style="width: 190px;">
                                        <div class="progress-bar bg-success rounded" role="progressbar" style="width: 100%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </td>
                                <td>06 Jul 2024</td>
                                <td>
                                    <span class="badge badge-soft-success">
                                        Completed
                                    </span>
                                </td>
                                <td>
                                    <div class="d-inline-flex align-items-center">
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_todo">
                                            <i class="ti ti-edit"></i>
                                        </a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal">
                                            <i class="ti ti-trash"></i>
                                        </a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p class="fw-medium text-dark mb-0">Finalize project proposal</p>
                                </td>
                                <td>
                                    <span class="badge bg-success">Projects</span>
                                </td>
                                <td>
                                    <div class="avatar-list-stacked avatar-group-sm">
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-17.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-18.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-19.jpg" alt="img">
                                        </span>
                                    </div>
                                </td>
                                <td>02 Sep 2024</td>
                                <td>
                                    <span class="d-block mb-1">Progress : 65%</span>
                                    <div class="progress progress-xs flex-grow-1 mb-2" style="width: 190px;">
                                        <div class="progress-bar bg-danger rounded" role="progressbar" style="width: 65%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </td>
                                <td>02 Sep 2024</td>
                                <td>
                                    <span class="badge badge-soft-danger">
                                        Onhold
                                    </span>
                                </td>
                                <td>
                                    <div class="d-inline-flex align-items-center">
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_todo">
                                            <i class="ti ti-edit"></i>
                                        </a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal">
                                            <i class="ti ti-trash"></i>
                                        </a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p class="fw-medium text-dark mb-0">Submit to supervisor by EOD</p>
                                </td>
                                <td>
                                    <span class="badge bg-info">Reminder</span>
                                </td>
                                <td>
                                    <div class="avatar-list-stacked avatar-group-sm">
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-01.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-02.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-03.jpg" alt="img">
                                        </span>
                                    </div>
                                </td>
                                <td>15 Nov 2024</td>
                                <td>
                                    <span class="d-block mb-1">Progress : 75%</span>
                                    <div class="progress progress-xs flex-grow-1 mb-2" style="width: 190px;">
                                        <div class="progress-bar bg-purple rounded" role="progressbar" style="width: 75%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </td>
                                <td>15 Nov 2024</td>
                                <td>
                                    <span class="badge badge-soft-primary">
                                        Inprogress
                                    </span>
                                </td>
                                <td>
                                    <div class="d-inline-flex align-items-center">
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_todo">
                                            <i class="ti ti-edit"></i>
                                        </a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal">
                                            <i class="ti ti-trash"></i>
                                        </a>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p class="fw-medium text-dark mb-0">Prepare presentation slides</p>
                                </td>
                                <td>
                                    <span class="badge bg-danger">Research</span>
                                </td>
                                <td>
                                    <div class="avatar-list-stacked avatar-group-sm">
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-01.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-02.jpg" alt="img">
                                        </span>
                                        <span class="avatar avatar-rounded">
                                            <img class="border border-white" src="@/assets/img/profiles/avatar-03.jpg" alt="img">
                                        </span>
                                    </div>
                                </td>
                                <td>10 Dec 2024</td>
                                <td>
                                    <span class="d-block mb-1">Progress : 90%</span>
                                    <div class="progress progress-xs flex-grow-1 mb-2" style="width: 190px;">
                                        <div class="progress-bar bg-pink rounded" role="progressbar" style="width: 90%;" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </td>
                                <td>10 Dec 2024</td>
                                <td>
                                    <span class="badge badge-soft-secondary">
                                        Pending
                                    </span>
                                </td>
                                <td>
                                    <div class="d-inline-flex align-items-center">
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_todo">
                                            <i class="ti ti-edit"></i>
                                        </a>
                                        <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal">
                                            <i class="ti ti-trash"></i>
                                        </a>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div> <!-- end table responsive -->                    
                    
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

    <todo-modal></todo-modal>
</template>