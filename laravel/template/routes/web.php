<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('login');
})->name('login');

Route::get('/login', function () {
    return view('login');
})->name('login');

Route::get('/index', function () {
    return view('index');
})->name('index');

Route::get('/index-2', function () {
    return view('index-2');
})->name('index-2');

Route::get('/index-3', function () {
    return view('index-3');
})->name('index-3');

Route::get('/index-4', function () {
    return view('index-4');
})->name('index-4');

Route::get('/employee-dashboard', function () {
    return view('employee-dashboard');
})->name('employee-dashboard');

Route::get('/employee-dashboard-2', function () {
    return view('employee-dashboard-2');
})->name('employee-dashboard-2');

Route::get('/employee-dashboard-3', function () {
    return view('employee-dashboard-3');
})->name('employee-dashboard-3');

Route::get('/employee-dashboard-4', function () {
    return view('employee-dashboard-4');
})->name('employee-dashboard-4');


// Applications Modules

Route::get('/chat', function () {
    return view('chat');
})->name('chat');

Route::get('/voice-call', function () {
    return view('voice-call');
})->name('voice-call');

Route::get('/video-call', function () {
    return view('video-call');
})->name('video-call');

Route::get('/outgoing-call', function () {
    return view('outgoing-call');
})->name('outgoing-call');

Route::get('/incoming-call', function () {
    return view('incoming-call');
})->name('incoming-call');

Route::get('/call-history', function () {
    return view('call-history');
})->name('call-history');

Route::get('/calendar', function () {
    return view('calendar');
})->name('calendar');

Route::get('/contacts', function () {
    return view('contacts');
})->name('contacts');

Route::get('/email', function () {
    return view('email');
})->name('email');

Route::get('/email-reply', function () {
    return view('email-reply');
})->name('email-reply');

Route::get('/invoice', function () {
    return view('invoice');
})->name('invoice');

Route::get('/add-invoices', function () {
    return view('add-invoices');
})->name('add-invoices');

Route::get('/edit-invoices', function () {
    return view('edit-invoices');
})->name('edit-invoices');

Route::get('/invoice-details', function () {
    return view('invoice-details');
})->name('invoice-details');

Route::get('/todo', function () {
    return view('todo');
})->name('todo');

Route::get('/todo-list', function () {
    return view('todo-list');
})->name('todo-list');

Route::get('/notes', function () {
    return view('notes');
})->name('notes');

Route::get('/kanban-view', function () {
    return view('kanban-view');
})->name('kanban-view');

Route::get('/file-manager', function () {
    return view('file-manager');
})->name('file-manager');

Route::get('/social-feed', function () {
    return view('social-feed');
})->name('social-feed');

Route::get('/search-list', function () {
    return view('search-list');
})->name('search-list');

// UI Charts

Route::get('/chart-apex', function () {
    return view('chart-apex');
})->name('chart-apex');

Route::get('/chart-js', function () {
    return view('chart-js');
})->name('chart-js');

Route::get('/chart-morris', function () {
    return view('chart-morris');
})->name('chart-morris');

Route::get('/chart-flot', function () {
    return view('chart-flot');
})->name('chart-flot');

Route::get('/chart-peity', function () {
    return view('chart-peity');
})->name('chart-peity');

Route::get('/chart-c3', function () {
    return view('chart-c3');
})->name('chart-c3');

// UI - Forms

Route::get('/form-basic-inputs', function () {
    return view('form-basic-inputs');
})->name('form-basic-inputs');

Route::get('/form-checkbox-radios', function () {
    return view('form-checkbox-radios');
})->name('form-checkbox-radios');

Route::get('/form-editors', function () {
    return view('form-editors');
})->name('form-editors');

Route::get('/form-elements', function () {
    return view('form-elements');
})->name('form-elements');

Route::get('/form-fileupload', function () {
    return view('form-fileupload');
})->name('form-fileupload');

Route::get('/form-floating-labels', function () {
    return view('form-floating-labels');
})->name('form-floating-labels');

Route::get('/form-grid-gutters', function () {
    return view('form-grid-gutters');
})->name('form-grid-gutters');

Route::get('/form-horizontal', function () {
    return view('form-horizontal');
})->name('form-horizontal');

Route::get('/form-input-groups', function () {
    return view('form-input-groups');
})->name('form-input-groups');

Route::get('/form-mask', function () {
    return view('form-mask');
})->name('form-mask');

Route::get('/form-pickers', function () {
    return view('form-pickers');
})->name('form-pickers');

Route::get('/form-range-slider', function () {
    return view('form-range-slider');
})->name('form-range-slider');

Route::get('/form-select2', function () {
    return view('form-select2');
})->name('form-select2');

Route::get('/form-validation', function () {
    return view('form-validation');
})->name('form-validation');

Route::get('/form-vertical', function () {
    return view('form-vertical');
})->name('form-vertical');

Route::get('/form-wizard', function () {
    return view('form-wizard');
})->name('form-wizard');

// UI - Icons

Route::get('/icon-bootstrap', function () {
    return view('icon-bootstrap');
})->name('icon-bootstrap');

