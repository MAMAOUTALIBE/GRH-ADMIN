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
                    <a href="javascript:void(0);" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#add_modal"><i class="ti ti-circle-plus me-1"></i>New Team</a>
                </div>
            </div>
            <!-- End Page Header -->

            <div class="d-flex align-items-center mb-3">
                <router-link to="/employees/employees-list" class="btn btn-sm btn-light border fs-14 me-2">All Employees</router-link>
                <router-link to="/employees/employee-team" class="btn btn-sm btn-dark fs-14 me-2">Team</router-link>
                <router-link to="/employees/employee-office" class="btn btn-sm btn-light fs-14 border">Offices</router-link>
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
                        <router-link to="/employees/employee-team" class="btn p-1 btn-primary"><i class="ti ti-list"></i></router-link>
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
                                                <label class="form-label">Team</label>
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
                                                            Android Team
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Business Team
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Design Team
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            HTML Team
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            IOS Team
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
                        <template v-if="column.key === 'Name'">
                            <h6 class="fs-14 mb-0">{{record.Name}}</h6>
                        </template>
                        <template v-if="column.key === 'Members'">
                            <div class="avatar-list-stacked">
                                <span class="avatar avatar-sm avatar-rounded">
                                    <img :src="getImageUrl(record.Members_Img)" alt="img">
                                </span>
                                <span class="avatar avatar-sm avatar-rounded">
                                    <img :src="getImageUrl(record.Members_Img1)" alt="img">
                                </span>
                                <span class="avatar avatar-sm avatar-rounded">
                                    <img :src="getImageUrl(record.Members_Img2)" alt="img">
                                </span>
                                <span class="avatar avatar-sm avatar-rounded">
                                    <img :src="getImageUrl(record.Members_Img3)" alt="img">
                                </span>
                                <a class="avatar avatar-sm bg-dark fs-14 text-white avatar-rounded" href="javascript:void(0);">
                                    +{{record.Members}}
                                </a>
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

    <employee-team-modal></employee-team-modal>
</template>

<script>
const data = [
 {
   "Team": "Design Team",
   "Total_Members": "12",
   "Members": "3",
   "Members_Img": "employee-01.jpg",
   "Members_Img1": "employee-02.jpg",
   "Members_Img2": "employee-03.jpg",
   "Members_Img3": "employee-04.jpg",
   "Status": "Active"
 },
 {
   "Team": "Android Team",
   "Total_Members": "10",
   "Members": "2",
   "Members_Img": "employee-05.jpg",
   "Members_Img1": "employee-06.jpg",
   "Members_Img2": "employee-07.jpg",
   "Members_Img3": "employee-08.jpg",
   "Status": "Active"
 },
 {
   "Team": "Testing Team",
   "Total_Members": "8",
   "Members": "2",
   "Members_Img": "employee-09.jpg",
   "Members_Img1": "employee-10.jpg",
   "Members_Img2": "employee-08.jpg",
   "Members_Img3": "employee-07.jpg",
   "Status": "Active"
 },
 {
   "Team": "Business Team",
   "Total_Members": "6",
   "Members": "5",
   "Members_Img": "employee-06.jpg",
   "Members_Img1": "employee-05.jpg",
   "Members_Img2": "employee-04.jpg",
   "Members_Img3": "employee-03.jpg",
   "Status": "Active"
 },
 {
   "Team": "IOS Team",
   "Total_Members": "8",
   "Members": "6",
   "Members_Img": "employee-01.jpg",
   "Members_Img1": "employee-02.jpg",
   "Members_Img2": "employee-03.jpg",
   "Members_Img3": "employee-04.jpg",
   "Status": "Active"
 },
 {
   "Team": "PHP Team",
   "Total_Members": "10",
   "Members": "2",
   "Members_Img": "employee-05.jpg",
   "Members_Img1": "employee-06.jpg",
   "Members_Img2": "employee-07.jpg",
   "Members_Img3": "employee-08.jpg",
   "Status": "Active"
 },
 {
   "Team": "HTML Team",
   "Total_Members": "15",
   "Members": "8",
   "Members_Img": "employee-09.jpg",
   "Members_Img1": "employee-10.jpg",
   "Members_Img2": "employee-08.jpg",
   "Members_Img3": "employee-07.jpg",
   "Status": "Active"
 },
 {
   "Team": "ReactJS Team",
   "Total_Members": "7",
   "Members": "6",
   "Members_Img": "employee-06.jpg",
   "Members_Img1": "employee-05.jpg",
   "Members_Img2": "employee-04.jpg",
   "Members_Img3": "employee-03.jpg",
   "Status": "Active"
 },
 {
   "Team": "Node JS Team",
   "Total_Members": "5",
   "Members": "4",
   "Members_Img": "employee-10.jpg",
   "Members_Img1": "employee-01.jpg",
   "Members_Img2": "employee-02.jpg",
   "Members_Img3": "employee-05.jpg",
   "Status": "Active"
 },
 {
   "Team": "Vue JS Team",
   "Total_Members": "8",
   "Members": "3",
   "Members_Img": "employee-10.jpg",
   "Members_Img1": "employee-01.jpg",
   "Members_Img2": "employee-02.jpg",
   "Members_Img3": "employee-05.jpg",
   "Status": "Active"
 }
];

const columns = [
  {
    title: "Team",
    dataIndex: "Team",
    key: "Team",
    sorter: {
      compare: (a, b) => (a.Team.toLowerCase() > b.Team.toLowerCase() ? -1 : 1),
    },
  },
  {
    title: "Total Members",
    dataIndex: "Total_Members",
    sorter: {
      compare: (a, b) => a.Total_Members.toLowerCase() > b.Total_Members.toLowerCase() ? -1 : 1,
    },
  },
  {
    title: "Members",
    dataIndex: "Members",
    key: "Members",
    sorter: {
      compare: (a, b) => a.Members.toLowerCase() > b.Members.toLowerCase() ? -1 : 1,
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
            return new URL(`/src/assets/img/employees/${imageName}`, import.meta.url)
            .href;
        },
    },
    computed: {
        filteredPages() {
            const query = this.searchQuery.toLowerCase();
                return this.data.filter((record) => {
                    return (
                    record.Team.toLowerCase().includes(query) ||
                    record.Total_Members.toLowerCase().includes(query) ||
                    record.Members.toLowerCase().includes(query) ||
                    record.Status.toLowerCase().includes(query) 
                );
            });
        },
    },
}
</script>