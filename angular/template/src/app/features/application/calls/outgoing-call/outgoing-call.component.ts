import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-outgoing-call',
  imports: [RouterLink],
  templateUrl: './outgoing-call.component.html',
  styleUrl: './outgoing-call.component.scss'
})
export class OutgoingCallComponent {
routes=routes
}
