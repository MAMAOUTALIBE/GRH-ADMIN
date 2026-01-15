import { Component } from '@angular/core';
import { routes } from '../../shared/routes/routes';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reset-password',
  imports: [RouterLink,CommonModule,FormsModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss'
})
export class ResetPasswordComponent {
  routes = routes
  passwordClass:boolean [] = [false];
   togglePassword(i:number) {
     this.passwordClass[i] = !this.passwordClass[i];
   }
 constructor(private router:Router){}
 pageRedirect():void{
   this.router.navigate([routes.success])
 }
}
