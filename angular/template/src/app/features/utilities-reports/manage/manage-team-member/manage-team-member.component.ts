import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-manage-team-member',
  imports: [RouterLink],
  templateUrl: './manage-team-member.component.html',
  styleUrl: './manage-team-member.component.scss'
})
export class ManageTeamMemberComponent {
routes=routes
}
