import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
@Component({
    selector: 'app-feathers',
    templateUrl: './feathers.component.html',
    styleUrls: ['./feathers.component.scss'],
    imports: [RouterLink]
})
export class FeathersComponent  {
routes=routes

}
