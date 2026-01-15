import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-form-checkbox-radios',
  imports: [RouterLink,FormsModule],
  templateUrl: './form-checkbox-radios.component.html',
  styleUrl: './form-checkbox-radios.component.scss'
})
export class FormCheckboxRadiosComponent {
routes=routes
}
