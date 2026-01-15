<template>
  <layouts-header></layouts-header>
  <layouts-sidebar></layouts-sidebar>
  <!-- ========================
			Start Page Content
		========================= -->

  <div class="page-wrapper">
    <!-- Start Content -->
    <div class="content pb-0">
      <!-- Page Header -->
      <div>
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb breadcrumb-divide p-0">
            <li class="breadcrumb-item d-flex align-items-center">
              <router-link to="/dashboard/admin-dashboard"
                ><i class="ti ti-home me-1"></i>Home</router-link
              >
            </li>
            <li class="breadcrumb-item active" aria-current="page">Dashboard</li>
          </ol>
        </nav>
      </div>
      <!-- End Page Header -->

      <div class="d-flex align-items-center mb-3 pb-1">
        <router-link to="/dashboard/admin-dashboard-2" class="btn btn-dark fs-14 me-2"
          >Admin Dashboard</router-link
        >
        <router-link
          to="/dashboard/employee-dashboard-2"
          class="btn btn-outline-white bg-light fs-14"
          >Employee Dashboard</router-link
        >
      </div>

      <!-- start row -->
      <div class="row">
        <div class="col-lg-3 col-sm-6">
          <div class="card bg-teal border-0">
            <div class="card-body d-flex align-items-center justify-content-between">
              <div>
                <p class="mb-1 text-white">Employees</p>
                <h4 class="fw-bold text-white mb-0">700</h4>
              </div>
              <div class="avatar avtar-lg bg-white">
                <img
                  src="@/assets/img/icons/dashboard-icon-01.svg"
                  class="w-auto h-auto"
                  alt="Icon"
                />
              </div>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-lg-3 col-sm-6">
          <div class="card bg-primary border-0">
            <div class="card-body d-flex align-items-center justify-content-between">
              <div>
                <p class="mb-1 text-white">Companies</p>
                <h4 class="fw-bold text-white mb-0">30</h4>
              </div>
              <div class="avatar avtar-lg bg-white">
                <img
                  src="@/assets/img/icons/dashboard-icon-02.svg"
                  class="w-auto h-auto"
                  alt="Icon"
                />
              </div>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-lg-3 col-sm-6">
          <div class="card bg-orange border-0">
            <div class="card-body d-flex align-items-center justify-content-between">
              <div>
                <p class="mb-1 text-white">Leaves</p>
                <h4 class="fw-bold text-white mb-0">9</h4>
              </div>
              <div class="avatar avtar-lg bg-white">
                <img
                  src="@/assets/img/icons/dashboard-icon-03.svg"
                  class="w-auto h-auto"
                  alt="Icon"
                />
              </div>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-lg-3 col-sm-6">
          <div class="card bg-success border-0">
            <div class="card-body d-flex align-items-center justify-content-between">
              <div>
                <p class="mb-1 text-white">Salary</p>
                <h4 class="fw-bold text-white mb-0">$5.8M</h4>
              </div>
              <div class="avatar avtar-lg bg-white">
                <img
                  src="@/assets/img/icons/dashboard-icon-04.svg"
                  class="w-auto h-auto"
                  alt="Icon"
                />
              </div>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->
      </div>
      <!-- end row -->

      <!-- start row -->
      <div class="row">
        <div class="col-lg-6">
          <div class="card shadow">
            <div class="card-header">
              <h6 class="fw-bold mb-0">Total Employees</h6>
            </div>
            <div class="card-body">
              <div id="total-employee-chart">
                <apexchart
                  type="donut"
                  height="320"
                  :options="totalemployeeChart.totalEmployee"
                  :series="totalemployeeChart.series"
                ></apexchart>
              </div>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-lg-6">
          <div class="card shadow">
            <div class="card-header">
              <h6 class="fw-bold mb-0">Total Salary By Unit</h6>
            </div>
            <div class="card-body">
              <div id="salary-chart">
                <apexchart
                  type="bar"
                  height="300"
                  :options="salaryChart.salary"
                  :series="salaryChart.series"
                ></apexchart>
              </div>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->
      </div>
      <!-- end row -->

      <!-- start row -->
      <div class="row">
        <div class="col-xl-4 d-flex">
          <div class="card shadow flex-fill">
            <div class="card-header d-flex align-items-center justify-content-between">
              <h6 class="fw-bold mb-0">Team Leads</h6>
              <router-link to="/manage-team-lead" class="btn btn-sm btn-outline-white"
                >Manage Team</router-link
              >
            </div>
            <div class="card-body">
              <div class="card lead-card border-0 mb-3">
                <div class="card-body p-0 d-flex align-items-center">
                  <div class="rounded border bg-white flex-fill p-2">
                    <div class="d-flex align-items-center p-1">
                      <router-link
                        to="/employees/employee-details"
                        class="avatar avatar-sm avatar-rounded"
                      >
                        <img src="@/assets/img/managers/manager-01.jpg" alt="img" />
                      </router-link>
                      <div class="ms-2">
                        <h6 class="fs-14 mb-1">
                          <router-link to="/employees/employee-details"
                            >Braun Kelton</router-link
                          >
                        </h6>
                        <p class="fs-13 mb-0">PHP</p>
                      </div>
                    </div>
                  </div>
                  <div class="d-inline-flex action-hover">
                    <a
                      href="javascript:void(0);"
                      class="btn btn-icon btn-sm btn-outline-white border-0"
                      data-bs-toggle="modal"
                      data-bs-target="#delete_modal"
                      ><i class="ti ti-trash"></i
                    ></a>
                    <a
                      href="javascript:void(0);"
                      class="btn btn-icon btn-sm btn-outline-white border-0"
                      data-bs-toggle="modal"
                      data-bs-target="#edit_modal"
                      ><i class="ti ti-edit"></i
                    ></a>
                  </div>
                </div>
                <!-- end card body -->
              </div>
              <!-- end card -->

              <div class="card lead-card border-0 mb-3">
                <div class="card-body p-0 d-flex align-items-center">
                  <div class="rounded border bg-white flex-fill p-2">
                    <div class="d-flex align-items-center p-1">
                      <router-link
                        to="/employees/employee-details"
                        class="avatar avatar-sm avatar-rounded"
                      >
                        <img src="@/assets/img/managers/manager-02.jpg" alt="img" />
                      </router-link>
                      <div class="ms-2">
                        <h6 class="fs-14 mb-1">
                          <router-link to="/employees/employee-details"
                            >Sarah Michelle</router-link
                          >
                        </h6>
                        <p class="fs-13 mb-0">IOS</p>
                      </div>
                    </div>
                  </div>
                  <div class="d-inline-flex action-hover">
                    <a
                      href="javascript:void(0);"
                      class="btn btn-icon btn-sm btn-outline-white border-0"
                      data-bs-toggle="modal"
                      data-bs-target="#delete_modal"
                      ><i class="ti ti-trash"></i
                    ></a>
                    <a
                      href="javascript:void(0);"
                      class="btn btn-icon btn-sm btn-outline-white border-0"
                      data-bs-toggle="modal"
                      data-bs-target="#edit_modal"
                      ><i class="ti ti-edit"></i
                    ></a>
                  </div>
                </div>
                <!-- end card body -->
              </div>
              <!-- end card -->

              <div class="card lead-card border-0 mb-3">
                <div class="card-body p-0 d-flex align-items-center">
                  <div class="rounded border bg-white flex-fill p-2">
                    <div class="d-flex align-items-center p-1">
                      <router-link
                        to="/employees/employee-details"
                        class="avatar avatar-sm avatar-rounded"
                      >
                        <img src="@/assets/img/managers/manager-03.jpg" alt="img" />
                      </router-link>
                      <div class="ms-2">
                        <h6 class="fs-14 mb-1">
                          <router-link to="/employees/employee-details"
                            >Daniel Patrick</router-link
                          >
                        </h6>
                        <p class="fs-13 mb-0">HTML</p>
                      </div>
                    </div>
                  </div>
                  <div class="d-inline-flex action-hover">
                    <a
                      href="javascript:void(0);"
                      class="btn btn-icon btn-sm btn-outline-white border-0"
                      data-bs-toggle="modal"
                      data-bs-target="#delete_modal"
                      ><i class="ti ti-trash"></i
                    ></a>
                    <a
                      href="javascript:void(0);"
                      class="btn btn-icon btn-sm btn-outline-white border-0"
                      data-bs-toggle="modal"
                      data-bs-target="#edit_modal"
                      ><i class="ti ti-edit"></i
                    ></a>
                  </div>
                </div>
                <!-- end card body -->
              </div>
              <!-- end card -->

              <div class="card lead-card border-0 mb-0">
                <div class="card-body p-0 d-flex align-items-center">
                  <div class="rounded border bg-white flex-fill p-2">
                    <div class="d-flex align-items-center p-1">
                      <router-link
                        to="/employees/employee-details"
                        class="avatar avatar-sm avatar-rounded"
                      >
                        <img src="@/assets/img/managers/manager-04.jpg" alt="img" />
                      </router-link>
                      <div class="ms-2">
                        <h6 class="fs-14 mb-1">
                          <router-link to="/employees/employee-details"
                            >Emily Lauren</router-link
                          >
                        </h6>
                        <p class="fs-13 mb-0">UI/UX</p>
                      </div>
                    </div>
                  </div>
                  <div class="d-inline-flex action-hover">
                    <a
                      href="javascript:void(0);"
                      class="btn btn-icon btn-sm btn-outline-white border-0"
                      data-bs-toggle="modal"
                      data-bs-target="#delete_modal"
                      ><i class="ti ti-trash"></i
                    ></a>
                    <a
                      href="javascript:void(0);"
                      class="btn btn-icon btn-sm btn-outline-white border-0"
                      data-bs-toggle="modal"
                      data-bs-target="#edit_modal"
                      ><i class="ti ti-edit"></i
                    ></a>
                  </div>
                </div>
                <!-- end card body -->
              </div>
              <!-- end card -->
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-xl-4 d-flex">
          <div class="card shadow flex-fill">
            <div class="card-header d-flex align-items-center justify-content-between">
              <h6 class="fw-bold mb-0">Recent Activities</h6>
              <a href="#" class="btn btn-sm btn-icon btn-outline-white border-0"
                ><i class="ti ti-refresh"></i
              ></a>
            </div>
            <div class="card-body">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="d-flex align-items-center">
                  <router-link
                    to="/employees/employee-details"
                    class="avatar avatar-sm avatar-rounded flex-shrink-0"
                  >
                    <img src="@/assets/img/employees/employee-01.jpg" alt="img" />
                  </router-link>
                  <div class="ms-2">
                    <h6 class="fs-14 mb-1">
                      <router-link to="/employees/employee-details"
                        >John Carter</router-link
                      >
                    </h6>
                    <p class="fs-13 mb-0 text-truncate">
                      Added New Project HRMS Dashboard
                    </p>
                  </div>
                </div>
                <span class="badge badge-soft-primary"
                  ><i class="ti ti-clock-hour-3 me-1"></i>06:20 PM</span
                >
              </div>
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="d-flex align-items-center">
                  <router-link
                    to="/employees/employee-details"
                    class="avatar avatar-sm avatar-rounded flex-shrink-0"
                  >
                    <img src="@/assets/img/employees/employee-02.jpg" alt="img" />
                  </router-link>
                  <div class="ms-2">
                    <h6 class="fs-14 mb-1">
                      <router-link to="/employees/employee-details"
                        >Sophia White</router-link
                      >
                    </h6>
                    <p class="fs-13 mb-0 text-truncate">Commented on Uploaded Document</p>
                  </div>
                </div>
                <span class="badge badge-soft-primary"
                  ><i class="ti ti-clock-hour-3 me-1"></i>04:00 PM</span
                >
              </div>
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="d-flex align-items-center">
                  <router-link
                    to="/employees/employee-details"
                    class="avatar avatar-sm avatar-rounded flex-shrink-0"
                  >
                    <img src="@/assets/img/employees/employee-03.jpg" alt="img" />
                  </router-link>
                  <div class="ms-2">
                    <h6 class="fs-14 mb-1">
                      <router-link to="/employees/employee-details"
                        >Michael Johnson</router-link
                      >
                    </h6>
                    <p class="fs-13 mb-0 text-truncate">Approved Task Projects</p>
                  </div>
                </div>
                <span class="badge badge-soft-primary"
                  ><i class="ti ti-clock-hour-3 me-1"></i>02:30 PM</span
                >
              </div>
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="d-flex align-items-center">
                  <router-link
                    to="/employees/employee-details"
                    class="avatar avatar-sm avatar-rounded flex-shrink-0"
                  >
                    <img src="@/assets/img/employees/employee-04.jpg" alt="img" />
                  </router-link>
                  <div class="ms-2">
                    <h6 class="fs-14 mb-1">
                      <router-link to="/employees/employee-details"
                        >Emily Clark</router-link
                      >
                    </h6>
                    <p class="fs-13 mb-0 text-truncate">
                      Requesting Access to Module Tickets
                    </p>
                  </div>
                </div>
                <span class="badge badge-soft-primary"
                  ><i class="ti ti-clock-hour-3 me-1"></i>12:10 PM</span
                >
              </div>
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="d-flex align-items-center">
                  <router-link
                    to="/employees/employee-details"
                    class="avatar avatar-sm avatar-rounded flex-shrink-0"
                  >
                    <img src="@/assets/img/employees/employee-05.jpg" alt="img" />
                  </router-link>
                  <div class="ms-2">
                    <h6 class="fs-14 mb-1">
                      <router-link to="/employees/employee-details"
                        >David Anderson</router-link
                      >
                    </h6>
                    <p class="fs-13 mb-0 text-truncate">Downloaded App Reports</p>
                  </div>
                </div>
                <span class="badge badge-soft-primary"
                  ><i class="ti ti-clock-hour-3 me-1"></i>10:40 AM</span
                >
              </div>
              <div class="d-flex align-items-center justify-content-between">
                <div class="d-flex align-items-center">
                  <router-link
                    to="/employees/employee-details"
                    class="avatar avatar-sm avatar-rounded flex-shrink-0"
                  >
                    <img src="@/assets/img/employees/employee-06.jpg" alt="img" />
                  </router-link>
                  <div class="ms-2">
                    <h6 class="fs-14 mb-1">
                      <router-link to="/employees/employee-details"
                        >Olivia Haris</router-link
                      >
                    </h6>
                    <p class="fs-13 mb-0 text-truncate">
                      Completed ticket module in HRMS
                    </p>
                  </div>
                </div>
                <span class="badge badge-soft-primary"
                  ><i class="ti ti-clock-hour-3 me-1"></i>09:50 AM</span
                >
              </div>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-xl-4 d-flex">
          <div class="card shadow flex-fill">
            <div class="card-header d-flex align-items-center justify-content-between">
              <h6 class="fw-bold mb-0">Upcoming Leaves</h6>
              <router-link to="/leaves" class="btn btn-sm btn-outline-white"
                >Manage Leave</router-link
              >
            </div>
            <div class="card-body">
              <div class="table-responsive">
                <table class="table table-nowrap border">
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div class="d-flex align-items-center">
                          <router-link
                            to="/employees/employee-details"
                            class="avatar avatar-sm avatar-rounded"
                          >
                            <img src="@/assets/img/employees/employee-09.jpg" alt="img" />
                          </router-link>
                          <div class="ms-2">
                            <h6 class="fs-14 mb-0">
                              <router-link to="/employees/employee-details"
                                >Daniel Martinz</router-link
                              >
                            </h6>
                          </div>
                        </div>
                      </td>
                      <td>17 Apr 2025</td>
                    </tr>
                    <tr>
                      <td>
                        <div class="d-flex align-items-center">
                          <router-link
                            to="/employees/employee-details"
                            class="avatar avatar-sm avatar-rounded"
                          >
                            <img src="@/assets/img/employees/employee-04.jpg" alt="img" />
                          </router-link>
                          <div class="ms-2">
                            <h6 class="fs-14 mb-0">
                              <router-link to="/employees/employee-details"
                                >Emily Clark</router-link
                              >
                            </h6>
                          </div>
                        </div>
                      </td>
                      <td>20 Apr 2025</td>
                    </tr>
                    <tr>
                      <td>
                        <div class="d-flex align-items-center">
                          <router-link
                            to="/employees/employee-details"
                            class="avatar avatar-sm avatar-rounded"
                          >
                            <img src="@/assets/img/managers/manager-03.jpg" alt="img" />
                          </router-link>
                          <div class="ms-2">
                            <h6 class="fs-14 mb-0">
                              <router-link to="/employees/employee-details"
                                >Daniel Patrick</router-link
                              >
                            </h6>
                          </div>
                        </div>
                      </td>
                      <td>22 Apr 2025</td>
                    </tr>
                    <tr>
                      <td>
                        <div class="d-flex align-items-center">
                          <a
                            href="javascript:void(0);"
                            class="avatar avatar-sm avatar-rounded"
                          >
                            <img src="@/assets/img/employees/employee-02.jpg" alt="img" />
                          </a>
                          <div class="ms-2">
                            <h6 class="fs-14 mb-0">
                              <a href="javascript:void(0);">Sophia White</a>
                            </h6>
                          </div>
                        </div>
                      </td>
                      <td>28 Apr 2025</td>
                    </tr>
                    <tr>
                      <td>
                        <div class="d-flex align-items-center">
                          <router-link
                            to="/employees/employee-details"
                            class="avatar avatar-sm avatar-rounded"
                          >
                            <img src="@/assets/img/managers/manager-09.jpg" alt="img" />
                          </router-link>
                          <div class="ms-2">
                            <h6 class="fs-14 mb-0">
                              <router-link to="/employees/employee-details"
                                >Madison Andrew</router-link
                              >
                            </h6>
                          </div>
                        </div>
                      </td>
                      <td>30 Apr 2025</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->
      </div>
      <!-- end row -->
    </div>
    <!-- End Content -->

    <!-- Footer Start -->
    <div
      class="footer d-flex align-items-center justify-content-between flex-column flex-sm-row row-gap-2 border-top py-2 px-3"
    >
      <p class="text-dark mb-0">
        2025 &copy; <a href="javascript:void(0);" class="link-primary">Dleo HR</a>, All
        Rights Reserved
      </p>
      <p class="text-dark mb-0">
        Design & Developed by
        <a href="https://dreamstechnologies.com/" target="_blank" class="link-primary"
          >Dreams Technologies</a
        >
      </p>
    </div>
    <!-- Footer End -->
  </div>

  <!-- ========================
			End Page Content
		========================= -->

  <div class="modal fade" id="edit_modal">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <div class="page-title">
            <h6 class="fw-bold mb-0">Edit Role</h6>
          </div>
          <button
            type="button"
            class="btn-close custom-btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          >
            <i class="ti ti-x"></i>
          </button>
        </div>
        <form>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label"
                >Role Name <span class="text-danger">*</span></label
              >
              <input type="text" class="form-control" value="Admin" />
            </div>
            <div class="mb-3">
              <label class="form-label"
                >Category <span class="text-danger">*</span></label
              >
              <vue3-select
                v-model="selected"
                :options="LeavTypOne"
                placeholder="Select"
              />
            </div>
            <div>
              <label class="form-label">Description</label>
              <textarea class="form-control" rows="3">
