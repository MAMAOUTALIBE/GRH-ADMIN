import { Component } from '@angular/core';
import { routes } from '../../shared/routes/routes';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [RouterLink,FormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  routes = routes
  passwordClass:boolean [] = [false];
   togglePassword(i:number) {
     this.passwordClass[i] = !this.passwordClass[i];
   }
 constructor(private router:Router){}
 pageRedirect():void{
   this.router.navigate([routes.login])
 }
}
