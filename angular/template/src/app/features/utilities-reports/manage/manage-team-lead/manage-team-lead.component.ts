import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-manage-team-lead',
  imports: [RouterLink],
  templateUrl: './manage-team-lead.component.html',
  styleUrl: './manage-team-lead.component.scss'
})
export class ManageTeamLeadComponent {
routes=routes
}
