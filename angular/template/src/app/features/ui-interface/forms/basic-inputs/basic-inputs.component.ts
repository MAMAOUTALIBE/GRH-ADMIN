import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
interface data {
    value: string;
  }
@Component({
    selector: 'app-basic-inputs',
    templateUrl: './basic-inputs.component.html',
    styleUrls: ['./basic-inputs.component.scss'],
    imports: [RouterLink,FormsModule]
})
export class BasicInputsComponent{
  routes=routes
    public selectedValue = '';
    selectedList: data[] = [
      { value: '-- Select --' },
      { value: 'Option 1' },
      { value: 'Option 2' },
      { value: 'Option 3' },
      { value: 'Option 4' },
      { value: 'Option 5' },
    ];

}
