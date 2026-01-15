import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { RouterLink } from '@angular/router';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-review-type',
  imports: [RouterLink,MatSelectModule,CommonModule,FormsModule,BsDatepickerModule],
  templateUrl: './add-review-type.component.html',
  styleUrl: './add-review-type.component.scss'
})
export class AddReviewTypeComponent {
routes=routes
 formData: any[] = []; 

  addNewRow() {
    this.formData.push({});
  }

  removeRow(index: number) {
      this.formData.splice(index, 1);
  }
  trackByIndex(index: number, item: any) {
    return index;
  }
}