Route::get('/icon-fontawesome', function () {
    return view('icon-fontawesome');
})->name('icon-fontawesome');

Route::get('/icon-feather', function () {
    return view('icon-feather');
})->name('icon-feather');

Route::get('/icon-ionic', function () {
    return view('icon-ionic');
})->name('icon-ionic');

Route::get('/icon-material', function () {
    return view('icon-material');
})->name('icon-material');

Route::get('/icon-pe7', function () {
    return view('icon-pe7');
})->name('icon-pe7');

Route::get('/icon-simpleline', function () {
    return view('icon-simpleline');
})->name('icon-simpleline');

Route::get('/icon-themify', function () {
    return view('icon-themify');
})->name('icon-themify');

Route::get('/icon-weather', function () {
    return view('icon-weather');
})->name('icon-weather');

Route::get('/icon-typicons', function () {
    return view('icon-typicons');
})->name('icon-typicons');

Route::get('/icon-flag', function () {
    return view('icon-flag');
})->name('icon-flag');

Route::get('/icon-remix', function () {
    return view('icon-remix');
})->name('icon-remix');

Route::get('/icon-tabler', function () {
    return view('icon-tabler');
})->name('icon-tabler');

// UI - Maps

Route::get('/maps-leaflet', function () {
    return view('maps-leaflet');
})->name('maps-leaflet');

Route::get('/maps-vector', function () {
    return view('maps-vector');
})->name('maps-vector');

// UI - Tables

Route::get('/tables-basic', function () {
    return view('tables-basic');
})->name('tables-basic');

Route::get('/data-tables', function () {
    return view('data-tables');
})->name('data-tables');

// UI - UI Components

Route::get('/ui-accordion', function () {
    return view('ui-accordion');
})->name('ui-accordion');

Route::get('/ui-alerts', function () {
    return view('ui-alerts');
})->name('ui-alerts');

Route::get('/ui-avatar', function () {
    return view('ui-avatar');
})->name('ui-avatar');

Route::get('/ui-badges', function () {
    return view('ui-badges');
})->name('ui-badges');

Route::get('/ui-breadcrumb', function () {
    return view('ui-breadcrumb');
})->name('ui-breadcrumb');

Route::get('/ui-buttons-group', function () {
    return view('ui-buttons-group');
})->name('ui-buttons-group');

Route::get('/ui-buttons', function () {
    return view('ui-buttons');
})->name('ui-buttons');

Route::get('/ui-cards', function () {
    return view('ui-cards');
})->name('ui-cards');

Route::get('/ui-carousel', function () {
    return view('ui-carousel');
})->name('ui-carousel');

Route::get('/ui-clipboard', function () {
    return view('ui-clipboard');
})->name('ui-clipboard');

Route::get('/ui-collapse', function () {
    return view('ui-collapse');
})->name('ui-collapse');

Route::get('/ui-colors', function () {
    return view('ui-colors');
})->name('ui-colors');

Route::get('/ui-dropdowns', function () {
    return view('ui-dropdowns');
})->name('ui-dropdowns');

Route::get('/ui-grid', function () {
    return view('ui-grid');
})->name('ui-grid');

Route::get('/ui-images', function () {
    return view('ui-images');
})->name('ui-images');

Route::get('/ui-lightbox', function () {
    return view('ui-lightbox');
})->name('ui-lightbox');

Route::get('/ui-links', function () {
    return view('ui-links');
})->name('ui-links');

Route::get('/ui-list-group', function () {
    return view('ui-list-group');
})->name('ui-list-group');

Route::get('/ui-modals', function () {
    return view('ui-modals');
})->name('ui-modals');

Route::get('/ui-nav-tabs', function () {
    return view('ui-nav-tabs');
})->name('ui-nav-tabs');

Route::get('/ui-notifications', function () {
    return view('ui-notifications');
})->name('ui-notifications');

Route::get('/ui-offcanvas', function () {
    return view('ui-offcanvas');
})->name('ui-offcanvas');

Route::get('/ui-pagination', function () {
    return view('ui-pagination');
})->name('ui-pagination');

Route::get('/ui-placeholders', function () {
    return view('ui-placeholders');
})->name('ui-placeholders');

Route::get('/ui-popovers', function () {
    return view('ui-popovers');
})->name('ui-popovers');

Route::get('/ui-progress', function () {
    return view('ui-progress');
})->name('ui-progress');

Route::get('/ui-rangeslider', function () {
    return view('ui-rangeslider');
})->name('ui-rangeslider');

Route::get('/ui-rating', function () {
    return view('ui-rating');
})->name('ui-rating');

Route::get('/ui-ratio', function () {
    return view('ui-ratio');
})->name('ui-ratio');

Route::get('/ui-scrollbar', function () {
    return view('ui-scrollbar');
})->name('ui-scrollbar');

Route::get('/ui-scrollspy', function () {
    return view('ui-scrollspy');
})->name('ui-scrollspy');

Route::get('/ui-sortable', function () {
    return view('ui-sortable');
})->name('ui-sortable');

Route::get('/ui-spinner', function () {
    return view('ui-spinner');
})->name('ui-spinner');

