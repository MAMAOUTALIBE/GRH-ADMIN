import { Component} from '@angular/core';
import { RouterLink } from '@angular/router';
import { routes } from '../../../../shared/routes/routes';

@Component({
    selector: 'app-basic-tables',
    templateUrl: './basic-tables.component.html',
    styleUrls: ['./basic-tables.component.scss'],
    imports: [RouterLink]
})
export class BasicTablesComponent  {
routes=routes

}
