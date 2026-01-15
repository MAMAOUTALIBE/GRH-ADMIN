import { Component } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
@Component({
    selector: 'app-tooltip',
    templateUrl: './tooltip.component.html',
    styleUrls: ['./tooltip.component.scss'],
    imports: [RouterLink]
})
export class TooltipComponent  {
  routes=routes
  html = `<span class="btn-block btn-danger well-sm">Never trust not sanitized HTML!!!</span>`;
 

}
