import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-manage-line-manager',
  imports: [RouterLink],
  templateUrl: './manage-line-manager.component.html',
  styleUrl: './manage-line-manager.component.scss'
})
export class ManageLineManagerComponent {
routes=routes
}