Admin handles daily operations, user management, and data maintenance.</textarea
              >
            </div>
          </div>
          <div class="modal-footer">
            <div class="d-flex align-items-center justify-content-end">
              <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary">Save Changes</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
  <!-- end modal -->

  <!-- Start Modal  -->
  <div class="modal fade" id="delete_modal">
    <div class="modal-dialog modal-dialog-centered modal-sm">
      <div class="modal-content">
        <div class="modal-body text-center">
          <div class="mb-3">
            <span class="avatar bg-danger"><i class="ti ti-trash fs-24"></i></span>
          </div>
          <h6 class="mb-1">Delete Confirmation</h6>
          <p class="mb-3">Are you sure want to delete role?</p>
          <div class="d-flex justify-content-center">
            <a
              href="javascript:void(0);"
              class="btn btn-outline-white w-100 me-2"
              data-bs-dismiss="modal"
              >Cancel</a
            >
            <router-link to="/dashboard/admin-dashboard" class="btn btn-danger w-100"
              >Yes, Delete</router-link
            >
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- End Modal  -->
</template>
<script>
import { totalemployeeChart, salaryChart } from "./data";
export default {
  data() {
    return {
      totalemployeeChart: totalemployeeChart,
      salaryChart: salaryChart,
      selected: "Account Roles",
      LeavTypOne: [
        { label: "Select", value: "Select" },
        { label: "Account Roles", value: "Account Roles" },
        { label: "Leadership Roles", value: "Leadership Roles" },
      ],
    };
  },
};
</script>
