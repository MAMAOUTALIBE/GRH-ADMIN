import { Component} from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
@Component({
    selector: 'app-fontawesome',
    templateUrl: './fontawesome.component.html',
    styleUrls: ['./fontawesome.component.scss'],
    imports: [RouterLink]
})
export class FontawesomeComponent  {
routes=routes

}
