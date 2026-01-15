<template>
  <!-- Sidenav Menu Start -->
  <div class="sidebar" id="sidebar">
    <!-- Start Logo -->
    <div class="sidebar-logo">
      <div>
        <!-- Logo Normal -->
        <router-link to="/dashboard/admin-dashboard" class="logo logo-normal">
          <img src="@/assets/img/logo.svg" alt="Logo" />
        </router-link>

        <!-- Logo Small -->
        <router-link to="/dashboard/admin-dashboard" class="logo-small">
          <img src="@/assets/img/logo-small.svg" alt="Logo" />
        </router-link>

        <!-- Logo Dark -->
        <router-link to="/dashboard/admin-dashboard" class="dark-logo">
          <img src="@/assets/img/logo-white.svg" alt="Logo" />
        </router-link>
      </div>
      <button class="sidenav-toggle-btn btn p-0" id="toggle_btn" @click="toggleSidebar">
        <i class="ti ti-chevron-left-pipe"></i>
      </button>

      <!-- Sidebar Menu Close -->
      <button class="sidebar-close" @click="closeSidebar">
        <i class="ti ti-x align-middle"></i>
      </button>
    </div>
    <!-- End Logo -->

    <!-- Sidenav Menu -->
    <div class="sidebar-inner" data-simplebar>
      <simplebar id="scrollbar" class="h-100" ref="scrollbar">
        <div id="sidebar-menu" class="sidebar-menu">
          <sidebar-manu></sidebar-manu>
        </div>
        <div class="sidebar-footer">
          <div class="bg-light p-2 rounded d-flex align-items-center">
            <a href="#" class="avatar avatar-md me-2"
              ><img src="@/assets/img/users/avatar-2.jpg" alt=""
            /></a>
            <div>
              <h6 class="fs-14 fw-semibold mb-1"><a href="#">Joseph Smith</a></h6>
              <p class="fs-13 mb-0">admin@example.com</p>
            </div>
          </div>
        </div>
        <div class="p-3 pt-0">
          <router-link to="/" class="btn btn-danger w-100"
            ><i class="ti ti-logout-2 me-1"></i>Logout</router-link
          >
        </div>
      </simplebar>
    </div>
  </div>
  <!-- Sidenav Menu End -->
</template>

<script>
import simplebar from "simplebar-vue";
import "simplebar-vue/dist/simplebar.min.css";

export default {
  components: {
    simplebar,
  },
  data() {
    return {};
  },
  mounted() {
    this.initMouseoverListener();
  },
  methods: {
    toggleSidebar() {
      const body = document.body;
      body.classList.toggle("mini-sidebar");
    },
    closeSidebar() {
      const body = document.body;
      body.classList.remove("slide-nav");
    },
    initMouseoverListener() {
      document.addEventListener("mouseover", this.handleMouseover);
    },
    handleMouseover(e) {
      e.stopPropagation();

      const body = document.body;
      const toggleBtn = document.getElementById("toggle_btn");

      if (body.classList.contains("mini-sidebar")) {
        const target = e.target.closest(".sidebar, .header-left");

        if (target) {
          body.classList.add("expand-menu");
        } else if (body.classList.contains("expand-menu")) {
          body.classList.remove("expand-menu");
        }

        e.preventDefault();
      }
    },
  },
  beforeUnmount() {
    document.removeEventListener("mouseover", this.handleMouseover);
  },
};
</script>
