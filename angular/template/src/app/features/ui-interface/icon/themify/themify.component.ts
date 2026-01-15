import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
@Component({
    selector: 'app-themify',
    templateUrl: './themify.component.html',
    styleUrls: ['./themify.component.scss'],
    imports: [RouterLink]
})
export class ThemifyComponent  {
routes=routes

}
