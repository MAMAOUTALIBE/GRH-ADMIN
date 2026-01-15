import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-manage-admin',
  imports: [RouterLink],
  templateUrl: './manage-admin.component.html',
  styleUrl: './manage-admin.component.scss'
})
export class ManageAdminComponent {
routes=routes
}
