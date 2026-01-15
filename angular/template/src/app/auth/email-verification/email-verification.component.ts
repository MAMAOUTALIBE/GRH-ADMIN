import { Component, ViewChild } from '@angular/core';
import { routes } from '../../shared/routes/routes';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgOtpInputComponent } from 'ng-otp-input';

@Component({
  selector: 'app-email-verification',
  imports: [FormsModule,NgOtpInputComponent],
  templateUrl: './email-verification.component.html',
  styleUrl: './email-verification.component.scss'
})
export class EmailVerificationComponent {
  routes = routes
  value : any
 @ViewChild('otpRef', { static: false }) otpInput?: NgOtpInputComponent;
 
   handleOtpChange(value: string) {
     console.log('OTP Changed:', value);
   }
   resetOtp() {
     this.otpInput?.setValue('');
   }
 constructor(private router:Router){}
 pageRedirect():void{
   this.router.navigate([routes.twoStepVerification])
 }
}
