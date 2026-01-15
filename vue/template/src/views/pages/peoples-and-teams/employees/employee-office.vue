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
                    <a href="javascript:void(0);" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#add_modal"><i class="ti ti-circle-plus me-1"></i>New Office</a>
                </div>
            </div>
            <!-- End Page Header -->

            <div class="d-flex align-items-center mb-3">
                <router-link to="/employees/employees" class="btn btn-sm btn-light border fs-14 me-2">All Employees</router-link>
                <router-link to="/employees/employee-team" class="btn btn-sm btn-light border fs-14 me-2">Team</router-link>
                <router-link to="/employees/employee-office" class="btn btn-sm btn-dark fs-14">Offices</router-link>
            </div>

            <div class="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                <div class="datatable-search">
                    <a href="javascript:void(0);" class="input-text"><i class="ti ti-search"></i></a>
                    <input
                        type="text"
                        class="form-control"
                        placeholder="Search"
                        v-model="searchQuery"
                    />
                </div>
                <div class="d-flex align-items-center">
                    <div class="d-flex align-items-center border rounded table-grid me-2">
                        <router-link to="/employees/employee-office" class="btn p-1 btn-primary"><i class="ti ti-list"></i></router-link>
                        <router-link to="/employees/employees-grid" class="btn p-1"><i class="ti ti-layout-grid"></i></router-link>
                    </div>
                    <div class="dropdown me-2">
                        <a href="javascript:void(0);" class="btn fs-14 py-1 btn-outline-white d-inline-flex align-items-center" data-bs-toggle="dropdown" data-bs-auto-close="outside">
                            <i class="ti ti-filter me-1"></i>Filter
                        </a>
                        <div class="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0 border-0" id="filter-dropdown">
                            <div class="card mb-0">
                                <div class="card-header">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <h6 class="fw-bold mb-0">Filter</h6>
                                        <div class="d-flex align-items-center">
                                            <a href="javascript:void(0);" class="link-danger text-decoration-underline">Clear All</a>
                                        </div>
                                    </div>
                                </div>
                                <form action="#">
                                    <div class="card-body">
                                        <div class="mb-3">
                                            <div class="d-flex align-items-center justify-content-between">
                                                <label class="form-label">Office Name</label>
                                                <a href="javascript:void(0);" class="link-primary mb-1">Reset</a>
                                            </div>
                                            <div class="dropdown">
                                                <a href="javascript:void(0);" class="dropdown-toggle justify-content-between btn bg-light justify-content-start border w-100" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="true">
                                                    Select
                                                </a>
                                                <ul class="dropdown-menu dropdown-menu w-100">
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Focus Technologies
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Prime Wave Solutions
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Nextivity Solutions
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Micronest Technologies
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Skylogic Solutions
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
                                                <a href="javascript:void(0);" class="dropdown-toggle justify-content-between btn bg-light justify-content-start border w-100" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="true">
                                                    Select
                                                </a>
                                                <ul class="dropdown-menu dropdown-menu w-100">
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Active
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Inactive
                                                        </label>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="card-footer d-flex align-items-center justify-content-end">
                                        <button type="button" class="btn btn-outline-white me-2" id="close-filter">Close</button>
                                        <button type="submit" class="btn btn-primary">Filter</button>
                                    </div>
                                </form>
                            </div>
                        </div>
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

            <div class="table-responsive">
                <a-table class="table table-nowrap datatable" :columns="columns" :data-source="filteredPages">
                    <template #bodyCell="{ column, record }">
                        <template v-if="column.key === 'Office_Name'">
                            <div class="d-flex align-items-center">
                                <a href="javascript:void(0);" class="avatar avatar-sm rounded-circle bg-light border">
                                    <img :src="getImageUrl(record.Image)" class="w-auto h-auto" alt="img">
                                </a>
                                <div class="ms-2">
                                    <h6 class="fs-14 mb-0"><a href="javascript:void(0);">{{record.Office_Name}}</a></h6>
                                </div>
                            </div>
                        </template>
                        <template v-if="column.key === 'Status'">
                            <div>
                                <vue3-select v-model="selected" :options="Status" placeholder="Select" />
                            </div>
                        </template>
                        <template v-if="column.key === 'action'">
                            <div class="d-inline-flex align-items-center">
                                <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#edit_modal"><i class="ti ti-edit"></i></a>
                                <a href="#" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
                            </div>
                        </template>
                    </template>
                </a-table>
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

    <employee-office-modal></employee-office-modal>
