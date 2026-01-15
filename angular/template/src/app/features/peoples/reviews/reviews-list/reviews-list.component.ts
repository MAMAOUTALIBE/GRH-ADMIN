import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatSortModule } from '@angular/material/sort';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { routes } from '../../../../shared/routes/routes';

@Component({
  selector: 'app-reviews-list',
  imports: [RouterLink,CommonModule,MatSortModule,FormsModule,MatSelectModule],
  templateUrl: './reviews-list.component.html',
  styleUrl: './reviews-list.component.scss'
})
export class ReviewsListComponent {
routes=routes
}
