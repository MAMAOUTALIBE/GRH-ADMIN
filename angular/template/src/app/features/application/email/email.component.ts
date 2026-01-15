import { Component } from '@angular/core';
import { routes } from '../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
    selector: 'app-email',
    templateUrl: './email.component.html',
    styleUrls: ['./email.component.scss'],
    imports: [RouterLink,CommonModule]
})
export class EmailComponent  {
    routes=routes
show=false;
toggleMenu():void{
    this.show=!this.show
}
}
