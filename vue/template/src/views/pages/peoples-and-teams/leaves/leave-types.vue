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
          <h5 class="fw-bold">Leaves</h5>
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
              <li class="breadcrumb-item d-flex align-items-center">
                <router-link to="/dashboard/admin-dashboard"
                  ><i class="ti ti-home me-1"></i>Home</router-link
                >
              </li>
              <li class="breadcrumb-item active" aria-current="page">Leaves</li>
            </ol>
          </nav>
        </div>
        <div>
          <a
            href="javascript:void(0);"
            class="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target="#add_modal"
            ><i class="ti ti-circle-plus me-1"></i>New Leave Type</a
          >
        </div>
      </div>
      <!-- End Page Header -->

      <div class="d-flex align-items-center mb-3">
        <router-link to="/leaves/leaves-list" class="btn btn-sm btn-light border fs-14 me-2"
          >All Leaves</router-link
        >
        <router-link to="/leaves/leave-types" class="btn btn-sm btn-dark fs-14"
          >Leave Types</router-link
        >
      </div>

      <div class="table-responsive">
        <table class="table table-nowrap border">
          <thead class="thead-ight">
            <tr>
              <th>Leave Type</th>
              <th>Created On</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><h6 class="mb-0 fs-14">Casual Leave</h6></td>
              <td>14 Apr 2025</td>
              <td>
                <div>
                  <vue3-select
                    v-model="selected"
                    :options="LeavTyp"
                    placeholder="Select"
                  />
                </div>
              </td>
              <td>
                <div class="d-inline-flex align-items-center">
                  <a
                    href="javascript:void(0);"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    data-bs-toggle="modal"
                    data-bs-target="#edit_modal"
                    ><i class="ti ti-edit"></i
                  ></a>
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
              <td><h6 class="mb-0 fs-14">Sick Leave</h6></td>
              <td>06 Apr 2025</td>
              <td>
                <div>
                  <vue3-select
                    v-model="selected"
                    :options="LeavTyp"
                    placeholder="Select"
                  />
                </div>
              </td>
              <td>
                <div class="d-inline-flex align-items-center">
                  <a
                    href="javascript:void(0);"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    data-bs-toggle="modal"
                    data-bs-target="#edit_modal"
                    ><i class="ti ti-edit"></i
                  ></a>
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
              <td><h6 class="mb-0 fs-14">Maternity</h6></td>
              <td>27 Mar 2025</td>
              <td>
                <div>
                  <vue3-select
                    v-model="selectedOne"
                    :options="LeavTypOne"
                    placeholder="Select"
                  />
                </div>
              </td>
              <td>
                <div class="d-inline-flex align-items-center">
                  <a
                    href="javascript:void(0);"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    data-bs-toggle="modal"
                    data-bs-target="#edit_modal"
                    ><i class="ti ti-edit"></i
                  ></a>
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
              <td><h6 class="mb-0 fs-14">Paternity</h6></td>
              <td>20 Mar 2025</td>
              <td>
                <div>
                  <vue3-select
                    v-model="selectedTwo"
                    :options="LeavTypTwo"
                    placeholder="Select"
                  />
                </div>
              </td>
              <td>
                <div class="d-inline-flex align-items-center">
                  <a
                    href="javascript:void(0);"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    data-bs-toggle="modal"
                    data-bs-target="#edit_modal"
                    ><i class="ti ti-edit"></i
                  ></a>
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
              <td><h6 class="mb-0 fs-14">Annual Leave</h6></td>
              <td>16 Mar 2025</td>
              <td>
                <div>
                  <vue3-select
                    v-model="selectedThree"
                    :options="LeavTypThree"
                    placeholder="Select"
                  />
                </div>
              </td>
              <td>
                <div class="d-inline-flex align-items-center">
                  <a
                    href="javascript:void(0);"
                    class="btn btn-icon btn-sm btn-outline-white border-0"
                    data-bs-toggle="modal"
                    data-bs-target="#edit_modal"
                    ><i class="ti ti-edit"></i
                  ></a>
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

  <div class="modal fade" id="add_modal">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <div class="page-title">
            <h6 class="fw-bold mb-0">Add New Leave Type</h6>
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
            <div>
              <label class="form-label"
                >Leave Type <span class="text-danger">*</span></label
              >
              <input type="text" class="form-control" />
            </div>
          </div>
          <div class="modal-footer">
            <div class="d-flex align-items-center justify-content-end">
              <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary" data-bs-dismiss="modal">
                Add Leave Type
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
  <!-- end modal -->

  <div class="modal fade" id="edit_modal">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <div class="page-title">
            <h6 class="fw-bold mb-0">Edit Leave</h6>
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
            <div>
              <label class="form-label"
                >Leave Type <span class="text-danger">*</span></label
              >
              <input type="text" class="form-control" value="Casual Leave" />
            </div>
          </div>
          <div class="modal-footer">
            <div class="d-flex align-items-center justify-content-end">
              <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary" data-bs-dismiss="modal">
                Save Changes
              </button>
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
          <p class="mb-3">Are you sure want to delete leave type?</p>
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
      LeavTyp: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
      LeavTypOne: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
      LeavTypTwo: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
      LeavTypThree: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
    };
  },
};
</script>
