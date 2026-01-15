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
            <div class="d-flex align-items-sm-center flex-sm-row flex-column gap-2 pb-3">
                <div class="flex-grow-1">
                    <h5 class="fw-bold mb-0">Contacts</h5>
                </div>
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
                        <li class="breadcrumb-item d-flex align-items-center"><router-link to="/dashboard/admin-dashboard"><i class="ti ti-home me-1"></i>Home</router-link></li>
                        <li class="breadcrumb-item d-flex align-items-center"><a href="javascript:void(0);">Applications</a></li>
                        <li class="breadcrumb-item active" aria-current="page">Contacts</li>
                    </ol>
                </nav>
            </div>
            <!-- End Page Header -->

            <div class=" d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
                <div class="datatable-search">
                    <a href="javascript:void(0);" class="input-text"><i class="ti ti-search"></i></a>
                    <input
                        type="text"
                        class="form-control"
                        placeholder="Search"
                        v-model="searchQuery"
                    />
                </div>
                <div class="d-flex align-items-center flex-wrap row-gap-3">
                    <div class="dropdown me-2">
                        <a href="javascript:void(0);" class="dropdown-toggle btn fs-14 btn-outline-white bg-white btn-md d-inline-flex align-items-center" data-bs-toggle="dropdown">
                            Status
                        </a>
                        <ul class="dropdown-menu dropdown-menu-end p-1">
                            <li>
                                <a href="javascript:void(0);" class="dropdown-item rounded-1">Active</a>
                            </li>
                            <li>
                                <a href="javascript:void(0);" class="dropdown-item rounded-1">Inactive</a>
                            </li>

                        </ul>
                    </div>
                    <div class="dropdown">
                        <a href="javascript:void(0);" class="dropdown-toggle btn fs-14 btn-outline-white bg-white btn-md d-inline-flex align-items-center" data-bs-toggle="dropdown">
                            Sort By : Last 7 Days
                        </a>
                        <ul class="dropdown-menu dropdown-menu-end p-1">
                            <li>
                                <a href="javascript:void(0);" class="dropdown-item rounded-1">Recently Added</a>
                            </li>
                            <li>
                                <a href="javascript:void(0);" class="dropdown-item rounded-1">Ascending</a>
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
                    <a href="javascript:void(0);" class="btn btn-primary ms-2" data-bs-toggle="modal" data-bs-target="#add-contact"><i class="ti ti-circle-plus me-1"></i>Add Contact</a>
                </div>
            </div>
            <div class="table-responsive">                
                <a-table class="table table-nowrap datatable" :columns="columns" :data-source="filteredPages">
                    <template #bodyCell="{ column, record }">
                        <template v-if="column.key === 'Name'">
                            <div class="d-flex align-items-center">
                                <a href="javascript:void(0);" class="avatar avatar-sm me-2">
                                    <img
                                        :src="getImageUrl(record.Image)"
                                        alt="product"
                                        class="rounded-circle"
                                    />
                                </a>
                                <a href="javascript:void(0);">{{ record.Name }}</a>
                            </div>
                        </template>
                        <template v-if="column.key === 'Status'">
                            <span class="d-inline-flex align-items-center p-1 pe-2 rounded-1 badge badge-soft-success text-success fs-10">
                                <i class="ti ti-point-filled me-1 fs-11"></i>{{ record.Status }}
                            </span>
                        </template>
                        <template v-if="column.key === 'action'">
                            <div class="d-inline-flex align-items-center">
                                <a
                                    href="#"
                                    class="btn btn-icon btn-sm btn-outline-white border-0"
                                    data-bs-toggle="modal"
                                    data-bs-target="#edit-contact"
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
        <div class="footer d-flex align-items-center justify-content-between flex-column flex-sm-row row-gap-2 border-top py-2 px-3">
            <p class="text-dark mb-0">2025 &copy; <a href="javascript:void(0);" class="link-primary">Dleo HR</a>, All Rights Reserved</p>
            <p class="text-dark mb-0">Design & Developed by <a href="https://dreamstechnologies.com/" target="_blank" class="link-primary">Dreams Technologies</a></p>
        </div>
        <!-- Footer End -->

    </div>

    <!-- ========================
        End Page Content
    ========================= -->

    <contacts-modal></contacts-modal>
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
    title: "Role",
    dataIndex: "Role",
    sorter: {
      compare: (a, b) => (a.Role.toLowerCase() > b.Role.toLowerCase() ? -1 : 1),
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
const data = [
  {
    key: "1",
    Image: "user-33.jpg",
    Name: "Carl Evans",
    Email: "carlevans@example.com",
    Phone: "12163547758",
    Role: "Admin",
    Status: "Active",
  },
  {
    key: "2",
    Image: "user-02.jpg",
    Name: "Minerva Rameriz",
    Email: "rameriz@example.com",
    Phone: "11367529510",
    Role: "Manager",
    Status: "Active",
  },
  {
    key: "3",
    Image: "user-34.jpg",
    Name: "Robert Lamon",
    Email: "robert@example.com",
    Phone: "15362789414",
    Role: "Salesman",
    Status: "Active",
  },
  {
    key: "4",
    Image: "user-35.jpg",
    Name: "Patricia Lewis",
    Email: "patricia@example.com",
    Phone: "18513094627",
    Role: "Supervisor",
    Status: "Active",
  },
  {
    key: "5",
    Image: "user-36.jpg",
    Name: "Mark Joslyn",
    Email: "markjoslyn@example.com",
    Phone: "14678219025",
    Role: "Store Keeper",
    Status: "Active",
  },
  {
    key: "6",
    Image: "user-37.jpg",
    Name: "Marsha Betts",
    Email: "marshabetts@example.com",
    Phone: "10913278319",
    Role: "Purchase",
    Status: "Active",
  },
  {
    key: "7",
    Image: "user-28.jpg",
    Name: "Daniel Jude",
    Email: "daieljude@example.com",
    Phone: "19125852947",
    Role: "Delivery Biker",
    Status: "Active",
  },
  {
    key: "8",
    Image: "user-38.jpg",
    Name: "Emma Bates",
    Email: "emmabates@example.com",
    Phone: "13671835209",
    Role: "Maintenance",
    Status: "Active",
  },
  {
    key: "9",
    Image: "user-39.jpg",
    Name: "Richard Fralick",
    Email: "richard@example.com",
    Phone: "19756194733",
    Role: "Quality Analyst",
    Status: "Active",
  },
  {
    key: "10",
    Image: "user-03.jpg",
    Name: "Michelle Robison",
    Email: "robinson@example.com",
    Phone: "19167850925",
    Role: "Accountant",
    Status: "Active",
  },
];

export default {
  data() {
    return {
      searchQuery: "",
      data,
      columns,      
    };
  },
  methods: {
    getImageUrl(imageName) {
      return new URL(`/src/assets/img/users/${imageName}`, import.meta.url)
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
          record.Role.toLowerCase().includes(query) ||
          record.Status.toLowerCase().includes(query)
        );
      });
    },
  },
};
</script>