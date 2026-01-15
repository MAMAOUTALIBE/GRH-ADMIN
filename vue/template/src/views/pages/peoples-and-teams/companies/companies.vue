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
                    <h5 class="fw-bold">Companies</h5>
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                            <li class="breadcrumb-item d-flex align-items-center"><router-link to="/dashboard/admin-dashboard"><i class="ti ti-home me-1"></i>Home</router-link></li>
                            <li class="breadcrumb-item active" aria-current="page">Companies</li>
                        </ol>
                    </nav>
                </div>
                <div>
                    <router-link to="/company/add-company" class="btn btn-primary"><i class="ti ti-circle-plus me-1"></i>New Company</router-link>
                </div>
            </div>
            <!-- End Page Header -->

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
                                                            Nexa Core Solutions
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Byte Forge Technologies
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Code Pulse Innovations
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Quantum Stack Solutions
                                                        </label>
                                                    </li>
                                                    <li>
                                                        <label class="dropdown-item px-2 d-flex align-items-center rounded-1">
                                                            <input class="form-check-input m-0 me-2" type="checkbox">
                                                            Cognitix Technologies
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
                    <div>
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
            </div>

            <div class="table-responsive">
                <a-table class="table table-nowrap datatable" :columns="columns" :data-source="filteredPages">
                    <template #bodyCell="{ column, record }">
                        <template v-if="column.key === 'Name'">
                            <div class="d-flex align-items-center">
                                <router-link to="/company/company-details" class="avatar avatar-sm rounded-circle bg-light border">
                                    <img :src="getImageUrl(record.Image)" class="w-auto h-auto" alt="img">
                                </router-link>
                                <div class="ms-2">
                                    <h6 class="fs-14 mb-0"><router-link to="/company/company-details">{{record.Name}}</router-link></h6>
                                </div>
                            </div>
                        </template>
                        <template v-if="column.key === 'Status'">
                            <div>
                                <vue3-select v-model="selected" :options="Status" placeholder="select"/>
                            </div>
                        </template>
                        <template v-if="column.key === 'action'">
                            <div class="d-inline-flex align-items-center">
                                <router-link to="/company/edit-company" class="btn btn-icon btn-sm btn-outline-white border-0"><i class="ti ti-edit"></i></router-link>
                                <a href="javascript:void(0);" class="btn btn-icon btn-sm btn-outline-white border-0" data-bs-toggle="modal" data-bs-target="#delete_modal"><i class="ti ti-trash"></i></a>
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
                        <p class="mb-3">Are you sure want to delete company?</p>
                        <div class="d-flex justify-content-center">
                            <a href="javascript:void(0);" class="btn btn-outline-white w-100 me-2" data-bs-dismiss="modal">Cancel</a>
                            <router-link to="/company/companies" class="btn btn-danger w-100">Yes, Delete</router-link>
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
   "Name": "Nexa Core Solutions",
   "Image": "company-01.svg",
   "Email": "contact@nexacore.com",
   "Phone": "+1 56598 98956",
   "Status": "Inactive"
 },
 {
   "Name": "Byte Forge Technologies",
   "Image": "company-02.svg",
   "Email": "info@byteforge.com",
   "Phone": "+1 25669 88985",
   "Status": "Inactive"
 },
 {
   "Name": "Code Pulse Innovations",
   "Image": "company-03.svg",
   "Email": "support@codepulse.com",
   "Phone": "+1 54698 55468",
   "Status": "Active"
 },
 {
   "Name": "Quantum Stack Solutions",
   "Image": "company-04.svg",
   "Email": "hello@quantumstack.com",
   "Phone": "+1 32569 15458",
   "Status": "Inactive"
 },
 {
   "Name": "Cognitix Technologies",
   "Image": "company-05.svg",
   "Email": "info@cognitix.com",
   "Phone": "+1 65895 47878",
   "Status": "Inactive"
 },
 {
   "Name": "Data Spire Technologies",
   "Image": "company-06.svg",
   "Email": "support@dataspire.com",
   "Phone": "+1 14782 14578",
   "Status": "Active"
 },
 {
   "Name": "Nebula Technologies",
   "Image": "company-07.svg",
   "Email": "contact@nebula.com",
   "Phone": "+1 12488 14457",
   "Status": "Active"
 },
 {
   "Name": "Cloud Morph Technologies",
   "Image": "company-08.svg",
   "Email": "info@cloudmorph.com",
   "Phone": "+1 12781 02567",
   "Status": "Inactive"
 },
 {
   "Name": "Dock Sphere Solutions",
   "Image": "company-09.svg",
   "Email": "hello@docksphere.com",
   "Phone": "+1 24558 56599",
   "Status": "Active"
 },
 {
   "Name": "Hexora Technologies",
   "Image": "company-10.svg",
   "Email": "support@hexora.com",
   "Phone": "+1 12124 14255",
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
    title: "Email",
    dataIndex: "Email",
    sorter: {
      compare: (a, b) =>
        a.Email.toLowerCase() > b.Email.toLowerCase() ? -1 : 1,
    },
  },
  {
    title: "Phone",
    dataIndex: "Phone",
    sorter: {
      compare: (a, b) =>
        a.Phone.toLowerCase() > b.Phone.toLowerCase() ? -1 : 1,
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
            selected: "Inactive",
            searchQuery: "",
            Status: [
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
            ],
            data,
            columns,
        }
    },
    methods: {
        getImageUrl(imageName) {
            return new URL(`/src/assets/img/company/${imageName}`, import.meta.url)
            .href;
        },
    },
    computed: {
        filteredPages() {
            const query = this.searchQuery.toLowerCase();
                return this.data.filter((record) => {
                    return (
                    record.Name.toLowerCase().includes(query) ||
                    record.Email.toLowerCase().includes(query) ||
                    record.Phone.toLowerCase().includes(query) ||
                    record.Status.toLowerCase().includes(query)
                    );
            });
        },
    },
}
</script>