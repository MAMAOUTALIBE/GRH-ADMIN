import { Component} from '@angular/core';
import { routes } from '../../../../shared/routes/routes';

@Component({
    selector: 'app-popover',
    templateUrl: './popover.component.html',
    styleUrls: ['./popover.component.scss'],
    imports: []
})
export class PopoverComponent {
 
  routes=routes
 

}
