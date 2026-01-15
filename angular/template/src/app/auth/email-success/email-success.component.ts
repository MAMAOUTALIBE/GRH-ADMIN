import { Component, ViewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgOtpInputComponent } from 'ng-otp-input';
import { routes } from '../../shared/routes/routes';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-email-success',
  templateUrl: './email-success.component.html',
  styleUrl: './email-success.component.scss',
  imports:[RouterLink,FormsModule]
})
export class EmailSuccessComponent {
routes = routes

constructor(private router:Router){}
pageRedirect():void{
  this.router.navigate([routes.emailVerification])
}
}
