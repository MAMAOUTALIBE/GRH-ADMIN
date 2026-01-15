import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-employee-grid',
  imports: [CommonModule,RouterLink],
  templateUrl: './employee-grid.component.html',
  styleUrl: './employee-grid.component.scss'
})
export class EmployeeGridComponent {
routes=routes
}
