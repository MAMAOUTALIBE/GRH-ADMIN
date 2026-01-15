import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { routes } from '../../../../shared/routes/routes';

@Component({
  selector: 'app-manage-time-off-approver',
  imports: [RouterLink],
  templateUrl: './manage-time-off-approver.component.html',
  styleUrl: './manage-time-off-approver.component.scss'
})
export class ManageTimeOffApproverComponent {
routes=routes
}
