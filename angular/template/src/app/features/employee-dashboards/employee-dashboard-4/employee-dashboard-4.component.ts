import { Component } from '@angular/core';
import { routes } from '../../../shared/routes/routes';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-employee-dashboard-4',
  imports: [CommonModule,NgApexchartsModule,RouterLink],
  templateUrl: './employee-dashboard-4.component.html',
  styleUrl: './employee-dashboard-4.component.scss'
})
export class EmployeeDashboard4Component {
  routes=routes
ngOnInit():void{
  const bodys=document.body;
  bodys.classList.add('dashboard-vertical');
}
ngOnDestroy():void{
  const bodys=document.body;
  bodys.classList.remove('dashboard-vertical');
}
}
