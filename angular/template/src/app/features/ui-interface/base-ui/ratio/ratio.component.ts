import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-ratio',
  imports: [RouterLink],
  templateUrl: './ratio.component.html',
  styleUrl: './ratio.component.scss'
})
export class RatioComponent {
routes=routes
}
