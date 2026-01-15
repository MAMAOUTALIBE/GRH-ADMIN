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
            ><i class="ti ti-circle-plus me-1"></i>New Leave</a
          >
        </div>
      </div>
      <!-- End Page Header -->

      <div class="d-flex align-items-center mb-3">
        <router-link to="/leaves/leaves-list" class="btn btn-sm btn-dark fs-14 me-2"
          >All Leaves</router-link
        >
        <router-link to="/leaves/leave-types" class="btn btn-sm btn-light fs-14 border"
          >Leave Types</router-link
        >
      </div>

      <div
        class="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3"
      >
        <div class="datatable-search">
          <a href="javascript:void(0);" class="input-text"
            ><i class="ti ti-search"></i
          ></a>
          <div id="DataTables_Table_0_filter" class="dataTables_filter">
            <label>
              <input
                type="search"
                class="form-control form-control-sm"
                placeholder="Search"
                v-model="searchQuery"
                aria-controls="DataTables_Table_0"
            /></label>
          </div>
        </div>
        <div class="d-flex align-items-center">
          <div class="dropdown me-2">
            <a
              href="javascript:void(0);"
              class="btn fs-14 py-1 btn-outline-white d-inline-flex align-items-center"
              data-bs-toggle="dropdown"
              data-bs-auto-close="outside"
            >
              <i class="ti ti-filter me-1"></i>Filter
            </a>
            <div
              class="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0 border-0"
              id="filter-dropdown"
            >
              <div class="card mb-0">
                <div class="card-header">
                  <div class="d-flex align-items-center justify-content-between">
                    <h6 class="fw-bold mb-0">Filter</h6>
                    <div class="d-flex align-items-center">
                      <a
                        href="javascript:void(0);"
                        class="link-danger text-decoration-underline"
                        >Clear All</a
                      >
                    </div>
                  </div>
                </div>
                <form action="#">
                  <div class="card-body">
                    <div class="mb-3">
                      <div class="d-flex align-items-center justify-content-between">
                        <label class="form-label">Leave Type</label>
                        <a href="javascript:void(0);" class="link-primary mb-1">Reset</a>
                      </div>
                      <div class="dropdown">
                        <a
                          href="javascript:void(0);"
                          class="dropdown-toggle justify-content-between btn bg-light justify-content-start border w-100"
                          data-bs-toggle="dropdown"
                          data-bs-auto-close="outside"
                          aria-expanded="true"
                        >
                          Select
                        </a>
                        <ul class="dropdown-menu dropdown-menu w-100">
                          <li>
                            <label
                              class="dropdown-item px-2 d-flex align-items-center rounded-1"
                            >
                              <input class="form-check-input m-0 me-2" type="checkbox" />
                              Annual Leave
                            </label>
                          </li>
                          <li>
                            <label
                              class="dropdown-item px-2 d-flex align-items-center rounded-1"
                            >
                              <input class="form-check-input m-0 me-2" type="checkbox" />
                              Casual Leave
                            </label>
                          </li>
                          <li>
                            <label
                              class="dropdown-item px-2 d-flex align-items-center rounded-1"
                            >
                              <input class="form-check-input m-0 me-2" type="checkbox" />
                              Sick Leave
                            </label>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div>
                      <div class="d-flex align-items-center justify-content-between">
                        <label class="form-label">Status</label>
                        <a href="javascript:void(0);" class="link-primary mb-1">Reset</a>
                      </div>
                      <div class="dropdown">
                        <a
                          href="javascript:void(0);"
                          class="dropdown-toggle justify-content-between btn bg-light justify-content-start border w-100"
                          data-bs-toggle="dropdown"
                          data-bs-auto-close="outside"
                          aria-expanded="true"
                        >
                          Select
                        </a>
                        <ul class="dropdown-menu dropdown-menu w-100">
                          <li>
                            <label
                              class="dropdown-item px-2 d-flex align-items-center rounded-1"
                            >
                              <input class="form-check-input m-0 me-2" type="checkbox" />
                              Approved
                            </label>
                          </li>
                          <li>
                            <label
                              class="dropdown-item px-2 d-flex align-items-center rounded-1"
                            >
                              <input class="form-check-input m-0 me-2" type="checkbox" />
                              Rejected
                            </label>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div class="card-footer d-flex align-items-center justify-content-end">
                    <button
                      type="button"
                      class="btn btn-outline-white me-2"
                      id="close-filter"
                    >
                      Close
                    </button>
                    <button type="submit" class="btn btn-primary">Filter</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="dropdown">
            <a
              href="javascript:void(0);"
              class="dropdown-toggle btn fs-14 py-1 btn-outline-white d-inline-flex align-items-center"
              data-bs-toggle="dropdown"
            >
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
                <a href="javascript:void(0);" class="dropdown-item rounded-1"
                  >Desending</a
                >
              </li>
              <li>
                <a href="javascript:void(0);" class="dropdown-item rounded-1"
                  >Last Month</a
                >
              </li>
              <li>
                <a href="javascript:void(0);" class="dropdown-item rounded-1"
                  >Last 7 Days</a
                >
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="table-responsive">
        <a-table
          class="table table-nowrap datatable"
          :columns="columns"
          :data-source="filteredPages"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'Name'">
              <div class="d-flex align-items-center">
                <router-link
                  to="/employees/employee-details"
                  class="avatar avatar-sm avatar-rounded"
                >
                  <img :src="getImageUrl(record.Image)" alt="img" />
                </router-link>
                <div class="ms-2">
                  <h6 class="fs-14 mb-0">
                    <router-link to="/employees/employee-details">{{
                      record.Name
                    }}</router-link>
                  </h6>
                </div>
              </div>
            </template>
            <template v-if="column.key === 'Status'"
              ><span class="badge badge-soft-success">{{ record.Status }}</span></template
            >
            <template v-if="column.key === 'action'">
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
            </template>
          </template>
        </a-table>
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
            <h6 class="fw-bold mb-0">Add New Leave</h6>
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
            <div class="row">
              <div class="col-sm-12">
                <div class="mb-3">
                  <label class="form-label"
                    >Employee Name <span class="text-danger">*</span></label
                  >
                  <vue3-select
                    v-model="selected"
                    :options="EmployPad"
                    placeholder="Select"
                  />
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-3">
                  <label class="form-label"
                    >Leave Type <span class="text-danger">*</span></label
                  >
                  <vue3-select
                    v-model="selectedOne"
                    :options="LeaveyPad"
                    placeholder="Select"
                  />
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-3">
                  <label class="form-label">Remaining Leaves</label>
                  <input type="text" class="form-control" placeholder="0" disabled />
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-3">
                  <label class="form-label"
                    >From <span class="text-danger">*</span></label
                  >
                  <div class="input-group w-auto input-group-flat">
                    <a-date-picker
                      v-model:value="valueOne"
                      class="form-control datetimepicker"
                      placeholder="dd/mm/yyyy"
                    />
                  </div>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-3">
                  <label class="form-label">To <span class="text-danger">*</span></label>
                  <div class="input-group w-auto input-group-flat">
                    <a-date-picker
                      v-model:value="valueTwo"
                      class="form-control datetimepicker"
                      placeholder="dd/mm/yyyy"
                    />
                  </div>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-3">
                  <label class="form-label"
                    >Duration <span class="text-danger">*</span></label
                  >
                  <vue3-select
                    v-model="selectedTwo"
                    :options="DurationPad"
                    placeholder="Select"
                  />
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-3">
                  <label class="form-label">Number of Days Leave</label>
                  <input type="text" class="form-control" placeholder="0" disabled />
                </div>
              </div>
              <div class="col-sm-12">
                <div>
                  <label class="form-label">Reason</label>
                  <textarea class="form-control" rows="3"></textarea>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <div class="d-flex align-items-center justify-content-end">
              <button type="button" class="btn me-2 btn-light" data-bs-dismiss="modal">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary" data-bs-dismiss="modal">
                Add Leave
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
            <div class="row">
              <div class="col-sm-12">
                <div class="mb-3">
                  <label class="form-label"
                    >Employee Name <span class="text-danger">*</span></label
                  >
                  <vue3-select
                    v-model="selectedThree"
                    :options="EmployPadOne"
                    placeholder="Select"
                  />
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-3">
                  <label class="form-label"
                    >Leave Type <span class="text-danger">*</span></label
                  >
                  <vue3-select
                    v-model="selectedFour"
                    :options="LeaveyPadOne"
                    placeholder="Select"
                  />
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-3">
                  <label class="form-label">Remaining Leaves</label>
                  <input type="text" class="form-control" value="11" disabled />
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-3">
                  <label class="form-label"
                    >From <span class="text-danger">*</span></label
                  >
                  <div class="input-group w-auto input-group-flat">
                    <a-date-picker
                      v-model:value="valueOne"
                      class="form-control flatpickr-input"
                      placeholder="dd/mm/yyyy"
                    />
                  </div>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-3">
                  <label class="form-label">To <span class="text-danger">*</span></label>
                  <div class="input-group w-auto input-group-flat">
                    <a-date-picker
                      v-model:value="valueTwo"
                      class="form-control flatpickr-input"
                      placeholder="dd/mm/yyyy"
                    />
                  </div>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-3">
                  <label class="form-label"
                    >Duration <span class="text-danger">*</span></label
                  >
                  <vue3-select
                    v-model="selectedFive"
                    :options="DurationPadOne"
                    placeholder="Select"
                  />
                </div>
              </div>
              <div class="col-sm-6">
                <div class="mb-3">
                  <label class="form-label">Number of Days Leave</label>
                  <input type="text" class="form-control" value="1" disabled />
                </div>
              </div>
              <div class="col-sm-12">
                <div>
                  <label class="form-label">Reason</label>
                  <textarea class="form-control" rows="3">Going to Hospital </textarea>
                </div>
              </div>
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
          <p class="mb-3">Are you sure want to delete leave?</p>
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
const columns = [
  {
    title: "Name",
    dataIndex: "Name",
    key: "Name",
    sorter: {
      compare: (a, b) => (a.Name.toLowerCase() > b.Name.toLowerCase() ? -1 : 1),
    },
  },
  {
    title: "Leave Type",
    dataIndex: "LeaveType",
    key: "LeaveType",
    sorter: {
      compare: (a, b) => (a.LeaveType.toLowerCase() > b.LeaveType.toLowerCase() ? -1 : 1),
    },
  },
  {
    title: "From",
    dataIndex: "From",
    key: "From",
    sorter: {
      compare: (a, b) => (a.From.toLowerCase() > b.From.toLowerCase() ? -1 : 1),
    },
  },
  {
    title: "To",
    dataIndex: "To",
    key: "To",
    sorter: {
      compare: (a, b) => (a.To.toLowerCase() > b.To.toLowerCase() ? -1 : 1),
    },
  },
  {
    title: "Days",
    dataIndex: "Days",
    key: "Days",
    sorter: {
      compare: (a, b) => (a.Days.toLowerCase() > b.Days.toLowerCase() ? -1 : 1),
    },
  },
  {
    title: "Remaining Days",
    dataIndex: "RemainingDays",
    key: "RemainingDays",
    sorter: {
      compare: (a, b) =>
        a.RemainingDays.toLowerCase() > b.RemainingDays.toLowerCase() ? -1 : 1,
    },
  },
  {
    title: "Status",
    dataIndex: "Status",
    key: "Status",
    sorter: {
      compare: (a, b) => (a.Status.toLowerCase() > b.Status.toLowerCase() ? -1 : 1),
    },
  },
  {
    title: "Action",
    key: "action",
    sorter: true,
  },
];
const data = [
  {
    Name: "John Carter",
    Image: "employee-01.jpg",
    LeaveType: "Annual Leave",
    From: "14 Apr 2025",
    To: "14 Apr 2025",
    Days: "1",
    RemainingDays: "11",
    Status: "Approved",
    Action: "",
  },
  {
    Name: "Sophia White",
    Image: "employee-02.jpg",
    LeaveType: "Casual Leave",
    From: "06 Apr 2025",
    To: "07 Apr 2025",
    Days: "2",
    RemainingDays: "10",
    Status: "Approved",
    Action: "",
  },
  {
    Name: "Michael Johnson",
    Image: "employee-03.jpg",
    LeaveType: "Sick Leave",
    From: "27 Mar 2025",
    To: "27 Mar 2025",
    Days: "1",
    RemainingDays: "11",
    Status: "Approved",
    Action: "",
  },
  {
    Name: "Emily Clark",
    Image: "employee-04.jpg",
    LeaveType: "Annual Leave",
    From: "20 Mar 2025",
    To: "23 Mar 2025",
    Days: "4",
    RemainingDays: "8",
    Status: "Approved",
    Action: "",
  },
  {
    Name: "David Anderson",
    Image: "employee-05.jpg",
    LeaveType: "Sick Leave",
    From: "16 Mar 2025",
    To: "18 Mar 2025",
    Days: "3",
    RemainingDays: "9",
    Status: "Approved",
    Action: "",
  },
  {
    Name: "Olivia Haris",
    Image: "employee-06.jpg",
    LeaveType: "Casual Leave",
    From: "20 Feb 2025",
    To: "20 Feb 2025",
    Days: "1",
    RemainingDays: "11",
    Status: "Approved",
    Action: "",
  },
  {
    Name: "Robert Thomas",
    Image: "employee-07.jpg",
    LeaveType: "Sick Leave",
    From: "15 Feb 2025",
    To: "16 Feb 2025",
    Days: "2",
    RemainingDays: "10",
    Status: "Approved",
    Action: "",
  },
  {
    Name: "Emma Lewis",
    Image: "employee-08.jpg",
    LeaveType: "Sick Leave",
    From: "29 Jan 2025",
    To: "29 Jan 2025",
    Days: "1",
    RemainingDays: "11",
    Status: "Approved",
    Action: "",
  },
  {
    Name: "Daniel Martinz",
    Image: "employee-09.jpg",
    LeaveType: "Casual Leave",
    From: "18 Jan 2025",
    To: "20 Jan 2025",
    Days: "3",
    RemainingDays: "9",
    Status: "Approved",
    Action: "",
  },
  {
    Name: "Amelia Curr",
    Image: "employee-10.jpg",
    LeaveType: "Sick Leave",
    From: "10 Jan 2025",
    To: "11 Jan 2025",
    Days: "2",
    RemainingDays: "10",
    Status: "Approved",
    Action: "",
  },
];
import { ref } from "vue";
const valueOne = ref();
const valueTwo = ref();
export default {
  data() {
    return {
      searchQuery: "",
      data,
      columns,
      valueOne,
      valueTwo,
      selected: null,
      selectedOne: null,
      selectedTwo: null,
      selectedThree: null,
      selectedFour: null,
      selectedFive: null,
      DurationPad: [
        { label: "Select", value: "Select" },
        { label: "Full Day", value: "Full Day" },
        { label: "First Half", value: "First Half" },
        { label: "Second Half", value: "Second Half" },
      ],
      LeaveyPad: [
        { label: "Select", value: "Select" },
        { label: "Annual Leave", value: "Annual Leave" },
        { label: "Casual Leave", value: "Casual Leave" },
        { label: "Sick Leave", value: "Sick Leave" },
      ],
      DurationPadOne: [
        { label: "Select", value: "Select" },
        { label: "Full Day", value: "Full Day" },
        { label: "First Half", value: "First Half" },
        { label: "Second Half", value: "Second Half" },
      ],
      LeaveyPadOne: [
        { label: "Select", value: "Select" },
        { label: "Annual Leave", value: "Annual Leave" },
        { label: "Casual Leave", value: "Casual Leave" },
        { label: "Sick Leave", value: "Sick Leave" },
      ],
      EmployPad: [
        { label: "Select", value: "Select" },
        { label: "John Carter", value: "John Carter" },
        { label: "Sophia White", value: "Sophia White" },
        { label: "Michael Johnson", value: "Michael Johnson" },
        { label: "Emily Clark", value: "Emily Clark" },
        { label: "David Anderson", value: "David Anderson" },
      ],
      EmployPadOne: [
        { label: "Select", value: "Select" },
        { label: "John Carter", value: "John Carter" },
        { label: "Sophia White", value: "Sophia White" },
        { label: "Michael Johnson", value: "Michael Johnson" },
        { label: "Emily Clark", value: "Emily Clark" },
        { label: "David Anderson", value: "David Anderson" },
      ],
    };
  },
  methods: {
    getImageUrl(imageName) {
      return new URL(`/src/assets/img/employees/${imageName}`, import.meta.url).href;
    },
    handleStatusChange(newStatus, record) {
      console.log(record.Name, "to", newStatus);
      // Do something (e.g., send to server)
    },
  },
  computed: {
    filteredPages() {
      const query = this.searchQuery.toLowerCase();
      return this.data.filter((record) => {
        return (
          record.Name.toLowerCase().includes(query) ||
          record.Email.toLowerCase().includes(query) ||
          record.PersonalEmail.toLowerCase().includes(query)
        );
      });
    },
  },
};
</script>