</template>

<script>
const data = [
 {
   "Office_Name": "Focus Technologies",
   "Image": "office-01.svg",
   "Total_Teams": "12",
   "Total_Employees": "240",
   "Status": "Active"
 },
 {
   "Office_Name": "Prime Wave Solutions",
   "Image": "office-02.svg",
   "Total_Teams": "10",
   "Total_Employees": "170",
   "Status": "Active"
 },
 {
   "Office_Name": "Nextivity Solutions",
   "Image": "office-03.svg",
   "Total_Teams":" 8",
   "Total_Employees": "150",
   "Status": "Active"
 },
 {
   "Office_Name": "Micronest Technologies",
   "Image": "office-04.svg",
   "Total_Teams":" 6",
   "Total_Employees": "180",
   "Status": "Active"
 },
 {
   "Office_Name": "Skylogic Solutions",
   "Image": "office-05.svg",
   "Total_Teams":" 8",
   "Total_Employees": "200",
   "Status": "Active"
 },
 {
   "Office_Name": "Mindora Technologies",
   "Image": "office-06.svg",
   "Total_Teams": "10",
   "Total_Employees": "220",
   "Status": "Active"
 },
 {
   "Office_Name": "Trionix Technologies",
   "Image": "office-07.svg",
   "Total_Teams": "15",
   "Total_Employees": "160",
   "Status": "Active"
 },
 {
   "Office_Name": "Maventech Technologies",
   "Image": "office-08.svg",
   "Total_Teams":" 7",
   "Total_Employees": "140",
   "Status": "Active"
 },
 {
   "Office_Name": "Core Technologies",
   "Image": "office-09.svg",
   "Total_Teams":" 5",
   "Total_Employees": "155",
   "Status": "Active"
 },
 {
   "Office_Name": "Zenith Technologies",
   "Image": "office-10.svg",
   "Total_Teams":" 8",
   "Total_Employees": "210",
   "Status": "Active"
 }
]

const columns = [
  {
    title: "Office Name",
    dataIndex: "Office_Name",
    key: "Office_Name",
    sorter: {
      compare: (a, b) => (a.Office_Name.toLowerCase() > b.Office_Name.toLowerCase() ? -1 : 1),
    },
  },
  {
    title: "Total Teams",
    dataIndex: "Total_Teams",
    sorter: {
      compare: (a, b) => a.Total_Teams.toLowerCase() > b.Total_Teams.toLowerCase() ? -1 : 1,
    },
  },
  {
    title: "Total_Employees",
    dataIndex: "Total_Employees",
    sorter: {
      compare: (a, b) => a.Total_Employees.toLowerCase() > b.Total_Employees.toLowerCase() ? -1 : 1,
    },
  },
  {
    title: "Status",
    dataIndex: "Status",
    key: "Status",
    sorter: {
      compare: (a, b) => a.Status.toLowerCase() > b.Status.toLowerCase() ? -1 : 1,
    },
  },
  {
    title: "Action",
    key: "action",
    sorter: false,
  },
];

export default {
    data(){
        return{
            selected: "Active",
            Status: [
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
                { label: "Invited", value: "Invited" },
            ],
            searchQuery: "",
            data,
            columns,
        }
    },
    methods: {
        getImageUrl(imageName) {
            return new URL(`/src/assets/img/office/${imageName}`, import.meta.url)
            .href;
        },
    },
    computed: {
        filteredPages() {
            const query = this.searchQuery.toLowerCase();
                return this.data.filter((record) => {
                    return (
                    record.Office_Name.toLowerCase().includes(query) ||
                    record.Total_Teams.toLowerCase().includes(query) ||
                    record.Total_Employees.toLowerCase().includes(query) ||
                    record.Status.toLowerCase().includes(query) 
                );
            });
        },
    },
}
</script>