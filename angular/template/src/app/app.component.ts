import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NavigationStart, Router, Event as RouterEvent, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Dleohr';
    public base = '';
  public page = '';
  public last = '';
  constructor(private router: Router) {
    this.router.events.subscribe((event: RouterEvent) => {
      if (event instanceof NavigationStart) {
        const URL = event.url.split('/');
        this.base = URL[1];
        this.page = URL[2]?.replaceAll('-',' ')+' ';
        this.last= URL[3]?.replaceAll('-',' ')+' ';
        if (this.base.includes('index') || this.base.includes('employee-dashboard')) {
          this.page = 'Dashboard ';
        }
        if (this.base == 'agent' || this.base == 'agency' || this.base == 'pages' ||this.base == 'blog'){
          this.last = this.page
        }
        if (this.base == 'report-calendar' || this.base == 'settings' ||
           this.base == 'login' || this.base == 'forgot-password' ||
            this.base == 'email-success' || this.base == 'reset-password' ||
             this.base == 'error-404' || this.base == 'error-500' 
             || this.base == 'email-verification' || this.base == 'two-step-verification'
            || this.base == 'notifications' || this.base == 'success' || this.base == 'register'){
          this.page =  this.base?.replaceAll('-',' ') + ' '
        }
        if(this.page?.includes('list')){
         
          this.page=this.page?.replaceAll('list',' ')
          
        }
      }
      // if (event instanceof NavigationEnd){}
    });
  }
}

