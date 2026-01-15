import { Component } from '@angular/core';
import { routes } from '../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
    selector: 'app-chat',
    templateUrl: './chat.component.html',
    styleUrls: ['./chat.component.scss'],
    imports: [RouterLink,CommonModule]
})
export class ChatComponent {
  routes=routes
  public chatSearch = false;
  public emoji = false;
  showChatSearch(){
    this.chatSearch = !this.chatSearch;
  }
  toggleemoji(){
    this.emoji=!this.emoji
  }
}
