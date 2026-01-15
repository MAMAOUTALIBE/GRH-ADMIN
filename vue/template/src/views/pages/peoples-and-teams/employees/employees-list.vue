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
                    <router-link to="/employees/add-employee" class="btn btn-primary"><i class="ti ti-circle-plus me-1"></i>New Employee</router-link>
                </div>
            </div>
            <!-- End Page Header -->

            <div class="d-flex align-items-center mb-3">
                <router-link to="/employees/employees-list" class="btn btn-sm btn-dark fs-14 me-2">All Employees</router-link>
                <router-link to="/employees/employee-team" class="btn btn-sm btn-light border fs-14 me-2">Team</router-link>
                <router-link to="/employees/employee-office" class="btn btn-sm btn-light border fs-14">Offices</router-link>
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
                        <router-link to="/employees/employees-list" class="btn p-1 btn-primary"><i class="ti ti-list"></i></router-link>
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
                                                <label class="form-label">Name</label>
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
                                                            John Carter
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Sophia White
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Michael Johnson
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Emily Clark
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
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
                            <div class="d-flex align-items-center">
                                <router-link to="/employees/employee-details" class="avatar avatar-sm avatar-rounded">
                                    <img :src="getImageUrl(record.Image)" alt="img">
                                </router-link>
                                <div class="ms-2">
                                    <h6 class="fs-14 mb-0"><router-link to="/employees/employee-details">{{record.Name}}</router-link></h6>
                                </div>
                            </div>
                        </template>
                        <template v-if="column.key === 'Line_Manager'">
                            <div class="d-flex align-items-center">
                                <a href="javascript:void(0);" class="avatar avatar-sm avatar-rounded">
                                    <img :src="getImageUrlOne(record.Manager_Img)" alt="img">
                                </a>
                                <div class="ms-2">
                                    <h6 class="fs-14 mb-0"><a href="javascript:void(0);">{{record.Line_Manager}}</a></h6>
                                </div>
                            </div>
                        </template>
                        <template v-if="column.key === 'Team'">
                            <span :class="[ 'badge',
                                    {
                                        'badge-soft-secondary': record.Team === 'Design',
                                        'badge-soft-warning': record.Team === 'IOS',
                                        'badge-soft-info': record.Team === 'Business',
                                        'badge-soft-pink': record.Team === 'React JS',
                                        'badge-soft-danger': record.Team === 'Testing',
                                        'badge-soft-light text-dark': record.Team === 'PHP',
                                        'badge-soft-orange': record.Team === 'HTML',
                                        'badge-soft-success': record.Team === 'Android',
                                        'badge-soft-teal': record.Team === 'Node JS',
                                    },
                                ]"
                            >{{record.Team}}</span>
                        </template>
                        <template v-if="column.key === 'Status'">
                            <div>
                                <vue3-select v-model="selected" :options="Status" placeholder="" />
                            </div>
                        </template>
                        <template v-if="column.key === 'action'">
                            <div class="d-inline-flex align-items-center">
                                <router-link to="/employees/edit-employee" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-edit"></i></router-link>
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
                        <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2" data-bs-dismiss="modal">Cancel</a>
                        <router-link to="/employees/employees-list" class="btn btn-danger w-100">Yes, Delete</router-link>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Modal  -->
</template>

