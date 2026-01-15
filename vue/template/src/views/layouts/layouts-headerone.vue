<template>
  <!-- Topbar Start -->
  <header class="navbar-header navbar-header-two navbar-header-three">
    <div class="page-container topbar-menu mb-3">
      <div class="row flex-fill align-items-center">
        <div class="col-lg-4">
          <div class="navbar-logo">
            <router-link to="/dashboard/admin-dashboard"
              ><img src="@/assets/img/logo-white.svg" alt=""
            /></router-link>
          </div>
        </div>
        <div class="col-lg-8 text-end">
          <div class="d-flex align-items-center justify-content-end">
            <!-- Search -->
            <div class="align-items-center header-search d-lg-flex d-none me-2">
              <div class="input-icon-start position-relative">
                <span class="input-icon-addon">
                  <i class="ti ti-search"></i>
                </span>
                <input type="text" class="form-control" placeholder="Search Keyword" />
                <span
                  class="input-icon-addon text-dark fs-18 d-inline-flex p-0 header-search-icon"
                  ><i class="ti ti-command"></i
                ></span>
              </div>
            </div>
            <!-- Calendar -->

            <!-- Light/Dark Mode Button -->
            <div class="header-item d-none d-sm-flex me-2">
              <button
                id="light-dark-mode"
                type="button"
                class="rounded-circle border-0 bg-white"
                :class="{
                  'topbar-link btn btn-icon topbar-link activate': true,
                  activate: isDarkMode,
                }"
                @click="toggleDarkMode"
              >
                <i class="fs-16 ti" :class="[isDarkMode ? 'ti-sun' : 'ti-moon']"></i>
              </button>
            </div>

            <div class="header-item">
              <div class="me-2">
                <router-link
                  to="/report-calendar"
                  class="btn topbar-link rounded-circle border-0 bg-white"
                  ><i class="ti ti-calendar-star fs-16"></i
                ></router-link>
              </div>
            </div>
            <div
              class="dropdown profile-dropdown d-flex align-items-center justify-content-center"
            >
              <a
                href="javascript:void(0);"
                class="topbar-link dropdown-toggle drop-arrow-none position-relative"
                data-bs-toggle="dropdown"
                data-bs-offset="0,22"
                aria-haspopup="false"
                aria-expanded="false"
              >
                <img
                  src="@/assets/img/users/user-01.jpg"
                  width="32"
                  class="rounded-circle d-flex"
                  alt="user-image"
                />
                <span class="online text-success"
                  ><i
                    class="ti ti-circle-filled d-flex bg-white rounded-circle border border-1 border-white"
                  ></i
                ></span>
              </a>
              <div class="dropdown-menu dropdown-menu-end dropdown-menu-md p-2">
                <div class="d-flex align-items-center bg-light rounded-3 p-2 mb-2">
                  <img
                    src="@/assets/img/users/user-01.jpg"
                    class="rounded-circle"
                    width="42"
                    height="42"
                    alt=""
                  />
                  <div class="ms-2">
                    <p class="fw-medium text-dark mb-0">Jimmy Anderson</p>
                    <span class="d-block fs-13">Administrator</span>
                  </div>
                </div>

                <!-- Item-->
                <router-link to="/settings" class="dropdown-item">
                  <i class="ti ti-settings me-1 align-middle"></i>
                  <span class="align-middle">Settings</span>
                </router-link>

                <!-- item -->
                <div
                  class="form-check form-switch form-check-reverse d-flex align-items-center justify-content-between dropdown-item mb-0"
                >
                  <label class="form-check-label" for="notify"
                    ><i class="ti ti-bell me-1"></i>Notifications</label
                  >
                  <input
                    class="form-check-input me-0"
                    type="checkbox"
                    role="switch"
                    id="notify"
                  />
                </div>

                <!-- Item-->
                <div class="pt-2 mt-2 border-top">
                  <router-link to="/" class="dropdown-item text-danger">
                    <i class="ti ti-logout me-1 fs-17 align-middle"></i>
                    <span class="align-middle">Log Out</span>
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="horizontal-main-menu">
      <div class="card">
        <div class="card-body">
          <ul>
            <li>
              <router-link
                to="/dashboard/admin-dashboard-4"
                class="btn btn-primary fw-semibold"
              >
                <i class="ti ti-home me-1"></i>Dashboard
              </router-link>
            </li>
            <li>
              <router-link
                to="/employees/employees-list"
                class="btn btn-outline-white fw-semibold"
              >
                <i class="ti ti-users me-1"></i>Employees
              </router-link>
            </li>
            <li>
              <router-link
                to="/company/companies"
                class="btn btn-outline-white fw-semibold"
              >
                <i class="ti ti-building-community me-1"></i>Companies
              </router-link>
            </li>
            <li>
              <router-link
                to="/report-calendar"
                class="btn btn-outline-white fw-semibold"
              >
                <i class="ti ti-calendar me-1"></i>Calendar
              </router-link>
            </li>
            <li>
              <router-link
                to="/report-calendar"
                class="btn btn-outline-white fw-semibold"
              >
                <i class="ti ti-calendar-star me-1"></i>Leaves
              </router-link>
            </li>
            <li>
              <router-link
                to="/reviews/reviews-list"
                class="btn btn-outline-white fw-semibold"
              >
                <i class="ti ti-stars me-1"></i>Reviews
              </router-link>
            </li>
            <li>
              <router-link to="/team-report" class="btn btn-outline-white fw-semibold">
                <i class="ti ti-report me-1"></i>Reports
              </router-link>
            </li>
            <li>
              <router-link to="/manage" class="btn btn-outline-white fw-semibold">
                <i class="ti ti-settings-2 me-1"></i>Manage
              </router-link>
            </li>
            <li>
              <router-link to="/settings" class="btn btn-outline-white fw-semibold">
                <i class="ti ti-user-edit me-1"></i>Profile
              </router-link>
            </li>
            <li>
              <router-link to="/settings" class="btn btn-outline-white fw-semibold">
                <i class="ti ti-settings me-1"></i>Settings
              </router-link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </header>
  <!-- Topbar End -->
</template>
<script>
import { ref, onMounted } from "vue";

export default {
  data() {
    return {};
  },
  setup() {
    const isDarkMode = ref(false);

    const setThemeAttribute = (enabled) => {
      document.documentElement.setAttribute("data-bs-theme", enabled ? "dark" : "light");
      document.documentElement.setAttribute("data-topbar", enabled ? "white" : "white");
    };

    const toggleDarkMode = () => {
      isDarkMode.value = !isDarkMode.value;
      localStorage.setItem("dark", isDarkMode.value ? "enabled" : "disabled");
      setThemeAttribute(isDarkMode.value);
    };

    const initializeDarkMode = () => {
      const darkMode = localStorage.getItem("dark");
      isDarkMode.value = darkMode === "enabled";
      setThemeAttribute(isDarkMode.value);
    };

    onMounted(() => {
      initializeDarkMode();
    });

    return {
      isDarkMode,
      toggleDarkMode,
    };
  },
};
</script>
