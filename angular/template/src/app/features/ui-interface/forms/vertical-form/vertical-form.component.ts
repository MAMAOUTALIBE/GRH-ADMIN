import { Component} from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-vertical-form',
    templateUrl: './vertical-form.component.html',
    styleUrls: ['./vertical-form.component.scss'],
    imports: [RouterLink,FormsModule]
})
export class VerticalFormComponent  {
routes=routes
  
}
