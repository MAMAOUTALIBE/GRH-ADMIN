<!-- Sidenav Menu Start -->
<div class="sidebar" id="sidebar">
    
    <!-- Start Logo -->
    <div class="sidebar-logo">
        <div>
            <!-- Logo Normal -->
            <a href="{{url('index')}}" class="logo logo-normal">
                <img src="{{URL::asset('build/img/logo.svg')}}" alt="Logo">
            </a>

            <!-- Logo Small -->
            <a href="{{url('index')}}" class="logo-small">
                <img src="{{URL::asset('build/img/logo-small.svg')}}" alt="Logo">
            </a>

            <!-- Logo Dark -->
            <a href="{{url('index')}}" class="dark-logo">
                <img src="{{URL::asset('build/img/logo-white.svg')}}" alt="Logo">
            </a>
        </div>
        <button class="sidenav-toggle-btn btn p-0" id="toggle_btn"> 
            <i class="ti ti-chevron-left-pipe"></i>
        </button>

        <!-- Sidebar Menu Close -->
        <button class="sidebar-close">
            <i class="ti ti-x align-middle"></i>
        </button>                
    </div>
    <!-- End Logo -->

    <!-- Sidenav Menu -->
    <div class="sidebar-inner" data-simplebar>                
        <div id="sidebar-menu" class="sidebar-menu">
            <ul>
                <li class="menu-title"><span>Main Menu</span></li>
                <li>
                    <ul>
                        <li class="submenu">
                            <a href="javascript:void(0);" class="{{ Request::is('index', 'index-2', 'index-3', 'index-4', 'employee-dashboard', 'employee-dashboard-2' ) ? 'active subdrop' : '' }}">
                                <i class="ti ti-layout-dashboard"></i><span>Dashboard</span>
                                <span class="menu-arrow"></span>
                            </a>
                            <ul>
                                <li><a href="{{url('index')}}" class="{{ Request::is('index', 'employee-dashboard' ) ? 'active' : '' }}">Dashboard 1</a></li>
                                <li><a href="{{url('index-2')}}" class="{{ Request::is('index-2', 'employee-dashboard-2' ) ? 'active' : '' }}">Dashboard 2</a></li>
                                <li><a href="{{url('index-3')}}" class="{{ Request::is('index-3' ) ? 'active' : '' }}">Dashboard 3</a></li>
                                <li><a href="{{url('index-4')}}" class="{{ Request::is('index-4' ) ? 'active' : '' }}">Dashboard 4</a></li>
                            </ul>
                        </li>
                        <li class="submenu">
                            <a href="javascript:void(0);"  class="{{ Request::is('chat', 'voice-call', 'video-call', 'outgoing-call', 'incoming-call', 'call-history', 'calendar', 'contacts', 'email', 'email-reply', 'invoice', 'add-invoices', 'edit-invoices', 'invoice-details', 'todo', 'todo-list', 'notes', 'kanban-view', 'file-manager', 'social-feed', 'search-list') ? 'active subdrop' : '' }}">
                                <i class="ti ti-apps"></i><span>Applications</span>
                                <span class="menu-arrow"></span>
                            </a>
                            <ul>
                                <li><a href="{{url('chat')}}" class="{{ Request::is('chat') ? 'active' : '' }}">Chat</a></li>
                                <li class="submenu submenu-two">
                                    <a href="#" class="{{ Request::is('voice-call', 'video-call', 'outgoing-call', 'incoming-call', 'call-history') ? 'active subdrop' : '' }}">Calls<span class="menu-arrow inside-submenu"></span></a>
                                    <ul>
                                        <li><a href="{{url('voice-call')}}" class="{{ Request::is('voice-call') ? 'active' : '' }}">Voice Call</a></li>
                                        <li><a href="{{url('video-call')}}" class="{{ Request::is('video-call') ? 'active' : '' }}">Video Call</a></li>
                                        <li><a href="{{url('outgoing-call')}}" class="{{ Request::is('outgoing-call') ? 'active' : '' }}">Outgoing Call</a></li>
                                        <li><a href="{{url('incoming-call')}}" class="{{ Request::is('incoming-call') ? 'active' : '' }}">Incoming Call</a></li>
                                        <li><a href="{{url('call-history')}}" class="{{ Request::is('call-history') ? 'active' : '' }}">Call History</a></li>
                                    </ul>
                                </li>
                                <li><a href="{{url('calendar')}}" class="{{ Request::is('calendar') ? 'active' : '' }}">Calendar</a></li>
                                <li><a href="{{url('contacts')}}" class="{{ Request::is('contacts') ? 'active' : '' }}">Contacts</a></li>		
                                <li><a href="{{url('email')}}" class="{{ Request::is('email', 'email-reply') ? 'active' : '' }}">Email</a></li>
                                <li class="submenu submenu-two">
                                    <a href="#" class="{{ Request::is('invoice', 'add-invoices', 'edit-invoices', 'invoice-details') ? 'active subdrop' : '' }}">Invoices<span class="menu-arrow inside-submenu"></span></a>
                                    <ul>
                                        <li><a href="{{url('invoice')}}" class="{{ Request::is('invoice', 'add-invoices', 'edit-invoices') ? 'active' : '' }}">Invoices</a></li>
                                        <li><a href="{{url('invoice-details')}}" class="{{ Request::is('invoice-details') ? 'active' : '' }}">Invoice Details</a></li>
                                    </ul>
                                </li>
                                <li><a href="{{url('todo')}}" class="{{ Request::is('todo', 'todo-list') ? 'active' : '' }}">To Do</a></li>
                                <li><a href="{{url('notes')}}" class="{{ Request::is('notes') ? 'active' : '' }}">Notes</a></li>
                                <li><a href="{{url('kanban-view')}}" class="{{ Request::is('kanban-view') ? 'active' : '' }}">Kanban Board</a></li>
                                <li><a href="{{url('file-manager')}}" class="{{ Request::is('file-manager') ? 'active' : '' }}">File Manager</a></li>
                                <li><a href="{{url('social-feed')}}" class="{{ Request::is('social-feed') ? 'active' : '' }}">Social Feed</a></li>
                                <li><a href="{{url('search-list')}}" class="{{ Request::is('search-list') ? 'active' : '' }}">Search Result</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>
                <li class="menu-title"><span>Peoples & Teams</span></li>
                <li>
                    <ul>
                        <li class="{{ Request::is('companies', 'add-company', 'edit-company', 'company-details' ) ? 'active' : '' }}">
                            <a href="{{url('companies')}}">
                                <i class="ti ti-building-community"></i><span>Companies</span>
                            </a>
                        </li>  
                        <li class="{{ Request::is('employees', 'employee-team', 'employee-office', 'add-employee', 'edit-employee', 'employee-details') ? 'active' : '' }}">
                            <a href="{{url('employees')}}">
                                <i class="ti ti-users-group"></i><span>Employee</span>
                            </a>
                        </li>  
                        <li>
                            <a href="{{url('leaves')}}" class="{{ Request::is('leaves', 'leave-types') ? 'active' : '' }}">
                                <i class="ti ti-calendar-star"></i><span>Leaves</span>
                            </a>
                        </li> 
                        <li>
                            <a href="{{url('reviews')}}" class="{{ Request::is('reviews', 'review-types', 'add-review', 'edit-review', 'add-review-type', 'edit-review-type') ? 'active' : '' }}">
                                <i class="ti ti-user-bolt"></i><span>Reviews</span>
                            </a>
                        </li>                          
                    </ul>
                </li>
                <li class="menu-title"><span>Utilities & Reports</span></li>
                <li>
                    <ul>
                        <li class="{{ Request::is('report-calendar') ? 'active' : '' }}">
                            <a href="{{url('report-calendar')}}">
                                <i class="ti ti-calendar-event"></i><span>Calendar</span>
                            </a>
                        </li>
                        <li class="{{ Request::is('team-report', 'team-personal-report', 'leave-report', 'payroll-report', 'contact-report', 'email-report', 'security-report', 'work-from-home-report') ? 'active' : '' }}">
                            <a href="{{url('team-report')}}">
                                <i class="ti ti-report"></i><span>Reports</span>
                            </a>
                        </li>
                        <li class="{{ Request::is('manage', 'manage-super-admin', 'manage-admin', 'manage-payroll', 'manage-team-member', 'manage-line-manager', 'manage-team-lead', 'manage-time-off-approver') ? 'active' : '' }}">
                            <a href="{{url('manage')}}">
                                <i class="ti ti-settings-2"></i><span>Manage</span>
                            </a>
                        </li>
                    </ul>
                </li>
                <li class="menu-title"><span>Settings</span></li>
                <li>
                    <ul>
                        <li class="{{ Request::is('settings') ? 'active' : '' }}">
                            <a href="{{url('settings')}}">
                                <i class="ti ti-settings"></i><span>Settings</span>
                            </a>
                        </li>
                    </ul>
                </li>
                <li class="menu-title"><span>Authentication</span></li>
                <li>
                    <ul>
                        <li>
                            <a href="{{url('login')}}">
                                <i class="ti ti-login"></i><span>Login</span>
                            </a>
                        </li>
                        <li>
                            <a href="{{url('register')}}">
                                <i class="ti ti-report"></i><span>Register</span>
                            </a>
                        </li>
                        <li>
                            <a href="{{url('forgot-password')}}">
                                <i class="ti ti-lock-exclamation"></i><span>Forgot Password</span>
                            </a>
                        </li>
                        <li>
                            <a href="{{url('reset-password')}}">
                                <i class="ti ti-restore"></i><span>Reset Password</span>
                            </a>
                        </li>
                        <li>
                            <a href="{{url('email-verification')}}">
                                <i class="ti ti-mail-check"></i><span>Email Verification</span>
                            </a>
                        </li>
                        <li>
                            <a href="{{url('two-step-verification')}}">
                                <i class="ti ti-discount-check"></i><span>2 Step Verification</span>
                            </a>
                        </li>
                        <li>
                            <a href="{{url('lock-screen')}}">
                                <i class="ti ti-lock-square-rounded"></i><span>Lock Screen</span>
                            </a>
                        </li>
                        <li class="submenu">
                            <a href="javascript:void(0);">
                                <i class="ti ti-exclamation-mark-off"></i><span>Error Pages</span><span class="menu-arrow"></span>
                            </a>
                            <ul>
                                <li><a href="{{url('error-404')}}">404 Error</a></li>
                                <li><a href="{{url('error-500')}}">500 Error</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>
                <li class="menu-title"><span>UI Interface</span></li>
                <li>
                    <ul>
                        <li class="submenu">
                            <a href="javascript:void(0);" class="{{ Request::is('ui-accordion', 'ui-alerts', 'ui-avatar', 'ui-badges', 'ui-breadcrumb', 'ui-buttons', 'ui-buttons-group', 'ui-cards', 'ui-carousel', 'ui-collapse', 'ui-dropdowns', 'ui-ratio', 'ui-grid', 'ui-images', 'ui-links', 'ui-list-group', 'ui-modals', 'ui-offcanvas', 'ui-pagination', 'ui-placeholders', 'ui-popovers', 'ui-progress', 'ui-scrollspy', 'ui-spinner', 'ui-nav-tabs', 'ui-toasts', 'ui-tooltips', 'ui-typography', 'ui-utilities') ? 'active subdrop' : '' }}">
                                <i class="ti ti-chart-pie"></i><span>Base UI</span><span class="menu-arrow"></span>
                            </a>
                            <ul>
                                <li><a href="{{url('ui-accordion')}}" class="{{ Request::is('ui-accordion') ? 'active' : '' }}">Accordion</a></li>
                                <li><a href="{{url('ui-alerts')}}" class="{{ Request::is('ui-alerts') ? 'active' : '' }}">Alerts</a></li>
                                <li><a href="{{url('ui-avatar')}}" class="{{ Request::is('ui-avatar') ? 'active' : '' }}">Avatar</a></li>
                                <li><a href="{{url('ui-badges')}}" class="{{ Request::is('ui-badges') ? 'active' : '' }}">Badges</a></li>
                                <li><a href="{{url('ui-breadcrumb')}}" class="{{ Request::is('ui-breadcrumb') ? 'active' : '' }}">Breadcrumb</a></li>
                                <li><a href="{{url('ui-buttons')}}" class="{{ Request::is('ui-buttons') ? 'active' : '' }}">Buttons</a></li>
                                <li><a href="{{url('ui-buttons-group')}}" class="{{ Request::is('ui-buttons-group') ? 'active' : '' }}">Button Group</a></li>
                                <li><a href="{{url('ui-cards')}}" class="{{ Request::is('ui-cards') ? 'active' : '' }}">Card</a></li>
                                <li><a href="{{url('ui-carousel')}}" class="{{ Request::is('ui-carousel') ? 'active' : '' }}">Carousel</a></li>
                                <li><a href="{{url('ui-collapse')}}" class="{{ Request::is('ui-collapse') ? 'active' : '' }}">Collapse</a></li>
                                <li><a href="{{url('ui-dropdowns')}}" class="{{ Request::is('ui-dropdowns') ? 'active' : '' }}">Dropdowns</a></li>
                                <li><a href="{{url('ui-ratio')}}" class="{{ Request::is('ui-ratio') ? 'active' : '' }}">Ratio</a></li>
                                <li><a href="{{url('ui-grid')}}" class="{{ Request::is('ui-grid') ? 'active' : '' }}">Grid</a></li>
                                <li><a href="{{url('ui-images')}}" class="{{ Request::is('ui-images') ? 'active' : '' }}">Images</a></li>
                                <li><a href="{{url('ui-links')}}" class="{{ Request::is('ui-links') ? 'active' : '' }}">Links</a></li>
                                <li><a href="{{url('ui-list-group')}}" class="{{ Request::is('ui-list-group') ? 'active' : '' }}">List Group</a></li>
                                <li><a href="{{url('ui-modals')}}" class="{{ Request::is('ui-modals') ? 'active' : '' }}">Modals</a></li>
                                <li><a href="{{url('ui-offcanvas')}}" class="{{ Request::is('ui-offcanvas') ? 'active' : '' }}">Offcanvas</a></li>
                                <li><a href="{{url('ui-pagination')}}" class="{{ Request::is('ui-pagination') ? 'active' : '' }}">Pagination</a></li>
                                <li><a href="{{url('ui-placeholders')}}" class="{{ Request::is('ui-placeholders') ? 'active' : '' }}">Placeholders</a></li>
                                <li><a href="{{url('ui-popovers')}}" class="{{ Request::is('ui-popovers') ? 'active' : '' }}">Popovers</a></li>
                                <li><a href="{{url('ui-progress')}}" class="{{ Request::is('ui-progress') ? 'active' : '' }}">Progress</a></li>
                                <li><a href="{{url('ui-scrollspy')}}" class="{{ Request::is('ui-scrollspy') ? 'active' : '' }}">Scrollspy</a></li>
                                <li><a href="{{url('ui-spinner')}}" class="{{ Request::is('ui-spinner') ? 'active' : '' }}">Spinner</a></li>
                                <li><a href="{{url('ui-nav-tabs')}}" class="{{ Request::is('ui-nav-tabs') ? 'active' : '' }}">Tabs</a></li>
                                <li><a href="{{url('ui-toasts')}}" class="{{ Request::is('ui-toasts') ? 'active' : '' }}">Toasts</a></li>
                                <li><a href="{{url('ui-tooltips')}}" class="{{ Request::is('ui-tooltips') ? 'active' : '' }}">Tooltips</a></li>
                                <li><a href="{{url('ui-typography')}}" class="{{ Request::is('ui-typography') ? 'active' : '' }}">Typography</a></li>
                                <li><a href="{{url('ui-utilities')}}" class="{{ Request::is('ui-utilities') ? 'active' : '' }}">Utilities</a></li>
                            </ul>
                        </li>
                        <li class="submenu">
                            <a href="javascript:void(0);" class="{{ Request::is('extended-dragula', 'ui-clipboard', 'ui-rangeslider', 'ui-sweetalerts', 'ui-lightbox', 'ui-rating', 'ui-scrollbar') ? 'active subdrop' : '' }}">
                                <i class="ti ti-radar"></i><span>Advanced UI</span><span class="menu-arrow"></span>
                            </a>
                            <ul>
                                <li><a href="{{url('extended-dragula')}}" class="{{ Request::is('extended-dragula') ? 'active' : '' }}">Dragula</a></li>
                                <li><a href="{{url('ui-clipboard')}}" class="{{ Request::is('ui-clipboard') ? 'active' : '' }}">Clipboard</a></li>
                                <li><a href="{{url('ui-rangeslider')}}" class="{{ Request::is('ui-rangeslider') ? 'active' : '' }}">Range Slider</a></li>
                                <li><a href="{{url('ui-sweetalerts')}}" class="{{ Request::is('ui-sweetalerts') ? 'active' : '' }}">Sweet Alerts</a></li>
                                <li><a href="{{url('ui-lightbox')}}" class="{{ Request::is('ui-lightbox') ? 'active' : '' }}">Lightbox</a></li>
                                <li><a href="{{url('ui-rating')}}" class="{{ Request::is('ui-rating') ? 'active' : '' }}">Rating</a></li>
                                <li><a href="{{url('ui-scrollbar')}}" class="{{ Request::is('ui-scrollbar') ? 'active' : '' }}">Scrollbar</a></li>
                            </ul>
                        </li>
                        <li class="submenu">
                            <a href="javascript:void(0);" class="{{ Request::is('form-basic-inputs', 'form-checkbox-radios', 'form-input-groups', 'form-grid-gutters', 'form-mask', 'form-fileupload', 'form-horizontal', 'form-vertical', 'form-floating-labels', 'form-validation', 'form-select2', 'form-wizard', 'form-pickers') ? 'active subdrop' : '' }}">
                                <i class="ti ti-forms"></i><span>Forms</span><span class="menu-arrow"></span>
                            </a>
                            <ul>
                                <li class="submenu submenu-two">
                                    <a href="javascript:void(0);" class="{{ Request::is('form-basic-inputs', 'form-checkbox-radios', 'form-input-groups', 'form-grid-gutters', 'form-mask', 'form-fileupload') ? 'active subdrop' : '' }}">Form Elements<span class="menu-arrow inside-submenu"></span></a>
                                    <ul>
                                        <li><a href="{{url('form-basic-inputs')}}" class="{{ Request::is('form-basic-inputs') ? 'active' : '' }}">Basic Inputs</a></li>
                                        <li><a href="{{url('form-checkbox-radios')}}" class="{{ Request::is('form-checkbox-radios') ? 'active' : '' }}">Checkbox & Radios</a></li>
                                        <li><a href="{{url('form-input-groups')}}" class="{{ Request::is('form-input-groups') ? 'active' : '' }}">Input Groups</a></li>
                                        <li><a href="{{url('form-grid-gutters')}}" class="{{ Request::is('form-grid-gutters') ? 'active' : '' }}">Grid & Gutters</a></li>
                                        <li><a href="{{url('form-mask')}}" class="{{ Request::is('form-mask') ? 'active' : '' }}">Input Masks</a></li>
                                        <li><a href="{{url('form-fileupload')}}" class="{{ Request::is('form-fileupload') ? 'active' : '' }}">File Uploads</a></li>
                                    </ul>
                                </li>
                                <li class="submenu submenu-two">
                                    <a href="javascript:void(0);" class="{{ Request::is('form-horizontal', 'form-vertical', 'form-floating-labels') ? 'active subdrop' : '' }}">Layouts<span class="menu-arrow inside-submenu"></span></a>
                                    <ul>
                                        <li><a href="{{url('form-horizontal')}}" class="{{ Request::is('form-horizontal') ? 'active' : '' }}">Horizontal Form</a></li>
                                        <li><a href="{{url('form-vertical')}}" class="{{ Request::is('form-vertical') ? 'active' : '' }}">Vertical Form</a></li>
                                        <li><a href="{{url('form-floating-labels')}}" class="{{ Request::is('form-floating-labels') ? 'active' : '' }}">Floating Labels</a></li>
                                    </ul>
                                </li>
                                <li><a href="{{url('form-validation')}}" class="{{ Request::is('form-validation') ? 'active' : '' }}">Form Validation</a></li>
                                <li><a href="{{url('form-select2')}}" class="{{ Request::is('form-select2') ? 'active' : '' }}">Select2</a></li>
                                <li><a href="{{url('form-wizard')}}" class="{{ Request::is('form-wizard') ? 'active' : '' }}">Form Wizard</a></li>
                                <li><a href="{{url('form-pickers')}}" class="{{ Request::is('form-pickers') ? 'active' : '' }}">Form Picker</a></li>
                            </ul>
                        </li>
                        <li class="submenu">
                            <a href="javascript:void(0);" class="{{ Request::is('tables-basic', 'data-tables') ? 'active subdrop' : '' }}">
                                <i class="ti ti-table-row"></i><span>Tables</span><span class="menu-arrow"></span>
                            </a>
                            <ul>
                                <li><a href="{{url('tables-basic')}}" class="{{ Request::is('tables-basic') ? 'active' : '' }}">Basic Tables </a></li>
                                <li><a href="{{url('data-tables')}}" class="{{ Request::is('data-tables') ? 'active' : '' }}">Data Table </a></li>
                            </ul>
                        </li>
                        <li class="submenu">
                            <a href="javascript:void(0);" class="{{ Request::is('chart-apex', 'chart-c3', 'chart-js', 'chart-morris', 'chart-flot', 'chart-peity') ? 'active subdrop' : '' }}">
                                <i class="ti ti-chart-donut"></i>
                                <span>Charts</span><span class="menu-arrow"></span>
                            </a>
                            <ul>
                                <li><a href="{{url('chart-apex')}}" class="{{ Request::is('chart-apex') ? 'active' : '' }}">Apex Charts</a></li>
                                <li><a href="{{url('chart-c3')}}" class="{{ Request::is('chart-c3') ? 'active' : '' }}">Chart C3</a></li>
                                <li><a href="{{url('chart-js')}}" class="{{ Request::is('chart-js') ? 'active' : '' }}">Chart Js</a></li>
                                <li><a href="{{url('chart-morris')}}" class="{{ Request::is('chart-morris') ? 'active' : '' }}">Morris Charts</a></li>
                                <li><a href="{{url('chart-flot')}}" class="{{ Request::is('chart-flot') ? 'active' : '' }}">Flot Charts</a></li>
                                <li><a href="{{url('chart-peity')}}" class="{{ Request::is('chart-peity') ? 'active' : '' }}">Peity Charts</a></li>
                            </ul>
                        </li>
                        <li class="submenu">
                            <a href="javascript:void(0);" class="{{ Request::is('icon-fontawesome', 'icon-tabler', 'icon-bootstrap', 'icon-remix', 'icon-feather', 'icon-ionic', 'icon-material', 'icon-pe7', 'icon-simpleline', 'icon-themify', 'icon-weather', 'icon-typicons', 'icon-flag') ? 'active subdrop' : '' }}">
                                <i class="ti ti-icons"></i>
                                <span>Icons</span><span class="menu-arrow"></span>
                            </a>
                            <ul>
                                <li><a href="{{url('icon-fontawesome')}}" class="{{ Request::is('icon-fontawesome') ? 'active' : '' }}">Fontawesome Icons</a></li>
                                <li><a href="{{url('icon-tabler')}}" class="{{ Request::is('icon-tabler') ? 'active' : '' }}">Tabler Icons</a></li>
                                <li><a href="{{url('icon-bootstrap')}}" class="{{ Request::is('icon-bootstrap') ? 'active' : '' }}">Bootstrap Icons</a></li>
                                <li><a href="{{url('icon-remix')}}" class="{{ Request::is('icon-remix') ? 'active' : '' }}">Remix Icons</a></li>
                                <li><a href="{{url('icon-feather')}}" class="{{ Request::is('icon-feather') ? 'active' : '' }}">Feather Icons</a></li>
                                <li><a href="{{url('icon-ionic')}}" class="{{ Request::is('icon-ionic') ? 'active' : '' }}">Ionic Icons</a></li>
                                <li><a href="{{url('icon-material')}}" class="{{ Request::is('icon-material') ? 'active' : '' }}">Material Icons</a></li>
                                <li><a href="{{url('icon-pe7')}}" class="{{ Request::is('icon-pe7') ? 'active' : '' }}">Pe7 Icons</a></li>
                                <li><a href="{{url('icon-simpleline')}}" class="{{ Request::is('icon-simpleline') ? 'active' : '' }}">Simpleline Icons</a></li>
                                <li><a href="{{url('icon-themify')}}" class="{{ Request::is('icon-themify') ? 'active' : '' }}">Themify Icons</a></li>
                                <li><a href="{{url('icon-weather')}}" class="{{ Request::is('icon-weather') ? 'active' : '' }}">Weather Icons</a></li>
                                <li><a href="{{url('icon-typicons')}}" class="{{ Request::is('icon-typicons') ? 'active' : '' }}">Typicons Icons</a></li>
                                <li><a href="{{url('icon-flag')}}" class="{{ Request::is('icon-flag') ? 'active' : '' }}">Flag Icons</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>
                <li class="menu-title"><span>Help</span></li>
                <li>
                    <ul>
                        <li>
                            <a href="https://dleohr.dreamstechnologies.com/documentation/laravel.html" target="_blank"><i class="ti ti-file-dots"></i><span>Documentation</span></a>
                        </li>
                        <li>
                            <a href="https://dleohr.dreamstechnologies.com/documentation/changelog.html" target="_blank"><i class="ti ti-status-change"></i><span>Changelog</span><span class="badge bg-danger ms-2 badge-md rounded-2 fs-12 fw-medium">v2.0.2</span></a>
                        </li>
                        <li class="submenu">
                            <a href="javascript:void(0);">
                                <i class="ti ti-versions"></i><span>Multi Level</span>
                                <span class="menu-arrow"></span>
                            </a>
                            <ul>
                                <li><a href="javascript:void(0);">Multilevel 1</a></li>
                                <li class="submenu submenu-two">
                                    <a href="javascript:void(0);">Multilevel 2<span class="menu-arrow inside-submenu"></span></a>
                                    <ul>
                                        <li><a href="javascript:void(0);">Multilevel 2.1</a></li>
                                        <li class="submenu submenu-two submenu-three">
                                            <a href="javascript:void(0);">Multilevel 2.2<span class="menu-arrow inside-submenu inside-submenu-two"></span></a>
                                            <ul>
                                                <li><a href="javascript:void(0);">Multilevel 2.2.1</a></li>
                                                <li><a href="javascript:void(0);">Multilevel 2.2.2</a></li>
                                            </ul>
                                        </li>
                                    </ul>
                                </li>
                                <li><a href="javascript:void(0);">Multilevel 3</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>                        
            </ul>                   
        </div>
        <div class="sidebar-footer">
            <div class="bg-light p-2 rounded d-flex align-items-center">
                <a href="#" class="avatar avatar-md me-2"><img src="{{URL::asset('build/img/users/avatar-2.jpg')}}" alt=""></a>
                <div>
                    <h6 class="fs-14 fw-semibold mb-1"><a href="#">Joseph Smith</a></h6>
                    <p class="fs-13 mb-0">admin@example.com</p>
                </div>
            </div>
        </div>
        <div class="p-3 pt-0">
            <a href="{{url('login')}}" class="btn btn-danger w-100"><i class="ti ti-logout-2 me-1"></i>Logout</a>
        </div>
    </div>

</div>
<!-- Sidenav Menu End -->