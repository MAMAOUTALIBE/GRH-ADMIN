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
          <h5 class="fw-bold">Reports</h5>
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
              <li class="breadcrumb-item d-flex align-items-center">
                <router-link to="/dashboard/admin-dashboard"
                  ><i class="ti ti-home me-1"></i>Home</router-link
                >
              </li>
              <li class="breadcrumb-item active" aria-current="page">Reports</li>
            </ol>
          </nav>
        </div>
        <div class="dropdown">
          <a
            href="javascript:void(0);"
            class="btn btn-primary d-inline-flex align-items-center"
            data-bs-toggle="dropdown"
          >
            <i class="ti ti-file-import me-1"></i>Export
          </a>
          <ul class="dropdown-menu dropdown-menu-end p-1">
            <li>
              <a href="javascript:void(0);" class="dropdown-item rounded-1"
                >Download as PDF</a
              >
            </li>
            <li>
              <a href="javascript:void(0);" class="dropdown-item rounded-1"
                >Download as Excel</a
              >
            </li>
          </ul>
        </div>
      </div>
      <!-- End Page Header -->

      <div class="d-flex align-items-center flex-wrap row-gap-2 mb-3">
        <router-link to="/team-report" class="btn btn-sm btn-dark fs-14 me-2"
          >Team Report</router-link
        >
        <router-link to="/leave-report" class="btn btn-sm btn-light border fs-14 me-2"
          >Leave Report</router-link
        >
        <router-link to="/payroll-report" class="btn btn-sm btn-light border fs-14 me-2"
          >Payroll Report</router-link
        >
        <router-link to="/contact-report" class="btn btn-sm btn-light border fs-14 me-2"
          >Contact Report</router-link
        >
        <router-link to="/email-report" class="btn btn-sm btn-light border fs-14 me-2"
          >Email Report</router-link
        >
        <router-link to="/security-report" class="btn btn-sm btn-light border fs-14 me-2"
          >Security Report</router-link
        >
        <router-link to="/work-from-home-report" class="btn btn-sm btn-light border fs-14"
          >Work From Home Report</router-link
        >
      </div>

      <div class="card shadow">
        <div class="card-body">
          <form action="#">
            <div class="row align-items-end gy-3 gx-2">
              <div class="col-md-9">
                <div class="row gy-3 gx-2">
                  <div class="col-md-6">
                    <div>
                      <label class="form-label">From</label>
                      <div class="input-group w-auto input-group-flat">
                        <a-date-picker
                          v-model:value="valueOne"
                          class="form-control datetimepicker"
                          placeholder="dd/mm/yyyy"
                        />
                      </div>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div>
                      <label class="form-label">To</label>
                      <div class="input-group w-auto input-group-flat">
                        <a-date-picker
                          v-model:value="valueTwo"
                          class="form-control datetimepicker"
                          placeholder="dd/mm/yyyy"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-md-3">
                <div>
                  <button type="submit" class="btn btn-dark w-100 btn-lg rounded">
                    Apply Filter
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      <div class="d-flex align-items-center flex-wrap row-gap-2 mb-3">
        <router-link to="/team-report" class="btn btn-sm btn-dark fs-14 me-2"
          >Official Report</router-link
        >
        <router-link to="/team-personal-report" class="btn btn-sm btn-light border fs-14"
          >Personal Report</router-link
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
                        <label class="form-label">Name</label>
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
                              John Carter
                            </label>
                          </li>
                          <li>
                            <label
                              class="dropdown-item px-2 d-flex align-items-center rounded-1"
                            >
                              <input class="form-check-input m-0 me-2" type="checkbox" />
                              Sophia White
                            </label>
                          </li>
                          <li>
                            <label
                              class="dropdown-item px-2 d-flex align-items-center rounded-1"
                            >
                              <input class="form-check-input m-0 me-2" type="checkbox" />
                              Michael Johnson
                            </label>
                          </li>
                          <li>
                            <label
                              class="dropdown-item px-2 d-flex align-items-center rounded-1"
                            >
                              <input class="form-check-input m-0 me-2" type="checkbox" />
                              Emily Clark
                            </label>
                          </li>
                          <li>
                            <label
                              class="dropdown-item px-2 d-flex align-items-center rounded-1"
                            >
                              <input class="form-check-input m-0 me-2" type="checkbox" />
                              David Anderson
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
                              Active
                            </label>
                          </li>
                          <li>
                            <label
                              class="dropdown-item px-2 d-flex align-items-center rounded-1"
                            >
                              <input class="form-check-input m-0 me-2" type="checkbox" />
                              Inactive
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
            <template v-if="column.key === 'Team'">
              <span
                :class="[
                  '',
                  {
                    'badge badge-soft-secondary': record.Team === 'Design',
                    'badge badge-soft-success': record.Team === 'Android',
                    'badge badge-soft-danger': record.Team === 'Testing',
                    'badge badge-soft-info': record.Team === 'Business',
                    'badge badge-soft-warning': record.Team === 'IOS',
                    'badge badge-soft-light text-dark': record.Team === 'PHP',
                    'badge badge-soft-orange': record.Team === 'HTML',
                    'badge badge-soft-pink': record.Team === 'React JS',
                    'badge badge-soft-teal': record.Team === 'Node JS',
                  },
                ]"
                >{{ record.Team }}
              </span>
            </template>
            <template v-if="column.key === 'Status'">
              <div>
                <vue3-select
                  v-model="record.Status"
                  :options="TeamSele"
                  placeholder="Active"
                  @update:modelValue="(val) => handleStatusChange(val, record)"
                />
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
    title: "Office",
    dataIndex: "Office",
    key: "Office",
    sorter: {
      compare: (a, b) => (a.Office.toLowerCase() > b.Office.toLowerCase() ? -1 : 1),
    },
  },
  {
    title: "Email",
    dataIndex: "Email",
    key: "Email",
    sorter: {
      compare: (a, b) => (a.Email.toLowerCase() > b.Email.toLowerCase() ? -1 : 1),
    },
  },
  {
    title: "Employment Type",
    dataIndex: "EmploymentType",
    key: "EmploymentType",
    sorter: {
      compare: (a, b) =>
        a.EmploymentType.toLowerCase() > b.EmploymentType.toLowerCase() ? -1 : 1,
    },
  },
  {
    title: "Position",
    dataIndex: "Position",
    key: "Position",
    sorter: {
      compare: (a, b) => (a.Position.toLowerCase() > b.Position.toLowerCase() ? -1 : 1),
    },
  },
  {
    title: "Start Date",
    dataIndex: "StartDate",
    key: "StartDate",
    sorter: {
      compare: (a, b) => (a.StartDate.toLowerCase() > b.StartDate.toLowerCase() ? -1 : 1),
    },
  },
  {
    title: "Team",
    dataIndex: "Team",
    key: "Team",
    sorter: {
      compare: (a, b) => (a.Team.toLowerCase() > b.Team.toLowerCase() ? -1 : 1),
    },
  },
  {
    title: "Status",
    key: "Status",
    sorter: false,
  },
];
const data = [
  {
    Name: "John Carter",
    Office: "Focus Technologies",
    Image: "employee-01.jpg",
    Email: "john@example.com",
    EmploymentType: "Permanent",
    Position: "Team Lead",
    StartDate: "20 Apr 2025",
    Team: "Design",
  },
  {
    Name: "Sophia White",
    Office: "Prime Wave Solutions",
    Image: "employee-02.jpg",
    Email: "sophia@example.com",
    EmploymentType: "Permanent",
    Position: "Team Lead",
    StartDate: "28 Mar 2025",
    Team: "Android",
  },
  {
    Name: "Michael Johnson",
    Office: "Nextivity Solutions",
    Image: "employee-03.jpg",
    Email: "michael@example.com",
    EmploymentType: "Permanent",
    Position: "Team Lead",
    StartDate: "15 Mar 2025",
    Team: "Testing",
  },
  {
    Name: "Emily Clark",
    Office: "Micronest Technologies",
    Image: "employee-04.jpg",
    Email: "emily@example.com",
    EmploymentType: "Permanent",
    Position: "Team Lead",
    StartDate: "20 Feb 2025",
    Team: "Business",
  },
  {
    Name: "David Anderson",
    Office: "Skylogic Solutions",
    Image: "employee-05.jpg",
    Email: "david@example.com",
    EmploymentType: "Permanent",
    Position: "Team Lead",
    StartDate: "10 Feb 2025",
    Team: "IOS",
  },
  {
    Name: "Olivia Haris",
    Office: "Mindora Technologies",
    Image: "employee-06.jpg",
    Email: "olivia@example.com",
    EmploymentType: "Permanent",
    Position: "Team Lead",
    StartDate: "22 Jan 2025",
    Team: "PHP",
  },
  {
    Name: "Robert Thomas",
    Office: "Trionix Technologies",
    Image: "employee-07.jpg",
    Email: "robert@example.com",
    EmploymentType: "Permanent",
    Position: "Team Lead",
    StartDate: "04 Jan 2025",
    Team: "HTML",
  },
  {
    Name: "Emma Lewis",
    Office: "Maventech Technologies",
    Image: "employee-08.jpg",
    Email: "emma@example.com",
    EmploymentType: "Permanent",
    Position: "Team Lead",
    StartDate: "24 Dec 2024",
    Team: "React JS",
  },
  {
    Name: "Daniel Martinz",
    Office: "Core Technologies",
    Image: "employee-09.jpg",
    Email: "daniel@example.com",
    EmploymentType: "Permanent",
    Position: "Team Lead",
    StartDate: "12 Dec 2024",
    Team: "Design",
  },
  {
    Name: "Amelia Curr",
    Office: "Zenith Technologies",
    Image: "employee-10.jpg",
    Email: "amelia@example.com",
    EmploymentType: "Permanent",
    Position: "Super Admin",
    StartDate: "17 Nov 2024",
    Team: "Node JS",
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
      selected: "Active",
      TeamSele: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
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
          record.Office.toLowerCase().includes(query) ||
          record.Email.toLowerCase().includes(query) ||
          record.EmploymentType.toLowerCase().includes(query) ||
          record.Position.toLowerCase().includes(query) ||
          record.StartDate.toLowerCase().includes(query) ||
          record.Team.toLowerCase().includes(query)
        );
      });
    },
  },
};
</script>
