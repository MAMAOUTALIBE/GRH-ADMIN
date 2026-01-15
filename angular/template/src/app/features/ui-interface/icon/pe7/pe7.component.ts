import { Component} from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
@Component({
    selector: 'app-pe7',
    templateUrl: './pe7.component.html',
    styleUrls: ['./pe7.component.scss'],
    imports: [RouterLink]
})
export class Pe7Component  {

 routes=routes

}
