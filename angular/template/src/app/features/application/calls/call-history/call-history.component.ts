import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { DateRangePickerComponent } from '../../../../common-component/date-range-picker/date-range-picker.component';


@Component({
  selector: 'app-call-history',
  imports: [RouterLink,DateRangePickerComponent],
  templateUrl: './call-history.component.html',
  styleUrl: './call-history.component.scss'
})
export class CallHistoryComponent {
routes=routes
}
