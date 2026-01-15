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
      <div
        class="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3"
      >
        <div class="flex-grow-1">
          <h5 class="fw-bold">Reviews</h5>
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
              <li class="breadcrumb-item d-flex align-items-center">
                <a href="index"><i class="ti ti-home me-1"></i>Home</a>
              </li>
              <li class="breadcrumb-item active" aria-current="page">Reviews</li>
            </ol>
          </nav>
        </div>
        <div>
          <router-link to="/reviews/add-review-type" class="btn btn-primary"
            ><i class="ti ti-circle-plus me-1"></i>New Review Type</router-link
          >
        </div>
      </div>
      <!-- End Page Header -->

      <div class="d-flex align-items-center mb-3">
        <router-link to="/reviews/reviews-list" class="btn btn-sm btn-light border fs-14 me-2"
          >Overview</router-link
        >
        <router-link to="/reviews/review-types" class="btn btn-sm btn-dark fs-14"
          >Review Types</router-link
        >
      </div>

      <div class="table-responsive">
        <table class="table table-nowrap border">
          <thead class="thead-ight">
            <tr>
              <th>Review Type</th>
              <th>Created On</th>
              <th>Scheduled For</th>
              <th>Status</th>
              <th class="no-sort">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><h6 class="fs-14">Performance Review</h6></td>
              <td>14 Apr 2025</td>
              <td>Everyone</td>
              <td>
                <div>
                  <vue3-select
                    v-model="selected"
                    :options="ReviewTy"
                    placeholder="Select"
                  />
                </div>
              </td>
              <td>
                <div class="d-inline-flex align-items-center">
                  <router-link
                    to="/reviews/edit-review-type"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    ><i class="ti ti-edit"></i
                  ></router-link>
                  <a
                    href="#"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    data-bs-toggle="modal"
                    data-bs-target="#delete_modal"
                    ><i class="ti ti-trash"></i
                  ></a>
                </div>
              </td>
            </tr>
            <tr>
              <td><h6 class="fs-14">Probation Review</h6></td>
              <td>06 Apr 2025</td>
              <td>Everyone</td>
              <td>
                <div>
                  <vue3-select
                    v-model="selectedOne"
                    :options="ReviewTyOne"
                    placeholder="Select"
                  />
                </div>
              </td>
              <td>
                <div class="d-inline-flex align-items-center">
                  <router-link
                    to="/reviews/edit-review-type"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    ><i class="ti ti-edit"></i
                  ></router-link>
                  <a
                    href="#"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    data-bs-toggle="modal"
                    data-bs-target="#delete_modal"
                    ><i class="ti ti-trash"></i
                  ></a>
                </div>
              </td>
            </tr>
            <tr>
              <td><h6 class="fs-14">Appraisal Review</h6></td>
              <td>27 Mar 2025</td>
              <td>Everyone</td>
              <td>
                <div>
                  <vue3-select
                    v-model="selectedTwo"
                    :options="ReviewTyTwo"
                    placeholder="Select"
                  />
                </div>
              </td>
              <td>
                <div class="d-inline-flex align-items-center">
                  <router-link
                    to="/reviews/edit-review-type"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    ><i class="ti ti-edit"></i
                  ></router-link>
                  <a
                    href="#"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    data-bs-toggle="modal"
                    data-bs-target="#delete_modal"
                    ><i class="ti ti-trash"></i
                  ></a>
                </div>
              </td>
            </tr>
            <tr>
              <td><h6 class="fs-14">Interview Review</h6></td>
              <td>20 Mar 2025</td>
              <td>Everyone</td>
              <td>
                <div>
                  <vue3-select
                    v-model="selectedThree"
                    :options="ReviewTyThree"
                    placeholder="Select"
                  />
                </div>
              </td>
              <td>
                <div class="d-inline-flex align-items-center">
                  <router-link
                    to="/reviews/edit-review-type"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    ><i class="ti ti-edit"></i
                  ></router-link>
                  <a
                    href="#"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    data-bs-toggle="modal"
                    data-bs-target="#delete_modal"
                    ><i class="ti ti-trash"></i
                  ></a>
                </div>
              </td>
            </tr>
            <tr>
              <td><h6 class="fs-14">Training Feedback Review</h6></td>
              <td>16 Mar 2025</td>
              <td>Everyone</td>
              <td>
                <div>
                  <vue3-select
                    v-model="selectedFour"
                    :options="ReviewTyFour"
                    placeholder="Select"
                  />
                </div>
              </td>
              <td>
                <div class="d-inline-flex align-items-center">
                  <router-link
                    to="/reviews/edit-review-type"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    ><i class="ti ti-edit"></i
                  ></router-link>
                  <a
                    href="#"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    data-bs-toggle="modal"
                    data-bs-target="#delete_modal"
                    ><i class="ti ti-trash"></i
                  ></a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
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
          <p class="mb-3">Are you sure want to delete review type?</p>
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
export default {
  data() {
    return {
      selected: "Active",
      selectedOne: "Active",
      selectedTwo: "Active",
      selectedThree: "Active",
      selectedFour: "Active",
      ReviewTy: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
      ReviewTyOne: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
      ReviewTyTwo: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
      ReviewTyThree: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
      ReviewTyFour: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
    };
  },
};
</script>
