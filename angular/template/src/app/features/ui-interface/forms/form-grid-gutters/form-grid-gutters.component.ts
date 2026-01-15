import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-form-grid-gutters',
  imports: [FormsModule],
  templateUrl: './form-grid-gutters.component.html',
  styleUrl: './form-grid-gutters.component.scss'
})
export class FormGridGuttersComponent {
routes=routes
}