<script>
const data = [
 {
   "Name": "John Carter",
   "Image": "employee-01.jpg",
   "Line_Manager": "Braun Kelton",
   "Manager_Img": "manager-01.jpg",
   "Office": "Focus Technologies",
   "Position": "Team Lead",
   "Team": "Design",
   "Status": "Active"
 },
 {
   "Name": "Sophia White",
   "Image": "employee-02.jpg",
   "Line_Manager": "Sarah Michelle",
   "Manager_Img": "manager-02.jpg",
   "Office": "Prime Wave Solutions",
   "Position": "Team Lead",
   "Team": "Android",
   "Status": "Active"
 },
 {
   "Name": "Michael Johnson",
   "Image": "employee-03.jpg",
   "Line_Manager": "Daniel Patrick",
   "Manager_Img": "manager-03.jpg",
   "Office": "Nextivity Solutions",
   "Position": "Team Lead",
   "Team": "Testing",
   "Status": "Active"
 },
 {
   "Name": "Emily Clark",
   "Image": "employee-04.jpg",
   "Line_Manager": "Emily Lauren",
   "Manager_Img": "manager-04.jpg",
   "Office": "Micronest Technologies",
   "Position": "Team Lead",
   "Team": "Business",
   "Status": "Active"
 },
 {
   "Name": "David Anderson",
   "Image": "employee-05.jpg",
   "Line_Manager": "Ryan Christopher",
   "Manager_Img": "manager-05.jpg",
   "Office": "Skylogic Solutions",
   "Position": "Team Lead",
   "Team": "IOS",
   "Status": "Active"
 },
 {
   "Name": "Olivia Haris",
   "Image": "employee-06.jpg",
   "Line_Manager": "Jessica Renee",
   "Manager_Img": "manager-06.jpg",
   "Office": "Mindora Technologies",
   "Position": "Team Lead",
   "Team": "PHP",
   "Status": "Active"
 },
 {
   "Name": "Robert Thomas",
   "Image": "employee-07.jpg",
   "Line_Manager": "Michael Johnson",
   "Manager_Img": "manager-07.jpg",
   "Office": "Trionix Technologies",
   "Position": "Team Lead",
   "Team": "HTML",
   "Status": "Active"
 },
 {
   "Name": "Emma Lewis",
   "Image": "employee-08.jpg",
   "Line_Manager": "Abigail Harper",
   "Manager_Img": "manager-08.jpg",
   "Office": "Maventech Technologies",
   "Position": "Team Lead",
   "Team": "React JS",
   "Status": "Active"
 },
 {
   "Name": "Daniel Martinz",
   "Image": "employee-09.jpg",
   "Line_Manager": "Madison Andrew",
   "Manager_Img": "manager-09.jpg",
   "Office": "Core Technologies",
   "Position": "Team Lead",
   "Team": "Design",
   "Status": "Active"
 },
 {
   "Name": "Amelia Curr",
   "Image": "employee-10.jpg",
   "Line_Manager": "Victoria Celestie",
   "Manager_Img": "manager-10.jpg",
   "Office": "Zenith Technologies",
   "Position": "Super Admin",
   "Team": "Node JS",
   "Status": "Active"
 }
];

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
    title: "Line Manager",
    dataIndex: "Line_Manager",
    key: "Line_Manager",
    sorter: {
      compare: (a, b) => a.Line_Manager.toLowerCase() > b.Line_Manager.toLowerCase() ? -1 : 1,
    },
  },
  {
    title: "Office",
    dataIndex: "Office",
    sorter: {
      compare: (a, b) =>
        a.Office.toLowerCase() > b.Office.toLowerCase() ? -1 : 1,
    },
  },
  {
    title: "Position",
    dataIndex: "Position",
    sorter: {
      compare: (a, b) =>
        a.Position.toLowerCase() > b.Position.toLowerCase() ? -1 : 1,
    },
  },
  {
    title: "Team",
    dataIndex: "Team",
    key: "Team",
    sorter: {
      compare: (a, b) =>
        a.Team.toLowerCase() > b.Team.toLowerCase() ? -1 : 1,
    },
  },
  {
    title: "Status",
    dataIndex: "Status",
    key: "Status",
    sorter: {
      compare: (a, b) =>
        a.Status.toLowerCase() > b.Status.toLowerCase() ? -1 : 1,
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
            searchQuery: "",
            Status: [
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
                { label: "Invited", value: "Invited" },
            ],
            data,
            columns,
        }
    },
    methods: {
        getImageUrl(imageName) {
            return new URL(`/src/assets/img/employees/${imageName}`, import.meta.url)
            .href;
        },
        getImageUrlOne(imageName) {
            return new URL(`/src/assets/img/managers/${imageName}`, import.meta.url)
            .href;
        },
    },
    computed: {
        filteredPages() {
            const query = this.searchQuery.toLowerCase();
                return this.data.filter((record) => {
                    return (
                    record.Name.toLowerCase().includes(query) ||
                    record.Line_Manager.toLowerCase().includes(query) ||
                    record.Office.toLowerCase().includes(query) ||
                    record.Position.toLowerCase().includes(query) ||
                    record.Team.toLowerCase().includes(query) ||
                    record.Status.toLowerCase().includes(query)
                );
            });
        },
    },
}
</script>