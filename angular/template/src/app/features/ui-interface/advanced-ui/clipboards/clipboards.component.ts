import { Component, } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { ClipboardModule } from '@angular/cdk/clipboard';
import { FormsModule } from '@angular/forms';
@Component({
    selector: 'app-clipboards',
    templateUrl: './clipboards.component.html',
    styleUrls: ['./clipboards.component.scss'],
    imports: [RouterLink,ClipboardModule,FormsModule]
})
export class ClipboardsComponent  {
  routes=routes
  copyFromInput= 'http://www.admin-dashboard.com';
 
}
