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
      <div class="d-flex align-items-center justify-content-between gap-2 mb-3 flex-wrap">
        <div class="breadcrumb-arrow">
          <h5 class="fw-bold">Notifications</h5>
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
              <li class="breadcrumb-item d-flex align-items-center">
                <router-link to="/dashboard/admin-dashboard"
                  ><i class="ti ti-home me-1"></i>Home</router-link
                >
              </li>
              <li class="breadcrumb-item active" aria-current="page">Notifications</li>
            </ol>
          </nav>
        </div>
        <div class="gap-2 d-flex align-items-center flex-wrap">
          <a
            href="javascript:void(0);"
            class="btn btn-icon btn-light"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            aria-label="Refresh"
            data-bs-original-title="Refresh"
            ><i class="ti ti-refresh"></i
          ></a>
        </div>
      </div>
      <!-- End Page Header -->

      <!-- card start -->
      <div class="card mb-0">
        <div
          class="card-header d-flex align-items-center flex-wrap gap-2 justify-content-between"
        >
          <h6 class="d-inline-flex align-items-center mb-0">
            Total Notifications <span class="badge bg-danger ms-2">658</span>
          </h6>
          <div class="d-flex align-items-center gap-2 flex-wrap">
            <a href="javascript:void(0);" class="btn btn-light"
              ><i class="ti ti-checks me-1"></i>Mark all as read</a
            >
            <a href="javascript:void(0);" class="btn btn-danger"
              ><i class="ti ti-trash me-1"></i>Delete All</a
            >
          </div>
        </div>

        <div class="card-body">
          <div class="card notication-card">
            <div class="card-body">
              <div
                class="d-flex align-items-center justify-content-between flex-wrap gap-2"
              >
                <div class="d-flex align-items-center">
                  <router-link
                    to="/employees/employee-details"
                    class="avatar flex-shrink-0"
                  >
                    <img
                      src="@/assets/img/users/user-07.jpg"
                      alt="img"
                      class="rounded-circle"
                    />
                  </router-link>
                  <div class="ms-2">
                    <div>
                      <p class="mb-1">
                        <router-link to="/employees/employee-details" class="fw-medium"
                          >Daniel Martinz</router-link
                        >
                        requested Sick Leave from
                        <span class="text-dark fw-medium">May 28 2025</span> to
                        <span class="text-dark fw-medium"> May 29 2025</span>
                      </p>
                      <p class="fs-12 mb-0 d-inline-flex align-items-center">
                        <i class="ti ti-clock me-1"></i> 4 min ago<span class="ms-2"
                          ><i class="ti ti-point-filled text-danger fs-16 lh-sm"></i
                        ></span>
                      </p>
                    </div>
                  </div>
                </div>
                <div class="noti-btn">
                  <a
                    href="javascript:void(0);"
                    class="btn btn-danger d-inline-flex align-items-center"
                    ><i class="ti ti-trash me-1"></i>Delete</a
                  >
                </div>
              </div>
            </div>
          </div>

          <div class="card notication-card">
            <div class="card-body">
              <div
                class="d-flex align-items-center justify-content-between flex-wrap gap-2"
              >
                <div class="d-flex align-items-center">
                  <router-link
                    to="/employees/employee-details"
                    class="avatar flex-shrink-0"
                  >
                    <img
                      src="@/assets/img/users/user-02.jpg"
                      alt="img"
                      class="rounded-circle"
                    />
                  </router-link>
                  <div class="ms-2">
                    <div>
                      <p class="mb-1">
                        Leave for
                        <router-link to="/employees/employee-details" class="fw-medium"
                          >Emily Clark</router-link
                        >
                        <span class="text-dark fw-medium">(May 26 2025)</span> has been
                        approved.
                      </p>
                      <p class="fs-12 mb-0 d-inline-flex align-items-center">
                        <i class="ti ti-clock me-1"></i> 15 min ago<span class="ms-2"
                          ><i class="ti ti-point-filled text-danger fs-16 lh-sm"></i
                        ></span>
                      </p>
                    </div>
                  </div>
                </div>
                <div class="noti-btn">
                  <a
                    href="javascript:void(0);"
                    class="btn btn-danger d-inline-flex align-items-center"
                    ><i class="ti ti-trash me-1"></i>Delete</a
                  >
                </div>
              </div>
            </div>
          </div>

          <div class="card notication-card">
            <div class="card-body">
              <div
                class="d-flex align-items-center justify-content-between flex-wrap gap-2"
              >
                <div class="d-flex align-items-center">
                  <router-link
                    to="/employees/employee-details"
                    class="avatar flex-shrink-0"
                  >
                    <img
                      src="@/assets/img/users/user-04.jpg"
                      alt="img"
                      class="rounded-circle"
                    />
                  </router-link>
                  <div class="ms-2">
                    <div>
                      <p class="mb-1">
                        Leave request from
                        <router-link to="/employees/employee-details" class="fw-medium"
                          >David Anderson</router-link
                        >
                        <span class="text-dark fw-medium">(May 30 2025)</span> has been
                        rejected.
                      </p>
                      <p class="fs-12 mb-0 d-inline-flex align-items-center">
                        <i class="ti ti-clock me-1"></i> 45 Min Ago<span class="ms-2"
                          ><i class="ti ti-point-filled text-danger fs-16 lh-sm"></i
                        ></span>
                      </p>
                    </div>
                  </div>
                </div>
                <div class="noti-btn">
                  <a
                    href="javascript:void(0);"
                    class="btn btn-danger d-inline-flex align-items-center"
                    ><i class="ti ti-trash me-1"></i>Delete</a
                  >
                </div>
              </div>
            </div>
          </div>

          <div class="card notication-card mb-0">
            <div class="card-body">
              <div
                class="d-flex align-items-center justify-content-between flex-wrap gap-2"
              >
                <div class="d-flex align-items-center">
                  <router-link
                    to="/employees/employee-details"
                    class="avatar flex-shrink-0"
                  >
                    <img
                      src="@/assets/img/users/user-24.jpg"
                      alt="img"
                      class="rounded-circle"
                    />
                  </router-link>
                  <div class="ms-2">
                    <div>
                      <p class="mb-1">
                        <router-link to="/employees/employee-details" class="fw-medium"
                          >Ann McClure</router-link
                        >
                        cancelled her appointment scheduled for
                        <span class="text-dark fw-medium">February 5, 2024</span>
                      </p>
                      <p class="fs-12 mb-0 d-inline-flex align-items-center">
                        <i class="ti ti-clock me-1"></i> 58 Min Ago<span class="ms-2"
                          ><i class="ti ti-point-filled text-danger fs-16 lh-sm"></i
                        ></span>
                      </p>
                    </div>
                  </div>
                </div>
                <div class="noti-btn">
                  <a
                    href="javascript:void(0);"
                    class="btn btn-danger d-inline-flex align-items-center"
                    ><i class="ti ti-trash me-1"></i>Delete</a
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- card start -->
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

  <!-- Start Modal  -->
  <div class="modal fade" id="delete_modal">
    <div class="modal-dialog modal-dialog-centered modal-sm">
      <div class="modal-content">
        <div class="modal-body text-center">
          <div class="mb-3">
            <span class="avatar bg-danger"><i class="ti ti-trash fs-24"></i></span>
          </div>
          <h6 class="mb-1">Delete Confirmation</h6>
          <p class="mb-3">Are you sure want to delete employee?</p>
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
