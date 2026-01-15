import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-manage-list',
  imports: [RouterLink,MatSelectModule],
  templateUrl: './manage-list.component.html',
  styleUrl: './manage-list.component.scss'
})
export class ManageListComponent {
routes=routes
}
