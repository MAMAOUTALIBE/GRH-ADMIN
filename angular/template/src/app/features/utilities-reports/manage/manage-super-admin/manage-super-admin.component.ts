import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-manage-super-admin',
  imports: [RouterLink],
  templateUrl: './manage-super-admin.component.html',
  styleUrl: './manage-super-admin.component.scss'
})
export class ManageSuperAdminComponent {
routes=routes
}
