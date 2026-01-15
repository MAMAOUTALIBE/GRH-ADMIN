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
          <h5 class="fw-bold">Manage</h5>
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
              <li class="breadcrumb-item d-flex align-items-center">
                <a href="index"><i class="ti ti-home me-1"></i>Home</a>
              </li>
              <li class="breadcrumb-item active" aria-current="page">Manage</li>
            </ol>
          </nav>
        </div>
        <a
          href="javascript:void(0);"
          class="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#add_modal"
          ><i class="ti ti-circle-plus me-1"></i>New Role</a
        >
      </div>
      <!-- End Page Header -->

      <div
        class="d-flex align-items-center flex-wrap nav-tab-dark row-gap-2 mb-3"
        role="tablist"
      >
        <a
          href="#nav_tab_1"
          class="btn btn-sm btn-light border active fs-14 me-2"
          data-bs-toggle="tab"
          role="tab"
          >Account Roles</a
        >
        <a
          href="#nav_tab_2"
          class="btn btn-sm btn-light border fs-14 me-2"
          data-bs-toggle="tab"
          role="tab"
          >Leadership Roles</a
        >
      </div>

      <div class="tab-content">
        <div class="tab-pane show active" id="nav_tab_1" role="tabpanel">
          <div class="table-responsive">
            <table class="table table-nowrap border">
              <thead class="table-light">
                <tr>
                  <th>Role</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <h6 class="fs-14 mb-0">
                      <router-link to="/manage-super-admin">Super Admin</router-link>
                    </h6>
                  </td>
                  <td>Manages system settings, user roles, and company-wide controls.</td>
                  <td>
                    <div>
                      <vue3-select
                        v-model="selected"
                        :options="ManAct"
                        placeholder="Select"
                      />
                    </div>
                  </td>
                  <td>
                    <div class="d-inline-flex align-items-center">
                      <router-link
                        to="/manage-super-admin"
                        class="btn btn-icon btn-sm btn-outline-white border-0"
                        ><i class="ti ti-shield"></i
                      ></router-link>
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
                  <td>
                    <h6 class="fs-14 mb-0">
                      <router-link to="/manage-admin">Admin</router-link>
                    </h6>
                  </td>
                  <td>
                    Admin handles daily operations, user management, and data maintenance.
                  </td>
                  <td>
                    <div>
                      <vue3-select
                        v-model="selectedOne"
                        :options="ManActOne"
                        placeholder="Select"
                      />
                    </div>
                  </td>
                  <td>
                    <div class="d-inline-flex align-items-center">
                      <router-link
                        to="/manage-admin"
                        class="btn btn-icon btn-sm btn-outline-white border-0"
                        ><i class="ti ti-shield"></i
                      ></router-link>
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
                  <td>
                    <h6 class="fs-14 mb-0">
                      <router-link to="/manage-payroll">Payroll Admin</router-link>
                    </h6>
                  </td>
                  <td>Manages employee salaries, deductions, and payroll processing.</td>
                  <td>
                    <div>
                      <vue3-select
                        v-model="selectedTwo"
                        :options="ManActTwo"
                        placeholder="Select"
                      />
                    </div>
                  </td>
                  <td>
                    <div class="d-inline-flex align-items-center">
                      <router-link
                        to="/manage-payroll"
                        class="btn btn-icon btn-sm btn-outline-white border-0"
                        ><i class="ti ti-shield"></i
                      ></router-link>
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
                  <td>
                    <h6 class="fs-14 mb-0">
                      <router-link to="/manage-team-member">Team Member</router-link>
                    </h6>
                  </td>
                  <td>Supports daily tasks and collaborates on assigned projects.</td>
                  <td>
                    <div>
                      <vue3-select
                        v-model="selectedThree"
                        :options="ManActThree"
                        placeholder="Select"
                      />
                    </div>
                  </td>
                  <td>
                    <div class="d-inline-flex align-items-center">
                      <router-link
                        to="/manage-team-member"
                        class="btn btn-icon btn-sm btn-outline-white border-0"
                        ><i class="ti ti-shield"></i
                      ></router-link>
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
        <div class="tab-pane" id="nav_tab_2" role="tabpanel">
          <div class="table-responsive">
            <table class="table table-nowrap border">
              <thead class="table-light">
                <tr>
                  <th>Role</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <h6 class="fs-14 mb-0">
                      <router-link to="/manage-line-manager">Line Manager</router-link>
                    </h6>
                  </td>
                  <td>Oversees team performance and ensures task completion.</td>
                  <td>
                    <div>
                      <vue3-select
                        v-model="selectedFour"
                        :options="ManActFour"
                        placeholder="Select"
                      />
                    </div>
                  </td>
                  <td>
                    <div class="d-inline-flex align-items-center">
                      <router-link
                        to="/manage-line-manager"
                        class="btn btn-icon btn-sm btn-outline-white border-0"
                        ><i class="ti ti-shield"></i
                      ></router-link>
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
                  <td>
                    <h6 class="fs-14 mb-0">
                      <router-link to="/manage-team-lead">Team Lead</router-link>
                    </h6>
                  </td>
                  <td>Guides and supports their team to achieve goals efficiently</td>
                  <td>
                    <div>
                      <vue3-select
                        v-model="selectedFive"
                        :options="ManActFive"
                        placeholder="Select"
                      />
                    </div>
                  </td>
                  <td>
                    <div class="d-inline-flex align-items-center">
                      <router-link
                        to="/manage-team-lead"
                        class="btn btn-icon btn-sm btn-outline-white border-0"
                        ><i class="ti ti-shield"></i
                      ></router-link>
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
                  <td>
                    <h6 class="fs-14 mb-0">
                      <router-link to="/manage-time-off-approver"
                        >Time Off Approver</router-link
                      >
                    </h6>
                  </td>
                  <td>
                    Manage & assign time off approvers to streamline leave approval
                    workflows
                  </td>
                  <td>
                    <div>
                      <vue3-select
                        v-model="selectedSix"
                        :options="ManActSix"
                        placeholder="Select"
                      />
                    </div>
                  </td>
                  <td>
                    <div class="d-inline-flex align-items-center">
                      <router-link
                        to="/manage-time-off-approver"
                        class="btn btn-icon btn-sm btn-outline-white border-0"
                        ><i class="ti ti-shield"></i
                      ></router-link>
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
            <h6 class="fw-bold mb-0">Add New Role</h6>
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
              <input type="text" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label"
                >Category <span class="text-danger">*</span></label
              >
              <vue3-select
                v-model="selectedSeven"
                :options="CateRol"
                placeholder="Select"
              />
            </div>
            <div>
              <label class="form-label">Description</label>
              <textarea class="form-control" rows="3"></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <div class="d-flex align-items-center justify-content-end">
              <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary" data-bs-dismiss="modal">
                Add Role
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
                v-model="selectedEight"
                :options="CateRolOne"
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
          <p class="mb-3">Are you sure want to delete role?</p>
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
      selectedFive: "Active",
      selectedSix: "Active",
      selectedSeven: null,
      selectedEight: "Account Roles",
      CateRol: [
        { label: "Select", value: "Select" },
        { label: "Account Roles", value: "Account Roles" },
        { label: "Leadership Roles", value: "Leadership Roles" },
      ],
      CateRolOne: [
        { label: "Select", value: "Select" },
        { label: "Account Roles", value: "Account Roles" },
        { label: "Leadership Roles", value: "Leadership Roles" },
      ],
      ManAct: [
        { label: "Active", value: "Active" },
        { label: "Inative", value: "Inative" },
      ],
      ManActOne: [
        { label: "Active", value: "Active" },
        { label: "Inative", value: "Inative" },
      ],
      ManActTwo: [
        { label: "Active", value: "Active" },
        { label: "Inative", value: "Inative" },
      ],
      ManActThree: [
        { label: "Active", value: "Active" },
        { label: "Inative", value: "Inative" },
      ],
      ManActFour: [
        { label: "Active", value: "Active" },
        { label: "Inative", value: "Inative" },
      ],
      ManActFive: [
        { label: "Active", value: "Active" },
        { label: "Inative", value: "Inative" },
      ],
      ManActSix: [
        { label: "Active", value: "Active" },
        { label: "Inative", value: "Inative" },
      ],
    };
  },
};
</script>
