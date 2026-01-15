import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';

@Component({
  selector: 'app-edit-review-type',
  imports: [RouterLink,CommonModule,FormsModule,MatSelectModule,BsDatepickerModule],
  templateUrl: './edit-review-type.component.html',
  styleUrl: './edit-review-type.component.scss'
})
export class EditReviewTypeComponent {
routes=routes
value:Date =new Date();
value1:Date =new Date();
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
