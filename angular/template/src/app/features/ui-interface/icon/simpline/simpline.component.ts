import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
@Component({
    selector: 'app-simpline',
    templateUrl: './simpline.component.html',
    styleUrls: ['./simpline.component.scss'],
    imports: [RouterLink]
})
export class SimplineComponent {
routes=routes

}
