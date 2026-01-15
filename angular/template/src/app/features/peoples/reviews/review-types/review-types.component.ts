import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-review-types',
  imports: [RouterLink,CommonModule,FormsModule,MatSelectModule],
  templateUrl: './review-types.component.html',
  styleUrl: './review-types.component.scss'
})
export class ReviewTypesComponent {
routes=routes
}
