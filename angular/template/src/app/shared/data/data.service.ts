import { Injectable } from '@angular/core';
import { routes } from '../routes/routes';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { apiResultFormat, MenuItem, SideBarData } from '../models/models';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private http: HttpClient) {}


  //New
  public getDataTables() {
    return this.http.get<apiResultFormat>('assets/json/data-tables.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getDoctorAppointmentList(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/doctor-appointment-list.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getDoctorPrescription(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/doctor-prescription.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getDoctorLeave(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/doctor-leave.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getDoctorReview(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/doctor-review.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getPatientAppointment(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/patient-appointment.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getPatientDoctor(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/patient-doctor.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getPatientInvoices(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/patient-invoices.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getPatientPrescription(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/patient-prescription.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getDoctorList(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/doctor-list.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getDoctorSchedule(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/doctor-schedule.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getPatientList(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/patient-list.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getAppointmentList(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/appointment-list.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getAsset(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/assets-list.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getSpecialization(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/specializations.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getServices(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/services.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getIncomeReport(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/income-report.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getExpenseReport(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/expense-report.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getAppointmentReport(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/appointment-report.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getPatientReport(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/patient-report.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getIncome(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/income.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getPayments(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/payments.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getTransactions(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/transactions.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getExpenses(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/expenses.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getExpensescategory(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/expense-category.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getInvoices(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/invoices.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getPages(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/pages.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getContactmessages(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/contact-messages.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getTickets(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/tickets.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getAnnouncements(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/announcements.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getNewsletters(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/newsletters.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getDeleteAccount(): Observable<apiResultFormat> {
    return this.http
      .get<apiResultFormat>('assets/json/delete-account.json')
      .pipe(
        map((res: apiResultFormat) => {
          return res;
        })
      );
  }
  public getContacts(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/contacts.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getInvoice(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/invoice.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getDepartments(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/departments.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getDesignations(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/designations.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getHolidays(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/holidays.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getPayroll(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/payroll.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getStaffs(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/staffs.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getLeavList(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/leave-list.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  //Reports
  public getCompanies(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/companies.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getTeamReport(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/team-report.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getLeaveReport(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/leave-report.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getPayrollReport(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/payroll-report.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getContactReport(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/contact-report.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getEmailReport(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/email-report.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getSecurityReport(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/security-report.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getWorkFromHomeReport(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/work-from-home-report.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getTeamPersonalReport(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/team-personal-report.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getEmployeeList(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/employee-list.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getEmployeeTeam(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/employee-team.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getEmployeeOffice(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/employee-office.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }
  public getLeavesList(): Observable<apiResultFormat> {
    return this.http.get<apiResultFormat>('assets/json/leaves-list.json').pipe(
      map((res: apiResultFormat) => {
        return res;
      })
    );
  }

  public sideBar: any[] = [
    {
      tittle: 'Main Menu',
      showAsTab: false,
      separateRoute: false,
      menu: [
        {
          menuValue: 'Dashboard',
          hasSubRoute: true,
          showSubRoute: false,
          base: 'index',
          route: 'dashboard',
          icon: 'layout-dashboard',
          subMenus: [
            {
              menuValue: 'Dashboard 1',
              route: routes.index,
              base: 'index',
              separateRoute: true,
            },
            {
              menuValue: 'Dashboard 2',
              route: routes.index2,
              base: 'index-2',
              separateRoute: true,
            },
            {
              menuValue: 'Dashboard 3',
              route: routes.index3,
              base: 'index-3',
              separateRoute: true,
            },
            {
              menuValue: 'Dashboard 4',
              route: routes.index4,
              base: 'index-4',
              separateRoute: true,
            },
          ],
        },
        {
          menuValue: 'Applications',
          hasSubRoute: true,
          showSubRoute: false,
          base: 'application',
          icon: 'apps',
          subMenus: [
            {
              separateRoute: true,
              menuValue: 'Chat',
              tittle: 'Chat',
              route: routes.chat,
              base: 'chat',
              showAsTab: false,
            },
            {
              menuValue: 'Calls',
              hasSubRouteTwo2: true,
              showSubRoute: false,
              base: 'calls',
              icon: 'document',
              subMenus: [
                {
                  menuValue: 'Voice Call',
                  route: routes.voiceCall,
                  base: 'voice-call',
                },
                {
                  menuValue: 'video Call',
                  route: routes.videoCall,
                  base: 'video-call',
                },
                {
                  menuValue: 'Outgoing Call',
                  route: routes.outgoingCall,
                  base: 'outgoing-call',
                },
                {
                  menuValue: 'Incoming Call',
                  route: routes.incomingCall,
                  base: 'incoming-call',
                },
                {
                  menuValue: 'Call History',
                  route: routes.callHistory,
                  base: 'call-history',
                },
              ],
            },
            {
              separateRoute: true,
              menuValue: 'Calendar',
              tittle: 'Calendar',
              route: routes.calendar,
              base: 'calendar',
              icon: 'calendar',
              showAsTab: false,
            },
            {
              separateRoute: true,
              menuValue: 'Contacts',
              route: routes.contacts,
              base: 'contacts',
              showAsTab: false,
            },
            {
              separateRoute: true,
              menuValue: 'Email',
              route: routes.email,
              base: 'email',
              showAsTab: false,
            },
            {
              hasSubRouteTwo2: true,
              showSubRoute: false,
              menuValue: 'Invoices',
              base: 'invoice',
              showAsTab: false,
              subMenus: [
                {
                  menuValue: 'Invoices',
                  route: routes.invoice,
                  base: 'invoice',
                },
                {
                  menuValue: 'Invoice Details',
                  route: routes.invoiceDetails,
                  base: 'invoice-details',
                },
              ],
            },
            {
              separateRoute: true,
              menuValue: 'To Do',
              route: routes.todo,
              base: 'todo',
              showAsTab: false,
            },

            {
              separateRoute: true,
              menuValue: 'Notes',
              route: routes.notes,
              base: 'notes',
              showAsTab: false,
            },
            {
              separateRoute: true,
              menuValue: 'Kanban Board',
              route: routes.kanbanView,
              base: 'kanban-view',
              showAsTab: false,
            },
            {
              separateRoute: true,
              menuValue: 'File Manager',
              route: routes.fileManager,
              base: 'file-manager',
              showAsTab: false,
            },
            {
              separateRoute: true,
              menuValue: 'Social Feed',
              route: routes.socialFeed,
              base: 'social-feed',
              showAsTab: false,
            },

            {
              separateRoute: true,
              menuValue: 'Search List',
              route: routes.searchList,
              base: 'search-list',
              showAsTab: false,
            },
          ],
        },
      ],
    },
    {
      tittle: 'Peoples & Teams',
      showAsTab: false,
      separateRoute: false,
      menu: [
        {
          menuValue: 'Companies',
          hasSubRoute: false,
          showSubRoute: false,
          route: routes.companiesList,
          base: 'companies',
          icon: 'building-community',
          subMenus: [],
        },
        {
          menuValue: 'Employee',
          hasSubRoute: false,
          showSubRoute: false,
          route: routes.employeeList,
          base: 'employees',
          icon: 'users-group',
          subMenus: [],
        },
        {
          menuValue: 'Leaves',
          hasSubRoute: false,
          showSubRoute: false,
          route: routes.leavesList,
          base: 'leaves',
          icon: 'calendar-star',
          subMenus: [],
        },
        {
          menuValue: 'Reviews',
          hasSubRoute: false,
          showSubRoute: false,
          route: routes.reviewsList,
          base: 'reviews',
          icon: 'user-bolt',
          subMenus: [],
        },
      ],
    },
    {
      tittle: 'Utilities & Reports',
      showAsTab: false,
      separateRoute: false,
      menu: [
        {
          menuValue: 'Calendar',
          hasSubRoute: false,
          showSubRoute: false,
          route: routes.reportCalendar,
          base: 'report-calendar',
          icon: 'calendar-event',
          subMenus: [],
        },
        {
          menuValue: 'Reports',
          hasSubRoute: false,
          showSubRoute: false,
          route: routes.teamReport,
          base: 'reports',
          icon: 'report',
          subMenus: [],
        },
        {
          menuValue: 'Manage',
          hasSubRoute: false,
          showSubRoute: false,
          route: routes.manageList,
          base: 'manage',
          icon: 'settings-2',
          subMenus: [],
        },
        
      ],
    },
    {
      tittle: 'Settings',
      showAsTab: false,
      separateRoute: false,
      menu: [
        {
          menuValue: 'Settings',
          hasSubRoute: false,
          showSubRoute: false,
          route:routes.settings,
          base: 'settings',
          icon: 'settings',
          subMenus: [],
        },
      ]
    },
    {
      tittle: 'Authentication',
      showAsTab: false,
      separateRoute: false,
      menu: [
        {
          menuValue: 'Login',
          hasSubRoute: false,
          showSubRoute: false,
          route:routes.login,
          base: 'login',
          icon: 'login',
          subMenus: [],
        },
        {
          menuValue: 'Register',
          hasSubRoute: false,
          showSubRoute: false,
          route:routes.register,
          base: 'components',
          icon: 'report',
          subMenus: [],
        },
        {
          menuValue: 'Forgot Password',
          hasSubRoute: false,
          showSubRoute: false,
          route:routes.forgotPassword,
          base: 'components',
          icon: 'lock-exclamation',
          subMenus: [],
        },
        {
          menuValue: 'Reset Password',
          hasSubRoute: false,
          showSubRoute: false,
          route:routes.resetPassword,
          base: 'components',
          icon: 'restore',
          subMenus: [],
        },
        {
          menuValue: 'Email Verification',
          hasSubRoute: false,
          showSubRoute: false,
          route:routes.emailVerification,
          base: 'components',
          icon: 'mail-check',
          subMenus: [],
        },
        {
          menuValue: '2 Step Verification',
          hasSubRoute: false,
          showSubRoute: false,
          route:routes.twoStepVerification,
          base: 'components',
          icon: 'discount-check',
          subMenus: [],
        },
        {
          menuValue: 'Lock Screen',
          hasSubRoute: false,
          showSubRoute: false,
          route: routes.lockScreen,
          base: 'lock-screen',
          icon: 'lock-square-rounded',
          subMenus: [],
        },
        {
          menuValue: 'Error Pages',
          hasSubRoute: true,
          showSubRoute: false,
          base: 'components',
          icon: 'exclamation-mark-off',
          subMenus: [
            {
              menuValue: '404 Error',
              route: routes.error404,
              base: 'error-404',
            },
            {
              menuValue: '500 Error',
              route: routes.error500,
              base: 'error-500',
            },
          ],
        },
      ],
    },
    {
      tittle: 'UI Interface',
      icon: 'layers',
      showAsTab: false,
      separateRoute: false,
      menu: [
        {
          menuValue: 'Base UI',
          hasSubRoute: true,
          showSubRoute: false,
          icon: 'chart-pie',
          base: 'base-ui',
          subMenus: [
            {
              menuValue: 'Accordions',
              route: routes.accordions,
              base: 'accordions',
            },
            {
              menuValue: 'Alerts',
              route: routes.alert,
              base: 'alert',
            },

            { 
              menuValue: 'Avatar', 
              route: routes.avatar, 
              base: 'avatar' 
            },
            { 
              menuValue: 'Badges', 
              route: routes.badges, 
              base: 'badges' 
            },
            {
              menuValue: 'Breadcrumb',
              route: routes.breadcrumb,
              base: 'breadcrumb',
            },
            {
              menuValue: 'Buttons',
              route: routes.buttons,
              base: 'buttons'
            },
            {
              menuValue: 'Button Group',
              route: routes.buttonGroup,
              base: 'button-group'
            },

            { 
              menuValue: 'Cards', 
              route: routes.cards, 
              base: 'cards'
            },
            {
              menuValue: 'Carousel',
              route: routes.carousel,
              base: 'carousel'
            },
            {
              menuValue: 'Collapse',
              route: routes.collapse,
              base: 'collapse'
            },
            {
              menuValue: 'Dropdowns',
              route: routes.dropDown,
              base: 'drop-down'
            },
            {
              menuValue: 'Ratio',
              route: routes.ratio,
              base: 'ratio'
            },
            { 
              menuValue: 'Grid', 
              route: routes.grid, 
              base: 'grid'
            },
            { 
              menuValue: 'Images', 
              route: routes.images, 
              base: 'images'
            },
            {
              menuValue: 'Links',
              route: routes.links,
              base: 'links'
            },
            {
              menuValue: 'List Group',
              route: routes.listGroup,
              base: 'list-group'
            },
            { 
              menuValue: 'Modals', 
              route: routes.modal, 
              base: 'modal'
            },
            {
              menuValue: 'Offcanvas',
              route: routes.offcanvas,
              base: 'offcanvas'
            },
            {
              menuValue: 'Pagination',
              route: routes.pagination,
              base: 'pagination'
            },

            {
              menuValue: 'Placeholders',
              route: routes.placeholder,
              base: 'placeholders'
            },
            {
              menuValue: 'Progress',
              route: routes.progressBars,
              base: 'progress-bars'
            },
            {
              menuValue: 'Spinner',
              route: routes.spinner,
              base: 'spinner'
            },
            { 
              menuValue: 'Tabs', 
              route: routes.tabs,
              base: 'tabs'
            },
            { 
              menuValue: 'Toasts',
              route: routes.toasts, 
              base: 'toasts'
            },
            {
              menuValue: 'Tooltip',
              route: routes.tooltip,
              base: 'tooltip'
            },
            {
              menuValue: 'Typography',
              route: routes.typography,
              base: 'typography'
            },
            {
              menuValue: 'Utilities',
              route: routes.utilities,
              base: 'utilities'
            },
          ],
        },
        {
          menuValue: 'Advanced UI',
          hasSubRoute: true,
          showSubRoute: false,
          icon: 'radar',
          base: 'advanced-ui',
          subMenus: [
            {
              menuValue: 'Drag & Drop',
              route: routes.dragDrop,
              base: 'drag-drop'
            },
            {
              menuValue: 'Clipboard',
              route: routes.clipboards,
              base: 'clipboard'
            },
            {
              menuValue: 'Range Slider',
              route: routes.rangeSlider,
              base: 'badges'
            },
            {
              menuValue: 'Light Box',
              route: routes.lightBox,
              base: 'lightbox'
            },

            {
              menuValue: 'Rating',
              route: routes.rating,
              base: 'rating'
            },
            {
              menuValue: 'Text Editor',
              route: routes.textEditor,
              base: 'text-editor'
            },
            {
              menuValue: 'Counter',
              route: routes.counter,
              base: 'counter'
            },
            {
              menuValue: 'Scrollbar',
              route: routes.scrollbar,
              base: 'scrollbar'
            },
          ],
        },
        {
          menuValue: 'Forms',
          hasSubRoute: true,
          showSubRoute: false,
          icon: 'forms',
          base: 'forms',
          subMenus: [
            {
              menuValue: 'Form Elements',
              hasSubRouteTwo2: true,
              showSubRoute: false,
              icon: 'password-check5',
              base: 'forms',
              subMenus: [
                {
                  menuValue: 'Basic Inputs',
                  route: routes.basicForm,
                  base: 'basic-inputs',
                },
                {
                  menuValue: 'Checkbox & Radios',
                  route: routes.checkboxRadios,
                  base: 'form-checkbox-radios',
                },
                {
                  menuValue: 'Input Groups',
                  route: routes.inputGroups,
                  base: 'input-groups',
                },
                {
                  menuValue: 'Grid & Gutters',
                  route: routes.gridGutters,
                  base: 'form-grid-gutters',
                },
                {
                  menuValue: 'Input Masks',
                  route: routes.formMask,
                  base: 'form-mask',
                },
                {
                  menuValue: 'File Uploads',
                  route: routes.fileUpload,
                  base: 'file-upload',
                },
              ],
            },
            {
              menuValue: 'Layouts',
              hasSubRouteTwo2: true,
              showSubRoute: false,
              base: 'forms',
              subMenus: [
                {
                  menuValue: 'Horizontal Form',
                  route: routes.horizontalForm,
                  base: 'horizontal-form'
                },
                {
                  menuValue: 'Vertical Form',
                  route: routes.verticalForm,
                  base: 'vertical-form'
                },
              ],
            },
            {
              menuValue: 'Form Validation',
              route: routes.formValidation,
              base: 'form-validation'
            },
            {
              menuValue: 'Form Picker',
              route: routes.formpickers,
              base: 'form-pickers'
            },
          ],
        },

        {
          menuValue: 'Tables',
          hasSubRoute: true,
          showSubRoute: false,
          icon: 'table-row',
          base: 'tables',
          subMenus: [
            {
              menuValue: 'Basic Tables',
              route: routes.basicTable,
              base: 'basic',
            },
            {
              menuValue: 'Data Tables',
              route: routes.dataTable,
              base: 'data-table'
            },
          ],
        },
        {
          menuValue: 'Charts',
          hasSubRoute: true,
          showSubRoute: false,
          icon: 'chart-donut',
          base: 'chart',
          subMenus: [
            {
              menuValue: 'Apex Charts',
              route: routes.apexChart,
              base: 'apex-charts',
            },
            {
              menuValue: 'Prime Ng Charts',
              route: routes.primeng,
              base: 'prime-ng'
            },
          ],
        },
        {
          menuValue: 'Icons',
          hasSubRoute: true,
          showSubRoute: false,
          icon: 'icons',
          base: 'icon',
          subMenus: [
            {
              menuValue: 'Fontawesome Icons',
              route: routes.fontawesome,
              base: 'fontawesome'
            },
            {
              menuValue: 'Feather Icons',
              route: routes.feather,
              base: 'feather'
            },
            {
              menuValue: 'Ionic Icons',
              route: routes.ionic,
              base: 'ionic'
            },
            {
              menuValue: 'Material Icons',
              route: routes.material,
              base: 'material'
            },
            { menuValue: 'pe7 Icons', 
              route: routes.pe7, 
              base: 'pe7'
            },
            {
              menuValue: 'Simpleline Icons',
              route: routes.simpleLine,
              base: 'simpleline'
            },
            {
              menuValue: 'Themify Icons',
              route: routes.themify,
              base: 'themify'
            },
            {
              menuValue: 'Weather Icons',
              route: routes.weather,
              base: 'weather'
            },
            {
              menuValue: 'Typicon Icons',
              route: routes.typicon,
              base: 'typicon'
            },
            { menuValue: 'Flag Icons', route: routes.flag, base: 'flag'}
          ],
        },
      ],
    },
  ];

  public getSideBarData: BehaviorSubject<Array<SideBarData>> =
    new BehaviorSubject<Array<SideBarData>>(this.sideBar);

  public resetData(): void {
    this.sideBar.map((res: SideBarData) => {
      res.showAsTab = false;
      res.menu.map((menus: MenuItem) => {
        menus.showSubRoute = false;
      });
    });
  }

}
