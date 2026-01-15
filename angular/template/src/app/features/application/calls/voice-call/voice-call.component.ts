import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-voice-call',
  imports: [RouterLink],
  templateUrl: './voice-call.component.html',
  styleUrl: './voice-call.component.scss'
})
export class VoiceCallComponent {
routes=routes
}
