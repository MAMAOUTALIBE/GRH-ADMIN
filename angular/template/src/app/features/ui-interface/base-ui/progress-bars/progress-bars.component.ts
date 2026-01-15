import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
@Component({
    selector: 'app-progress-bars',
    templateUrl: './progress-bars.component.html',
    styleUrls: ['./progress-bars.component.scss'],
    imports: [RouterLink]
})
export class ProgressBarsComponent {

 routes=routes
}