Route::get('/ui-sweetalerts', function () {
    return view('ui-sweetalerts');
})->name('ui-sweetalerts');

Route::get('/ui-toasts', function () {
    return view('ui-toasts');
})->name('ui-toasts');

Route::get('/ui-tooltips', function () {
    return view('ui-tooltips');
})->name('ui-tooltips');

Route::get('/ui-typography', function () {
    return view('ui-typography');
})->name('ui-typography');

Route::get('/ui-utilities', function () {
    return view('ui-utilities');
})->name('ui-utilities');

Route::get('/extended-dragula', function () {
    return view('extended-dragula');
})->name('extended-dragula');

// Authentications

Route::get('/error-404', function () {
    return view('error-404');
})->name('error-404');

Route::get('/error-500', function () {
    return view('error-500');
})->name('error-500');
 
Route::get('/lock-screen', function () {
    return view('lock-screen');
})->name('lock-screen');
 
Route::get('/two-step-verification', function () {
    return view('two-step-verification');
})->name('two-step-verification');
 
Route::get('/email-verification', function () {
    return view('email-verification');
})->name('email-verification');

Route::get('/email-success', function () {
    return view('email-success');
})->name('email-success');
 
Route::get('/reset-password', function () {
    return view('reset-password');
})->name('reset-password');

Route::get('/success', function () {
    return view('success');
})->name('success');
 
Route::get('/forgot-password', function () {
    return view('forgot-password');
})->name('forgot-password');
 
Route::get('/register', function () {
    return view('register');
})->name('register');
 
Route::get('/settings', function () {
    return view('settings');
})->name('settings');
 
Route::get('/manage', function () {
    return view('manage');
})->name('manage');
 
Route::get('/manage-super-admin', function () {
    return view('manage-super-admin');
})->name('manage-super-admin');
 
Route::get('/manage-admin', function () {
    return view('manage-admin');
})->name('manage-admin');
 
Route::get('/manage-payroll', function () {
    return view('manage-payroll');
})->name('manage-payroll');
 
Route::get('/manage-team-member', function () {
    return view('manage-team-member');
})->name('manage-team-member');
 
Route::get('/manage-line-manager', function () {
    return view('manage-line-manager');
})->name('manage-line-manager');
 
Route::get('/manage-team-lead', function () {
    return view('manage-team-lead');
})->name('manage-team-lead');
 
Route::get('/manage-time-off-approver', function () {
    return view('manage-time-off-approver');
})->name('manage-time-off-approver');
 
Route::get('/team-report', function () {
    return view('team-report');
})->name('team-report');
 
Route::get('/team-personal-report', function () {
    return view('team-personal-report');
})->name('team-personal-report');
 
Route::get('/leave-report', function () {
    return view('leave-report');
})->name('leave-report');
 
Route::get('/payroll-report', function () {
    return view('payroll-report');
})->name('payroll-report');
 
Route::get('/contact-report', function () {
    return view('contact-report');
})->name('contact-report');
 
Route::get('/email-report', function () {
    return view('email-report');
})->name('email-report');
 
Route::get('/security-report', function () {
    return view('security-report');
})->name('security-report');
 
Route::get('/work-from-home-report', function () {
    return view('work-from-home-report');
})->name('work-from-home-report');
 
Route::get('/report-calendar', function () {
    return view('report-calendar');
})->name('report-calendar');
 
Route::get('/reviews', function () {
    return view('reviews');
})->name('reviews');
 
Route::get('/add-review', function () {
    return view('add-review');
})->name('add-review');
 
Route::get('/edit-review', function () {
    return view('edit-review');
})->name('edit-review');
 
Route::get('/review-types', function () {
    return view('review-types');
})->name('review-types');
 
Route::get('/add-review-type', function () {
    return view('add-review-type');
})->name('add-review-type');
 
Route::get('/edit-review-type', function () {
    return view('edit-review-type');
})->name('edit-review-type');
 
Route::get('/leaves', function () {
    return view('leaves');
})->name('leaves');
 
Route::get('/leave-types', function () {
    return view('leave-types');
})->name('leave-types');
 
Route::get('/employees', function () {
    return view('employees');
})->name('employees');
 
Route::get('/employees-grid', function () {
    return view('employees-grid');
})->name('employees-grid');
 
Route::get('/add-employee', function () {
    return view('add-employee');
})->name('add-employee');
 
Route::get('/edit-employee', function () {
    return view('edit-employee');
})->name('edit-employee');
 
Route::get('/employee-details', function () {
    return view('employee-details');
})->name('employee-details');
 
Route::get('/employee-team', function () {
    return view('employee-team');
})->name('employee-team');
  
Route::get('/employee-office', function () {
    return view('employee-office');
})->name('employee-office');
 
Route::get('/companies', function () {
    return view('companies');
})->name('companies');
 
Route::get('/add-company', function () {
    return view('add-company');
})->name('add-company');
 
Route::get('/edit-company', function () {
    return view('edit-company');
})->name('edit-company');
 
Route::get('/company-details', function () {
    return view('company-details');
})->name('company-details');
 
Route::get('/notifications', function () {
    return view('notifications');
})->name('notifications');