import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-utlities',
  imports: [RouterLink],
  templateUrl: './utlities.component.html',
  styleUrl: './utlities.component.scss'
})
export class UtlitiesComponent {
routes=routes
}
