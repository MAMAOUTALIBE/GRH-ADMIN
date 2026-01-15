import { Component } from '@angular/core';
import { routes } from '../../../shared/routes/routes';
import { SideBarService } from '../../../shared/side-bar/side-bar.service';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-employee-dashboard-3',
  imports: [CommonModule,NgApexchartsModule,RouterLink],
  templateUrl: './employee-dashboard-3.component.html',
  styleUrl: './employee-dashboard-3.component.scss'
})
export class EmployeeDashboard3Component {
  routes=routes
  constructor(private sideBar:SideBarService){}
  toggleSubMenu(): void {
  this.sideBar.triggerCollapseSubMenus();
}
ngOnInit():void{
  const bodys=document.body;
  bodys.classList.add('dashboard-vertical');
}
ngOnDestroy():void{
  const bodys=document.body;
  bodys.classList.remove('dashboard-vertical');
}
}
