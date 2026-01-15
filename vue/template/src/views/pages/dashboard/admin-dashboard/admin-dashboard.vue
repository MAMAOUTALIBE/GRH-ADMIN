<template>
  <layouts-header></layouts-header>
  <layouts-sidebar></layouts-sidebar>
  <!-- ========================
			Start Page Content
		========================= -->

  <div class="page-wrapper">
    <!-- Start Content -->
    <div class="content pb-0">
      <!-- start row -->
      <div class="row">
        <div class="col-lg-8 col-xl-9">
          <div class="card">
            <div class="card-body">
              <div class="d-flex align-items-center justify-content-between">
                <nav aria-label="breadcrumb">
                  <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                    <li class="breadcrumb-item d-flex align-items-center">
                      <router-link to="/dashboard/admin-dashboard">Home</router-link>
                    </li>
                    <li class="breadcrumb-item fw-medium active" aria-current="page">
                      Dashboard
                    </li>
                  </ol>
                </nav>
                <h5 class="fw-bold mb-0">Admin Dashboard</h5>
              </div>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->

          <!-- start row -->
          <div class="row">
            <div class="col-md-6 col-xl-3 d-flex">
              <div class="card flex-fill">
                <div class="card-body">
                  <div class="d-flex align-items-center justify-content-between">
                    <div>
                      <div class="avatar avtar-lg bg-teal mb-2">
                        <img
                          src="@/assets/img/icons/dashboard-card-icon-01.svg"
                          class="w-auto h-auto"
                          alt="Icon"
                        />
                      </div>
                      <h6 class="fs-14 fw-semibold mb-0">Employees</h6>
                    </div>
                    <div id="circle_chart_1">
                      <apexchart
                        type="radialBar"
                        height="70"
                        width="80"
                        :options="circleChart1.Circle1"
                        :series="circleChart1.series"
                      ></apexchart>
                    </div>
                  </div>
                </div>
                <!-- end card body -->
              </div>
              <!-- end card -->
            </div>
            <!-- end col -->

            <div class="col-md-6 col-xl-3 d-flex">
              <div class="card flex-fill">
                <div class="card-body">
                  <div class="d-flex align-items-center justify-content-between">
                    <div>
                      <div class="avatar avtar-lg bg-warning mb-2">
                        <img
                          src="@/assets/img/icons/dashboard-card-icon-01.svg"
                          class="w-auto h-auto"
                          alt="Icon"
                        />
                      </div>
                      <h6 class="fs-14 fw-semibold mb-0">Companies</h6>
                    </div>
                    <div id="circle_chart_2">
                      <apexchart
                        type="radialBar"
                        height="70"
                        width="80"
                        :options="circleChart2.Circle2"
                        :series="circleChart2.series"
                      ></apexchart>
                    </div>
                  </div>
                </div>
                <!-- end card body -->
              </div>
              <!-- end card -->
            </div>
            <!-- end col -->

            <div class="col-md-6 col-xl-3 d-flex">
              <div class="card flex-fill">
                <div class="card-body">
                  <div class="d-flex align-items-center justify-content-between">
                    <div>
                      <div class="avatar avtar-lg bg-orange mb-2">
                        <img
                          src="@/assets/img/icons/dashboard-card-icon-01.svg"
                          class="w-auto h-auto"
                          alt="Icon"
                        />
                      </div>
                      <h6 class="fs-14 fw-semibold mb-0">Leaves</h6>
                    </div>
                    <div id="circle_chart_3">
                      <apexchart
                        type="radialBar"
                        height="70"
                        width="80"
                        :options="circleChart3.Circle3"
                        :series="circleChart3.series"
                      ></apexchart>
                    </div>
                  </div>
                </div>
                <!-- end card body -->
              </div>
              <!-- end card -->
            </div>
            <!-- end col -->

            <div class="col-md-6 col-xl-3 d-flex">
              <div class="card flex-fill">
                <div class="card-body">
                  <div class="d-flex align-items-center justify-content-between">
                    <div>
                      <div class="avatar avtar-lg bg-teal mb-2">
                        <img
                          src="@/assets/img/icons/dashboard-card-icon-01.svg"
                          class="w-auto h-auto"
                          alt="Icon"
                        />
                      </div>
                      <h6 class="fs-14 fw-semibold mb-0">Salary</h6>
                    </div>
                    <div id="circle_chart_7">
                      <apexchart
                        type="radialBar"
                        height="70"
                        width="80"
                        :options="circleChart7.Circle7"
                        :series="circleChart7.series"
                      ></apexchart>
                    </div>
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
            <div class="col-md-6 col-xl-4 d-flex">
              <div class="card flex-fill">
                <div class="card-body">
                  <div class="d-flex align-items-center justify-content-between">
                    <div>
                      <div class="mb-1">
                        <p class="mb-1 text-dark">Total Applications</p>
                        <h6 class="fs-16 fw-semibold mb-1">5,358</h6>
                      </div>
                      <p class="fs-12 text-truncate text-dark mb-0">
                        <span class="text-success me-1"
                          ><i class="ti ti-trending-up"></i></span
                        >+1.4% from last week
                      </p>
                    </div>
                    <div id="circle_chart_4">
                      <apexchart
                        type="radialBar"
                        height="70"
                        width="80"
                        :options="circleChart4.Circle4"
                        :series="circleChart4.series"
                      ></apexchart>
                    </div>
                  </div>
                </div>
                <!-- end card body -->
              </div>
              <!-- end card -->
            </div>
            <!-- end col -->

            <div class="col-md-6 col-xl-4 d-flex">
              <div class="card flex-fill">
                <div class="card-body">
                  <div class="d-flex align-items-center justify-content-between">
                    <div>
                      <div class="mb-1">
                        <p class="mb-1 text-dark">Total Shortlisted</p>
                        <h6 class="fs-16 fw-semibold mb-1">4,280</h6>
                      </div>
                      <p class="fs-12 text-truncate text-dark mb-0">
                        <span class="text-success me-1"
                          ><i class="ti ti-trending-up"></i></span
                        >+1.4% from last week
                      </p>
                    </div>
                    <div id="circle_chart_5">
                      <apexchart
                        type="radialBar"
                        height="70"
                        width="80"
                        :options="circleChart5.Circle5"
                        :series="circleChart5.series"
                      ></apexchart>
                    </div>
                  </div>
                </div>
                <!-- end card body -->
              </div>
              <!-- end card -->
            </div>
            <!-- end col -->

            <div class="col-md-6 col-xl-4 d-flex">
              <div class="card flex-fill">
                <div class="card-body">
                  <div class="d-flex align-items-center justify-content-between">
                    <div>
                      <div class="mb-1">
                        <p class="mb-1 text-dark">Total Rejected</p>
                        <h6 class="fs-16 fw-semibold mb-1">1078</h6>
                      </div>
                      <p class="fs-12 text-truncate tex-dark mb-0">
                        <span class="text-success me-1"
                          ><i class="ti ti-trending-up"></i></span
                        >+1.4% from last week
                      </p>
                    </div>
                    <div id="circle_chart_6"></div>
                    <apexchart
                      type="radialBar"
                      height="70"
                      width="80"
                      :options="circleChart6.Circle6"
                      :series="circleChart6.series"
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
        </div>
        <!-- end col -->

        <div class="col-lg-4 col-xl-3">
          <div class="card">
            <div class="card-body">
              <div class="index-profile text-center">
                <img
                  src="@/assets/img/users/user-05.jpg"
                  alt="img"
                  class="avatar avatar-xxl rounded-circle shadow"
                />
                <div class="text-center mb-0">
                  <h5 class="fw-bold mb-1">Welcome Admin</h5>
                  <p class="mb-0">17 Apr 2025</p>
                </div>
              </div>
              <div class="index-profile-links">
                <router-link to="/dashboard/admin-dashboard" class="dashboard-toggle active"
                  >Admin Dashboard</router-link
                >
                <router-link to="/dashboard/employee-dashboard" class="dashboard-toggle"
                  >Employee Dashboard</router-link
                >
              </div>
            </div>
          </div>
        </div>
        <!-- end col -->
      </div>
      <!-- end row -->

      <!-- start row -->
      <div class="row">
        <div class="col-md-6 col-xl-4 d-flex">
          <div class="card flex-fill">
            <div class="card-header">
              <h5 class="fw-bold mb-0">Total Employees</h5>
            </div>
            <div class="card-body">
              <div class="d-flex justify-content-center">
                <div id="polarchart">
                  <apexchart
                    type="polarArea"
                    height="400"
                    width="330"
                    :options="polarchart.Polar"
                    :series="polarchart.series"
                  ></apexchart>
                </div>
              </div>
              <div class="row">
                <div class="col-6">
                  <h6 class="fs-14 mb-3">
                    <i class="ti ti-square-filled text-indigo me-1"></i>Design
                  </h6>
                  <h6 class="fs-14 mb-0">
                    <i class="ti ti-square-filled text-warning me-1"></i>Development
                  </h6>
                </div>
                <div class="col-6">
                  <h6 class="fs-14 mb-3">
                    <i class="ti ti-square-filled text-success me-1"></i>Business
                  </h6>
                  <h6 class="fs-14 mb-0">
                    <i class="ti ti-square-filled text-orange me-1"></i>Testing
                  </h6>
                </div>
              </div>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-md-6 col-xl-5 d-flex">
          <div class="card flex-fill">
            <div class="card-header">
              <h5 class="fw-bold mb-0">Total Applications</h5>
            </div>
            <div class="card-body">
              <div class="mb-2">
                <div id="applications_chart">
                  <apexchart
                    type="donut"
                    height="320"
                    :options="applicationsChart.applications"
                    :series="applicationsChart.series"
                  ></apexchart>
                </div>
              </div>
              <div class="row">
                <div class="col-6">
                  <div class="d-flex align-items-center justify-content-between mb-3">
                    <h6 class="fs-14 mb-0">
                      <i class="ti ti-square-filled text-indigo me-1"></i>Total
                    </h6>
                    <div class="d-flex">
                      <span class="span-divider me-3">5358</span>
                      <span>44%</span>
                    </div>
                  </div>
                  <div class="d-flex align-items-center justify-content-between">
                    <h6 class="fs-14 mb-0">
                      <i class="ti ti-square-filled text-warning me-1"></i>Shortlisted
                    </h6>
                    <div class="d-flex">
                      <span class="span-divider me-3">857</span>
                      <span>16%</span>
                    </div>
                  </div>
                </div>
                <div class="col-6">
                  <div class="d-flex align-items-center justify-content-between mb-3">
                    <h6 class="fs-14 mb-0">
                      <i class="ti ti-square-filled text-success me-1"></i>Selected
                    </h6>
                    <div class="d-flex">
                      <span class="span-divider me-3">1714</span>
                      <span>32%</span>
                    </div>
                  </div>
                  <div class="d-flex align-items-center justify-content-between">
                    <h6 class="fs-14 mb-0">
                      <i class="ti ti-square-filled text-orange me-1"></i>Rejected
                    </h6>
                    <div class="d-flex">
                      <span class="span-divider me-3">428</span>
                      <span>08%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-md-12 col-xl-3 d-flex">
          <div class="card flex-fill">
            <div class="card-header">
              <h5 class="fw-bold mb-0">Employee Strucuture</h5>
            </div>
            <div class="card-body">
              <div
                class="d-flex d-xl-block align-items-center justify-content-center text-center"
              >
                <div>
                  <div id="chart_male">
                    <apexchart
                      type="radialBar"
                      height="170"
                      :options="chartMale.Male"
                      :series="chartMale.series"
                    ></apexchart>
                  </div>
                  <p class="text-center fw-semibold text-dark mb-0">Male</p>
                </div>
                <div>
                  <div id="chart_female">
                    <apexchart
                      type="radialBar"
                      height="170"
                      :options="chartFemale.Female"
                      :series="chartFemale.series"
                    ></apexchart>
                  </div>
                  <p class="text-center fw-semibold text-dark mb-0">Female</p>
                </div>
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
        <div class="col-lg-5 d-flex">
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

        <div class="col-lg-7 d-flex">
          <div class="card shadow flex-fill">
            <div class="card-header d-flex align-items-center justify-content-between">
              <h6 class="fw-bold mb-0">Team Leads</h6>
              <router-link to="/manage-team-lead" class="btn btn-sm btn-outline-white"
                >Manage Team</router-link
              >
            </div>
            <div class="card-body">
              <div class="table-responsive">
                <table class="table table-nowrap border">
                  <thead>
                    <tr>
                      <th>Lead Name</th>
                      <th>Team</th>
                      <th>Email</th>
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
                            <img src="@/assets/img/employees/employee-03.jpg" alt="img" />
                          </router-link>
                          <div class="ms-2">
                            <h6 class="fs-14 mb-0">
                              <router-link to="/employees/employee-details"
                                >Braun Kelton</router-link
                              >
                            </h6>
                          </div>
                        </div>
                      </td>
                      <td><span class="badge badge-md badge-soft-teal">PHP</span></td>
                      <td>braun@example.com</td>
                    </tr>
                    <tr>
                      <td>
                        <div class="d-flex align-items-center">
                          <router-link
                            to="/employees/employee-details"
                            class="avatar avatar-sm avatar-rounded"
                          >
                            <img src="@/assets/img/employees/employee-06.jpg" alt="img" />
                          </router-link>
                          <div class="ms-2">
                            <h6 class="fs-14 mb-0">
                              <router-link to="/employees/employee-details"
                                >Sarah Michelle</router-link
                              >
                            </h6>
                          </div>
                        </div>
                      </td>
                      <td><span class="badge badge-md badge-soft-pink">IOS</span></td>
                      <td>sarah@example.com</td>
                    </tr>
                    <tr>
                      <td>
                        <div class="d-flex align-items-center">
                          <router-link
                            to="/employees/employee-details"
                            class="avatar avatar-sm avatar-rounded"
                          >
                            <img src="@/assets/img/managers/manager-07.jpg" alt="img" />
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
                      <td><span class="badge badge-md badge-soft-orange">HTML</span></td>
                      <td>daniel@example.com</td>
                    </tr>
                    <tr>
                      <td>
                        <div class="d-flex align-items-center">
                          <a
                            href="javascript:void(0);"
                            class="avatar avatar-sm avatar-rounded"
                          >
                            <img src="@/assets/img/employees/employee-08.jpg" alt="img" />
                          </a>
                          <div class="ms-2">
                            <h6 class="fs-14 mb-0">
                              <a href="javascript:void(0);">Emily Clark</a>
                            </h6>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span class="badge badge-md badge-soft-success">UI/UX</span>
                      </td>
                      <td>emily@example.com</td>
                    </tr>
                    <tr>
                      <td>
                        <div class="d-flex align-items-center">
                          <router-link
                            to="/employees/employee-details"
                            class="avatar avatar-sm avatar-rounded"
                          >
                            <img src="@/assets/img/managers/manager-05.jpg" alt="img" />
                          </router-link>
                          <div class="ms-2">
                            <h6 class="fs-14 mb-0">
                              <router-link to="/employees/employee-details"
                                >Ryan Christopher</router-link
                              >
                            </h6>
                          </div>
                        </div>
                      </td>
                      <td><span class="badge badge-md badge-soft-info">React</span></td>
                      <td>ryan@example.com</td>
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

        <div class="col-lg-7 d-flex">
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
                      <th>Type</th>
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
                      <td>
                        <span class="badge badge-md badge-soft-teal">Sick Leave</span>
                      </td>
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
                      <td>
                        <span class="badge badge-md badge-soft-primary"
                          >Casual Leave</span
                        >
                      </td>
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
                      <td>
                        <span class="badge badge-md badge-soft-orange">Annual Leave</span>
                      </td>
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
                      <td>
                        <span class="badge badge-md badge-soft-teal">Sick Leave</span>
                      </td>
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
                      <td>
                        <span class="badge badge-md badge-soft-primary"
                          >Casual Leave</span
                        >
                      </td>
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

        <div class="col-lg-5 d-flex">
          <div class="card shadow flex-fill">
            <div class="card-header d-flex align-items-center justify-content-between">
              <h6 class="mb-0 fw-bold">Today</h6>
              <a href="#" class="btn btn-sm btn-icon btn-outline-white border-0"
                ><i class="ti ti-refresh"></i
              ></a>
            </div>
            <div class="card-body">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="d-flex align-items-center">
                  <span
                    class="avatar avatar-sm bg-soft-primary rounded-circle text-primary flex-shrink-0 me-2"
                  >
                    <i class="ti ti-cake fs-16"></i>
                  </span>
                  <p class="mb-0">Daniel Martinz’s Birthday</p>
                </div>
                <span class="avatar avatar-sm avatar-rounded"
                  ><img src="@/assets/img/employees/employee-10.jpg" alt=""
                /></span>
              </div>
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="d-flex align-items-center">
                  <span
                    class="avatar avatar-sm bg-soft-primary rounded-circle text-primary flex-shrink-0 me-2"
                  >
                    <i class="ti ti-cake fs-16"></i>
                  </span>
                  <p class="mb-0">Amelia Curr’s Birthday</p>
                </div>
                <span class="avatar avatar-sm avatar-rounded"
                  ><img src="@/assets/img/employees/employee-09.jpg" alt=""
                /></span>
              </div>
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="d-flex align-items-center">
                  <span
                    class="avatar avatar-sm bg-soft-primary rounded-circle text-primary flex-shrink-0 me-2"
                  >
                    <i class="ti ti-cake fs-16"></i>
                  </span>
                  <p class="mb-0">Emma Lewis’s Birthday</p>
                </div>
                <span class="avatar avatar-sm avatar-rounded"
                  ><img src="@/assets/img/employees/employee-08.jpg" alt=""
                /></span>
              </div>
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="d-flex align-items-center">
                  <span
                    class="avatar avatar-sm bg-soft-secondary rounded-circle text-secondary flex-shrink-0 me-2"
                  >
                    <i class="ti ti-calendar-star fs-16"></i>
                  </span>
                  <p class="mb-0">Madison Andrew is off sick today</p>
                </div>
                <span class="avatar avatar-sm avatar-rounded"
                  ><img src="@/assets/img/managers/manager-09.jpg" alt=""
                /></span>
              </div>
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="d-flex align-items-center">
                  <span
                    class="avatar avatar-sm bg-soft-secondary rounded-circle text-secondary flex-shrink-0 me-2"
                  >
                    <i class="ti ti-calendar-star fs-16"></i>
                  </span>
                  <p class="mb-0">Victoria Celestie is off sick today</p>
                </div>
                <span class="avatar avatar-sm avatar-rounded"
                  ><img src="@/assets/img/managers/manager-10.jpg" alt=""
                /></span>
              </div>
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="d-flex align-items-center">
                  <span
                    class="avatar avatar-sm bg-soft-secondary rounded-circle text-secondary flex-shrink-0 me-2"
                  >
                    <i class="ti ti-calendar-star fs-16"></i>
                  </span>
                  <p class="mb-0">Daniel Patrick is off sick today</p>
                </div>
                <span class="avatar avatar-sm avatar-rounded"
                  ><img src="@/assets/img/managers/manager-03.jpg" alt=""
                /></span>
              </div>
              <div class="d-flex align-items-center justify-content-between">
                <div class="d-flex align-items-center">
                  <span
                    class="avatar avatar-sm bg-soft-secondary rounded-circle text-secondary flex-shrink-0 me-2"
                  >
                    <i class="ti ti-calendar-star fs-16"></i>
                  </span>
                  <p class="mb-0">Jessica Renee is off sick today</p>
                </div>
                <span class="avatar avatar-sm avatar-rounded"
                  ><img src="@/assets/img/managers/manager-06.jpg" alt=""
                /></span>
              </div>
            </div>
          </div>
        </div>
        <!-- end col -->

        <div class="col-xl-5 d-flex">
          <div class="card shadow flex-fill">
            <div class="card-header d-flex align-items-center justify-content-between">
              <h6 class="fw-bold mb-0">To Do List</h6>
              <router-link
                to="/applications/todo-list"
                class="btn btn-sm btn-outline-white"
                >View All</router-link
              >
            </div>
            <div class="card-body">
              <div
                class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3"
              >
                <div class="d-flex align-items-center">
                  <input
                    type="checkbox"
                    id="check_1"
                    class="form-check-input me-2"
                    checked
                  />
                  <label for="check_1">
                    <span class="d-flex align-items-center mb-1">
                      <span
                        class="fs-14 fw-semibold text-dark text-decoration-line-through me-2"
                        >New Employee Intro</span
                      >
                      <span class="badge badge-md badge-soft-danger">High</span>
                    </span>
                    <span class="fs-13 mb-0">Scheduled for 04:00 PM on 18 Apr 2025</span>
                  </label>
                </div>
                <a
                  href="javascript:void(0);"
                  class="btn btn-icon btn-sm btn-outline-white"
                  data-bs-toggle="modal"
                  data-bs-target="#delete_modal"
                  ><i class="ti ti-trash"></i
                ></a>
              </div>
              <div
                class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3"
              >
                <div class="d-flex align-items-center">
                  <input type="checkbox" id="check_2" class="form-check-input me-2" />
                  <label for="check_2">
                    <span class="d-flex align-items-center mb-1">
                      <span class="fs-14 fw-semibold text-dark me-2"
                        >New Employee Intro</span
                      >
                      <span class="badge badge-md badge-soft-info">Medium</span>
                    </span>
                    <span class="fs-13 mb-0">Scheduled for 04:00 PM on 18 Apr 2025</span>
                  </label>
                </div>
                <a
                  href="javascript:void(0);"
                  class="btn btn-icon btn-sm btn-outline-white"
                  data-bs-toggle="modal"
                  data-bs-target="#delete_modal"
                  ><i class="ti ti-trash"></i
                ></a>
              </div>
              <div
                class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3"
              >
                <div class="d-flex align-items-center">
                  <input type="checkbox" id="check_3" class="form-check-input me-2" />
                  <label for="check_3">
                    <span class="d-flex align-items-center mb-1">
                      <span class="fs-14 fw-semibold text-dark me-2"
                        >New Employee Intro</span
                      >
                      <span class="badge badge-md badge-soft-success">Low</span>
                    </span>
                    <span class="fs-13 mb-0">Scheduled for 04:00 PM on 18 Apr 2025</span>
                  </label>
                </div>
                <a
                  href="javascript:void(0);"
                  class="btn btn-icon btn-sm btn-outline-white"
                  data-bs-toggle="modal"
                  data-bs-target="#delete_modal"
                  ><i class="ti ti-trash"></i
                ></a>
              </div>
              <div
                class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3"
              >
                <div class="d-flex align-items-center">
                  <input type="checkbox" id="check_4" class="form-check-input me-2" />
                  <label for="check_4">
                    <span class="d-flex align-items-center mb-1">
                      <span class="fs-14 fw-semibold text-dark me-2"
                        >New Employee Intro</span
                      >
                      <span class="badge badge-md badge-soft-danger">High</span>
                    </span>
                    <span class="fs-13 mb-0">Scheduled for 04:00 PM on 18 Apr 2025</span>
                  </label>
                </div>
                <a
                  href="javascript:void(0);"
                  class="btn btn-icon btn-sm btn-outline-white"
                  data-bs-toggle="modal"
                  data-bs-target="#delete_modal"
                  ><i class="ti ti-trash"></i
                ></a>
              </div>
              <div
                class="d-flex align-items-center justify-content-between flex-wrap gap-2"
              >
                <div class="d-flex align-items-center">
                  <input type="checkbox" id="check_5" class="form-check-input me-2" />
                  <label for="check_5">
                    <span class="d-flex align-items-center mb-1">
                      <span class="fs-14 fw-semibold text-dark me-2"
                        >New Employee Intro</span
                      >
                      <span class="badge badge-md badge-soft-info">Medium</span>
                    </span>
                    <span class="fs-13 mb-0">Scheduled for 04:00 PM on 18 Apr 2025</span>
                  </label>
                </div>
                <a
                  href="javascript:void(0);"
                  class="btn btn-icon btn-sm btn-outline-white"
                  data-bs-toggle="modal"
                  data-bs-target="#delete_modal"
                  ><i class="ti ti-trash"></i
                ></a>
              </div>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-xl-7">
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
        Design & Developed by <a href="javascript:void(0);">Dreams Technologies</a>
      </p>
    </div>
    <!-- Footer End -->
  </div>

  <!-- ========================
			End Page Content
		========================= -->

  <!-- Start Modal  -->
  <div class="modal fade" id="delete_modal">
    <div class="modal-dialog modal-dialog-centered modal-sm">
      <div class="modal-content">
        <div class="modal-body text-center">
          <div class="mb-3">
            <span class="avatar bg-danger"><i class="ti ti-trash fs-24"></i></span>
          </div>
          <h6 class="mb-1">Delete Confirmation</h6>
          <p class="mb-3">Are you sure want to delete todo?</p>
          <div class="d-flex justify-content-center">
            <a
              href="javascript:void(0);"
              class="btn btn-outline-white w-100 me-2"
              data-bs-dismiss="modal"
              >Cancel</a
            >
            <a
              href="javascript:void(0);"
              class="btn btn-danger w-100"
              data-bs-dismiss="modal"
              >Yes, Delete</a
            >
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- End Modal  -->
</template>
<script>
import {
  circleChart1,
  circleChart2,
  circleChart3,
  circleChart7,
  circleChart6,
  circleChart5,
  circleChart4,
  polarchart,
  applicationsChart,
  chartFemale,
  salaryChart,
  chartMale,
} from "./data";
export default {
  data() {
    return {
      circleChart1: circleChart1,
      circleChart2: circleChart2,
      circleChart3: circleChart3,
      circleChart7: circleChart7,
      circleChart4: circleChart4,
      circleChart5: circleChart5,
      circleChart6: circleChart6,
      chartFemale: chartFemale,
      salaryChart: salaryChart,
      chartMale: chartMale,
      applicationsChart: applicationsChart,
      polarchart: polarchart,
    };
  },
};
</script>
