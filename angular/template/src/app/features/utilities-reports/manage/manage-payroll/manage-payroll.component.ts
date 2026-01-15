import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-manage-payroll',
  imports: [RouterLink],
  templateUrl: './manage-payroll.component.html',
  styleUrl: './manage-payroll.component.scss'
})
export class ManagePayrollComponent {
routes=routes
}
