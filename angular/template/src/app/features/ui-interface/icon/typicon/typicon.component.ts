import { Component} from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
@Component({
    selector: 'app-typicon',
    templateUrl: './typicon.component.html',
    styleUrls: ['./typicon.component.scss'],
    imports: [RouterLink]
})
export class TypiconComponent  {
routes=routes
 

}
