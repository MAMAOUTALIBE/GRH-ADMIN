import { Routes } from '@angular/router';
import { AuthComponent } from './auth/auth.component';
import { LoginComponent } from './auth/login/login.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'index',
    pathMatch: 'full'
  },

    {
        path: '',
        loadComponent: () => import('./auth/auth.component').then((m) => m.AuthComponent),
        children: [
            {path: 'login', loadComponent: () => import('./auth/login/login.component').then((m) => m.LoginComponent),},
            {path: 'forgot-password', loadComponent: () => import('./auth/forgot-password/forgot-password.component').then((m) => m.ForgotPasswordComponent),},
            {path: 'email-verification', loadComponent: () => import('./auth/email-verification/email-verification.component').then((m) => m.EmailVerificationComponent),},
            {path: 'two-step-verification', loadComponent: () => import('./auth/two-step-verification/two-step-verification.component').then((m) => m.TwoStepVerificationComponent),},
            {path: 'reset-password', loadComponent: () => import('./auth/reset-password/reset-password.component').then((m) => m.ResetPasswordComponent),},
            {path: 'success', loadComponent: () => import('./auth/success/success.component').then((m) => m.SuccessComponent),},
            {path: 'register', loadComponent: () => import('./auth/register/register.component').then((m) => m.RegisterComponent),},
            {path: 'lock-screen', loadComponent: () => import('./auth/lock-screen/lock-screen.component').then((m) => m.LockScreenComponent),},
            {path: 'email-success', loadComponent: () => import('./auth/email-success/email-success.component').then((m) => m.EmailSuccessComponent),},
        ]
    },
     //Error
    { path: 'error', loadComponent: () => import('./error/error.component').then((m) => m.ErrorComponent,),
        children: [
          { path: '', loadComponent: () => import('./error/error-404/error-404.component').then((m) => m.Error404Component), },
          { path: 'error404', loadComponent: () => import('./error/error-404/error-404.component').then((m) => m.Error404Component), },
          { path: 'error500', loadComponent: () => import('./error/error-500/error-500.component').then((m) => m.Error500Component),},
        ],
      },
     //Features Routes//
     {
      path: '',
      loadComponent: () => import('./features/features.component').then((m) => m.FeaturesComponent),
      children: [
          {path: 'index', loadComponent: () => import('./features/dashboards/dashboard/dashboard.component').then((m) => m.DashboardComponent),},
          {path: 'index-2', loadComponent: () => import('./features/dashboards/dashboard-2/dashboard-2.component').then((m) => m.Dashboard2Component),},
          {path: 'index-3', loadComponent: () => import('./features/dashboards/dashboard-3/dashboard-3.component').then((m) => m.Dashboard3Component),},
          {path: 'index-4', loadComponent: () => import('./features/dashboards/dashboard-4/dashboard-4.component').then((m) => m.Dashboard4Component),},
          {path: 'employee-dashboard', loadComponent: () => import('./features/employee-dashboards/employee-dashboard/employee-dashboard.component').then((m) => m.EmployeeDashboardComponent),},
          {path: 'employee-dashboard-2', loadComponent: () => import('./features/employee-dashboards/employee-dashboard-2/employee-dashboard-2.component').then((m) => m.EmployeeDashboard2Component),},
          {path: 'employee-dashboard-3', loadComponent: () => import('./features/employee-dashboards/employee-dashboard-3/employee-dashboard-3.component').then((m) => m.EmployeeDashboard3Component),},
          {path: 'employee-dashboard-4', loadComponent: () => import('./features/employee-dashboards/employee-dashboard-4/employee-dashboard-4.component').then((m) => m.EmployeeDashboard4Component),},
          {path: 'companies', loadComponent: () => import('./features/peoples/companies/companies.component').then((m) => m.CompaniesComponent),
            children: [
              {path: 'companies-list', loadComponent: () => import('./features/peoples/companies/companies-list/companies-list.component').then((m) => m.CompaniesListComponent),},
              {path: 'add-company', loadComponent: () => import('./features/peoples/companies/add-company/add-company.component').then((m) => m.AddCompanyComponent),},
              {path: 'edit-company', loadComponent: () => import('./features/peoples/companies/edit-company/edit-company.component').then((m) => m.EditCompanyComponent),},
              {path: 'company-details', loadComponent: () => import('./features/peoples/companies/company-details/company-details.component').then((m) => m.CompanyDetailsComponent),},
            ]
          },
          {path: 'employees', loadComponent: () => import('./features/peoples/employees/employees.component').then((m) => m.EmployeesComponent),
            children: [
              { path: 'employee-list', loadComponent: () => import('./features/peoples/employees/employee-list/employee-list.component').then(m => m.EmployeeListComponent) },
              { path: 'employee-grid', loadComponent: () => import('./features/peoples/employees/employee-grid/employee-grid.component').then(m => m.EmployeeGridComponent) },
              { path: 'employee-team', loadComponent: () => import('./features/peoples/employees/employee-team/employee-team.component').then(m => m.EmployeeTeamComponent) },
              { path: 'employee-office', loadComponent: () => import('./features/peoples/employees/employee-office/employee-office.component').then(m => m.EmployeeOfficeComponent) },
              { path: 'add-employee', loadComponent: () => import('./features/peoples/employees/add-employee/add-employee.component').then(m => m.AddEmployeeComponent) },
              { path: 'edit-employee', loadComponent: () => import('./features/peoples/employees/edit-employee/edit-employee.component').then(m => m.EditEmployeeComponent) },
              { path: 'employee-details', loadComponent: () => import('./features/peoples/employees/employee-details/employee-details.component').then(m => m.EmployeeDetailsComponent) },
            ]
          },
          {path: 'reviews', loadComponent: () => import('./features/peoples/reviews/reviews.component').then((m) => m.ReviewsComponent),
            children: [
              { path: 'reviews-list', loadComponent: () => import('./features/peoples/reviews/reviews-list/reviews-list.component').then(m => m.ReviewsListComponent) },
              { path: 'add-review', loadComponent: () => import('./features/peoples/reviews/add-review/add-review.component').then(m => m.AddReviewComponent) },
              { path: 'edit-review', loadComponent: () => import('./features/peoples/reviews/edit-review/edit-review.component').then(m => m.EditReviewComponent) },
              { path: 'review-types', loadComponent: () => import('./features/peoples/reviews/review-types/review-types.component').then(m => m.ReviewTypesComponent) },
              { path: 'add-review-type', loadComponent: () => import('./features/peoples/reviews/add-review-type/add-review-type.component').then(m => m.AddReviewTypeComponent) },
              { path: 'edit-review-type', loadComponent: () => import('./features/peoples/reviews/edit-review-type/edit-review-type.component').then(m => m.EditReviewTypeComponent) },
            ]
          },
          {path: 'leaves', loadComponent: () => import('./features/peoples/leaves/leaves.component').then((m) => m.LeavesComponent),
            children: [
              { path: 'leaves-list', loadComponent: () => import('./features/peoples/leaves/leaves-list/leaves-list.component').then(m => m.LeavesListComponent) },
              { path: 'leave-types', loadComponent: () => import('./features/peoples/leaves/leave-types/leave-types.component').then(m => m.LeaveTypesComponent) },
            ]
          },
          {path: 'notifications', loadComponent: () => import('./features/notifications/notifications.component').then((m) => m.NotificationsComponent),},

          //UI Routes//
          { path: 'application', loadComponent: () => import('./features/application/application.component').then((m) => m.ApplicationComponent),
            children: [
              { path: 'chat', loadComponent: () => import('./features/application/chat/chat.component').then(m => m.ChatComponent) },
              { path: 'email', loadComponent: () => import('./features/application/email/email.component').then(m => m.EmailComponent) },
              { path: 'email-reply', loadComponent: () => import('./features/application/email-reply/email-reply.component').then(m => m.EmailReplyComponent) },
              { path: 'todo', loadComponent: () => import('./features/application/todo/todo.component').then(m => m.TodoComponent) },
              { path: 'notes', loadComponent: () => import('./features/application/notes/notes.component').then(m => m.NotesComponent) },
              { path: 'social-feed', loadComponent: () => import('./features/application/social-feed/social-feed.component').then(m => m.SocialFeedComponent) },
              { path: 'file-manager', loadComponent: () => import('./features/application/file-manager/file-manager.component').then(m => m.FileManagerComponent) },
              { path: 'kanban-view', loadComponent: () => import('./features/application/kanban-view/kanban-view.component').then(m => m.KanbanViewComponent) },
              { path: 'contacts', loadComponent: () => import('./features/application/contacts/contacts.component').then(m => m.ContactsComponent) },
              { path: 'invoice', loadComponent: () => import('./features/application/invoice/invoice.component').then(m => m.InvoiceComponent) },
              { path: 'search-list', loadComponent: () => import('./features/application/search-list/search-list.component').then(m => m.SearchListComponent) },
              { path: 'todo-list', loadComponent: () => import('./features/application/todo-list/todo-list.component').then(m => m.TodoListComponent) },
              { path: 'calls', loadComponent: () => import('./features/application/calls/calls.component').then(m => m.CallsComponent),
                children:[
                  { path: 'voice-call', loadComponent: () => import('./features/application/calls/voice-call/voice-call.component').then(m => m.VoiceCallComponent) },
                  { path: 'video-call', loadComponent: () => import('./features/application/calls/video-call/video-call.component').then(m => m.VideoCallComponent) },
                  { path: 'outgoing-call', loadComponent: () => import('./features/application/calls/outgoing-call/outgoing-call.component').then(m => m.OutgoingCallComponent) },
                  { path: 'incoming-call', loadComponent: () => import('./features/application/calls/incoming-call/incoming-call.component').then(m => m.IncomingCallComponent) },
                  { path: 'call-history', loadComponent: () => import('./features/application/calls/call-history/call-history.component').then(m => m.CallHistoryComponent) },
                ]
               },
              { path: 'invoice-details', loadComponent: () => import('./features/application/invoice-details/invoice-details.component').then(m => m.InvoiceDetailsComponent) },
              { path: 'calendar', loadComponent: () => import('./features/application/calendar/calendar.component').then(m => m.CalendarComponent) },
              { path: 'add-invoices', loadComponent: () => import('./features/application/add-invoices/add-invoices.component').then(m => m.AddInvoicesComponent) },
              { path: 'edit-invoices', loadComponent: () => import('./features/application/edit-invoices/edit-invoices.component').then(m => m.EditInvoicesComponent) },
            ]
          },
          { path: 'settings', loadComponent: () => import('./features/settings/settings.component').then((m) => m.SettingsComponent),},
          { path: 'report-calendar', loadComponent: () => import('./features/utilities-reports/calendar/calendar.component').then((m) => m.CalendarComponent),},
          { path: 'manage', loadComponent: () => import('./features/utilities-reports/manage/manage.component').then((m) => m.ManageComponent),
            children:[
              { path: 'manage-list', loadComponent: () => import('./features/utilities-reports/manage/manage-list/manage-list.component').then(m => m.ManageListComponent) },
              { path: 'manage-super-admin', loadComponent: () => import('./features/utilities-reports/manage/manage-super-admin/manage-super-admin.component').then(m => m.ManageSuperAdminComponent) }, 
              { path: 'manage-admin', loadComponent: () => import('./features/utilities-reports/manage/manage-admin/manage-admin.component').then(m => m.ManageAdminComponent) },
              { path: 'manage-line-manager', loadComponent: () => import('./features/utilities-reports/manage/manage-line-manager/manage-line-manager.component').then(m => m.ManageLineManagerComponent) },
              { path: 'manage-payroll', loadComponent: () => import('./features/utilities-reports/manage/manage-payroll/manage-payroll.component').then(m => m.ManagePayrollComponent) },
              { path: 'manage-team-lead', loadComponent: () => import('./features/utilities-reports/manage/manage-team-lead/manage-team-lead.component').then(m => m.ManageTeamLeadComponent) },
              { path: 'manage-team-member', loadComponent: () => import('./features/utilities-reports/manage/manage-team-member/manage-team-member.component').then(m => m.ManageTeamMemberComponent) },
              { path: 'manage-time-off-approver', loadComponent: () => import('./features/utilities-reports/manage/manage-time-off-approver/manage-time-off-approver.component').then(m => m.ManageTimeOffApproverComponent) },
          ]
          },
          { path: 'reports', loadComponent: () => import('./features/utilities-reports/reports/reports.component').then((m) => m.ReportsComponent),
            children:[
              { path: 'team-report', loadComponent: () => import('./features/utilities-reports/reports/team-report/team-report.component').then(m => m.TeamReportComponent) },
              { path: 'team-personal-report', loadComponent: () => import('./features/utilities-reports/reports/team-personal-report/team-personal-report.component').then(m => m.TeamPersonalReportComponent) },
              { path: 'leave-report', loadComponent: () => import('./features/utilities-reports/reports/leave-report/leave-report.component').then(m => m.LeaveReportComponent) },
              { path: 'payroll-report', loadComponent: () => import('./features/utilities-reports/reports/payroll-report/payroll-report.component').then(m => m.PayrollReportComponent) },
              { path: 'contact-report', loadComponent: () => import('./features/utilities-reports/reports/contact-report/contact-report.component').then(m => m.ContactReportComponent) },
              { path: 'email-report', loadComponent: () => import('./features/utilities-reports/reports/email-report/email-report.component').then(m => m.EmailReportComponent) },
              { path: 'security-report', loadComponent: () => import('./features/utilities-reports/reports/security-report/security-report.component').then(m => m.SecurityReportComponent) },
              { path: 'work-from-home-report', loadComponent: () => import('./features/utilities-reports/reports/work-from-home-report/work-from-home-report.component').then(m => m.WorkFromHomeReportComponent) }, 
            ]
          },
          { path: 'base-ui', loadComponent:() => import('./features/ui-interface/base-ui/base-ui.component').then((m) => m.BaseUIComponent),
            children: [
              { path: 'alert', loadComponent: () => import('./features/ui-interface/base-ui/alerts/alerts.component').then(m => m.AlertsComponent) },
              { path: 'accordions', loadComponent: () => import('./features/ui-interface/base-ui/accordions/accordions.component').then(m => m.AccordionsComponent) },
              { path: 'avatar', loadComponent: () => import('./features/ui-interface/base-ui/avatar/avatar.component').then(m => m.AvatarComponent) },
              { path: 'badges', loadComponent: () => import('./features/ui-interface/base-ui/badges/badges.component').then(m => m.BadgesComponent) },
              { path: 'buttons', loadComponent: () => import('./features/ui-interface/base-ui/buttons/buttons.component').then(m => m.ButtonsComponent) },
              { path: 'button-group', loadComponent: () => import('./features/ui-interface/base-ui/button-group/button-group.component').then(m => m.ButtonGroupComponent) },
              { path: 'breadcrumb', loadComponent: () => import('./features/ui-interface/base-ui/breadcrumb/breadcrumb.component').then(m => m.BreadcrumbComponent) },
              { path: 'cards', loadComponent: () => import('./features/ui-interface/base-ui/cards/cards.component').then(m => m.CardsComponent) },
              { path: 'carousel', loadComponent: () => import('./features/ui-interface/base-ui/carousel/carousel.component').then(m => m.CarouselComponent) },
              { path: 'drop-down', loadComponent: () => import('./features/ui-interface/base-ui/dropdowns/dropdowns.component').then(m => m.DropdownsComponent) },
              { path: 'grid', loadComponent: () => import('./features/ui-interface/base-ui/grid/grid.component').then(m => m.GridComponent) },
              { path: 'images', loadComponent: () => import('./features/ui-interface/base-ui/images/images.component').then(m => m.ImagesComponent) },
              { path: 'modal', loadComponent: () => import('./features/ui-interface/base-ui/modals/modals.component').then(m => m.ModalsComponent) },
              { path: 'offcanvas', loadComponent: () => import('./features/ui-interface/base-ui/offcanvas/offcanvas.component').then(m => m.OffcanvasComponent) },
              { path: 'pagination', loadComponent: () => import('./features/ui-interface/base-ui/pagination/pagination.component').then(m => m.PaginationComponent) },
              { path: 'placeholder', loadComponent: () => import('./features/ui-interface/base-ui/placeholders/placeholders.component').then(m => m.PlaceholdersComponent) },
              { path: 'popover', loadComponent: () => import('./features/ui-interface/base-ui/popover/popover.component').then(m => m.PopoverComponent) },
              { path: 'progress-bars', loadComponent: () => import('./features/ui-interface/base-ui/progress-bars/progress-bars.component').then(m => m.ProgressBarsComponent) },
              { path: 'spinner', loadComponent: () => import('./features/ui-interface/base-ui/spinner/spinner.component').then(m => m.SpinnerComponent) },
              { path: 'tabs', loadComponent: () => import('./features/ui-interface/base-ui/tabs/tabs.component').then(m => m.TabsComponent) },
              { path: 'toasts', loadComponent: () => import('./features/ui-interface/base-ui/toasts/toasts.component').then(m => m.ToastsComponent) },
              { path: 'tooltip', loadComponent: () => import('./features/ui-interface/base-ui/tooltip/tooltip.component').then(m => m.TooltipComponent) },
              { path: 'typography', loadComponent: () => import('./features/ui-interface/base-ui/typography/typography.component').then(m => m.TypographyComponent) },
              { path: 'collapse', loadComponent: () => import('./features/ui-interface/base-ui/collapse/collapse.component').then(m => m.CollapseComponent) },
              { path: 'ratio', loadComponent: () => import('./features/ui-interface/base-ui/ratio/ratio.component').then(m => m.RatioComponent) },
              { path: 'links', loadComponent: () => import('./features/ui-interface/base-ui/links/links.component').then(m => m.LinksComponent) },
              { path: 'list-group', loadComponent: () => import('./features/ui-interface/base-ui/list-group/list-group.component').then(m => m.ListGroupComponent) },
              { path: 'utilities', loadComponent: () => import('./features/ui-interface/base-ui/utlities/utlities.component').then(m => m.UtlitiesComponent) },
            ],
          },
          { path: 'advanced-ui', loadComponent: () => import('./features/ui-interface/advanced-ui/advanced-ui.component').then(m => m.AdvancedUiComponent),
            children: [
              { path: 'clipboards', loadComponent: () => import('./features/ui-interface/advanced-ui/clipboards/clipboards.component').then(m => m.ClipboardsComponent) },
              { path: 'drag-drop', loadComponent: () => import('./features/ui-interface/advanced-ui/drap-drop/drap-drop.component').then(m => m.DrapDropComponent) },
              { path: 'rating', loadComponent: () => import('./features/ui-interface/advanced-ui/rating/rating.component').then(m => m.RatingComponent) },
              { path: 'text-editor', loadComponent: () => import('./features/ui-interface/advanced-ui/text-editor/text-editor.component').then(m => m.TextEditorComponent) },
              { path: 'counter', loadComponent: () => import('./features/ui-interface/advanced-ui/counter/counter.component').then(m => m.CounterComponent) },
              { path: 'scrollbar', loadComponent: () => import('./features/ui-interface/advanced-ui/scrollbar/scrollbar.component').then(m => m.ScrollbarComponent) },
              { path: 'light-box', loadComponent: () => import('./features/ui-interface/advanced-ui/lightbox/lightbox.component').then(m => m.LightboxComponent) },
              { path: 'range-slider', loadComponent: () => import('./features/ui-interface/advanced-ui/rangeslider/rangeslider.component').then(m => m.RangesliderComponent) },
            ]
          },
          { path: 'forms', loadComponent: () => import('./features/ui-interface/forms/forms.component').then(m => m.FormsComponent),
            children: [
              { path: 'basic-inputs', loadComponent: () => import('./features/ui-interface/forms/basic-inputs/basic-inputs.component').then(m => m.BasicInputsComponent) },
              { path: 'horizontal-form', loadComponent: () => import('./features/ui-interface/forms/horizontal-form/horizontal-form.component').then(m => m.HorizontalFormComponent) },
              { path: 'vertical-form', loadComponent: () => import('./features/ui-interface/forms/vertical-form/vertical-form.component').then(m => m.VerticalFormComponent) },
              { path: 'form-mask', loadComponent: () => import('./features/ui-interface/forms/form-mask/form-mask.component').then(m => m.FormMaskComponent) },
              { path: 'form-validation', loadComponent: () => import('./features/ui-interface/forms/form-validation/form-validation.component').then(m => m.FormValidationComponent) },
              { path: 'input-groups', loadComponent: () => import('./features/ui-interface/forms/input-groups/input-groups.component').then(m => m.InputGroupsComponent) },
              { path: 'file-upload', loadComponent: () => import('./features/ui-interface/forms/form-fileupload/form-fileupload.component').then(m => m.FormFileuploadComponent) },
              { path: 'form-checkbox-radios', loadComponent: () => import('./features/ui-interface/forms/form-checkbox-radios/form-checkbox-radios.component').then(m => m.FormCheckboxRadiosComponent) },
              { path: 'form-grid-gutters', loadComponent: () => import('./features/ui-interface/forms/form-grid-gutters/form-grid-gutters.component').then(m => m.FormGridGuttersComponent) },
              { path: 'form-pickers', loadComponent: () => import('./features/ui-interface/forms/form-pickers/form-pickers.component').then(m => m.FormPickersComponent) },
            ]
          },
          { path: 'tables', loadComponent: () => import('./features/ui-interface/tables/tables.component').then(m => m.TablesComponent),
            children: [
              { path: 'data-table', loadComponent: () => import('./features/ui-interface/tables/data-tables/data-tables.component').then(m => m.DataTablesComponent) },
              { path: 'basic', loadComponent: () => import('./features/ui-interface/tables/basic-tables/basic-tables.component').then(m => m.BasicTablesComponent) },
            ]
          },
          { path: 'chart', loadComponent: () => import('./features/ui-interface/charts/charts.component').then(m => m.ChartsComponent),
            children: [
              { path: 'apex-charts', loadComponent: () => import('./features/ui-interface/charts/apexcharts/apexcharts.component').then(m => m.ApexchartsComponent) },
              { path: 'prime-ng', loadComponent: () => import('./features/ui-interface/charts/prime-ng/prime-ng.component').then(m => m.PrimeNgComponent) },
            ]
          },
          { path: 'icon', loadComponent: () => import('./features/ui-interface/icon/icon.component').then(m => m.IconComponent),
            children: [
              { path: 'fontawesome', loadComponent: () => import('./features/ui-interface/icon/fontawesome/fontawesome.component').then(m => m.FontawesomeComponent) },
              { path: 'feather', loadComponent: () => import('./features/ui-interface/icon/feathers/feathers.component').then(m => m.FeathersComponent) },
              { path: 'ionic', loadComponent: () => import('./features/ui-interface/icon/ionic/ionic.component').then(m => m.IonicComponent) },
              { path: 'material', loadComponent: () => import('./features/ui-interface/icon/material/material.component').then(m => m.MaterialComponent) },
              { path: 'pe7', loadComponent: () => import('./features/ui-interface/icon/pe7/pe7.component').then(m => m.Pe7Component) },
              { path: 'simple-line', loadComponent: () => import('./features/ui-interface/icon/simpline/simpline.component').then(m => m.SimplineComponent) },
              { path: 'themify', loadComponent: () => import('./features/ui-interface/icon/themify/themify.component').then(m => m.ThemifyComponent) },
              { path: 'typicon', loadComponent: () => import('./features/ui-interface/icon/typicon/typicon.component').then(m => m.TypiconComponent) },
              { path: 'weather', loadComponent: () => import('./features/ui-interface/icon/weather/weather.component').then(m => m.WeatherComponent) },
              { path: 'flag', loadComponent: () => import('./features/ui-interface/icon/flag/flag.component').then(m => m.FlagComponent) },
            ]
          },
          
          
          
          
          
        ]
      },
      {
        path:'**',
        redirectTo:'error/error404',
        pathMatch:'full'
      }
      
]as const;
