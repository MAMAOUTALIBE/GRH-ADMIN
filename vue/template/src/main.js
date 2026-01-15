import { createApp } from 'vue'
import App from './App.vue'
import { router } from './routes/index';
import Vue3Select from 'vue3-select-component'
import Antd from 'ant-design-vue';
import { IconHome } from '@tabler/icons-vue';
import VueApexCharts from "vue3-apexcharts"; 
import VueFeather from 'vue-feather';
import FlagIcon from 'vue-flag-icon';
import StarRating from "vue3-star-ratings";
import Vue3Autocounter from 'vue3-autocounter';


import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'material-icons/css/material-icons.min.css';
import 'material-icons/css/material-icons.css';
import 'pe7-icon/dist/dist/pe-icon-7-stroke.css';
import 'typicons.font/src/font/typicons.css';
import 'weathericons/css/weather-icons.css'
import 'ionicons-npm/css/ionicons.css';
import '@/assets/css/tabler-icons.css'
import 'remixicon/fonts/remixicon.css';
import 'leaflet/dist/leaflet.css';
import '@/assets/scss/main.scss';

/********* Pages components **********/
import LayoutsHeader from '@/views/layouts/layouts-header.vue';
import LayoutsHeaderOne from '@/views/layouts/layouts-headerone.vue';
import LayoutsHeadertwo from '@/views/layouts/layouts-headertwo.vue';
import Layoutssidebar from '@/views/layouts/layouts-sidebar.vue';
import SidebarManu from '@/views/layouts/sidebar-manu.vue';
import ThemeSettings from '@/views/layouts/theme-settings.vue';

/********* Pages components **********/
import InvoiceTable from '@/views/pages/applications/invoices/invoice-table.vue';
import AllKanban from '@/views/pages/applications/kanban/all-kanban.vue';

/********* Modal components **********/
import CallHistoryModal from '@/components/modal/call-history-modal.vue';
import CalendarModal from '@/components/modal/calendar-modal.vue';
import ContactsModal from '@/components/modal/contacts-modal.vue';
import TotoModal from '@/components/modal/toto-modal.vue';
import NotesModal from '@/components/modal/notes-modal.vue';
import FileManagerModal from '@/components/modal/file-manager-modal.vue';
import CompanyDetailsModal from '@/components/modal/company-details-modal.vue';
import EmployeeTeamModal from '@/components/modal/employee-team-modal.vue';
import EmployeeOfficeModal from '@/components/modal/employee-office-modal.vue';
import EmployeeDetailsModal from '@/components/modal/employee-details-modal.vue';


const app = createApp(App);


/********* Pages components **********/
app.component('layouts-header', LayoutsHeader)
app.component('layouts-sidebar', Layoutssidebar)
app.component('layouts-headerone', LayoutsHeaderOne)
app.component('layouts-headertwo', LayoutsHeadertwo)
app.component('sidebar-manu', SidebarManu)
app.component('theme-settings', ThemeSettings)


/********* Pages components **********/
app.component('invoice-table', InvoiceTable)
app.component('all-kanban', AllKanban)

/********* Modal components **********/
app.component('call-history-modal', CallHistoryModal)
app.component('calendar-modal', CalendarModal)
app.component('contacts-modal', ContactsModal)
app.component('todo-modal', TotoModal)
app.component('notes-modal', NotesModal)
app.component('file-manager-modal', FileManagerModal)
app.component('company-details-modal', CompanyDetailsModal)
app.component('employee-team-modal', EmployeeTeamModal)
app.component('employee-office-modal', EmployeeOfficeModal)
app.component('employee-details-modal', EmployeeDetailsModal)

app.component('vue3-select', Vue3Select);
app.component(VueFeather.name, VueFeather)
app.component('IconHome', IconHome);
app.component('vue3-autocounter', Vue3Autocounter)
app.component('star-rating', StarRating)
app.use(VueApexCharts)
app.use(FlagIcon)
app.use(Antd)
app.use(router).mount('#app'); 

