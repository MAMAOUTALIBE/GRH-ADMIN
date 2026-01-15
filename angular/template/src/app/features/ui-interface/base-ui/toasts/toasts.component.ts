import { Component,  } from '@angular/core';

import { MessageService } from 'primeng/api';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { Toast } from 'primeng/toast';
import { Ripple } from 'primeng/ripple';

@Component({
    selector: 'app-toasts',
    templateUrl: './toasts.component.html',
    styleUrl: './toasts.component.scss',
    providers: [MessageService],
    imports: [Toast,RouterLink]
})
export class ToastsComponent {
  public routes = routes;
  constructor(private messageService: MessageService) {}

  show() {
    this.messageService.add({
      styleClass:'light-popover',
      summary: 'Toast',
      detail: 'Hello, world! This is a toast message.',
    });
  }

  showPrimaryColor() {
    this.messageService.add({
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'primary-light-popover',
    });
  }

  showSecondaryColor() {
    this.messageService.add({
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'secondary-light-popover',
    });
  }

  showWarningColor() {
    this.messageService.add({
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'warning-light-popover',
    });
  }

  showInfoColor() {
    this.messageService.add({
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'info-light-popover',
    });
  }
  showSuccessColor() {
    this.messageService.add({
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'success-light-popover',
    });
  }
  showDangerColor() {
    this.messageService.add({
      summary: 'Error',
      detail: 'Your,toast message here.',
      styleClass: 'danger-light-popover',
    });
  }
  showPrimaryBackground() {
    this.messageService.add({
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'warning-background-popover',
    });
  }

  showSecondaryBackground() {
    this.messageService.add({
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'secondary-background-popover',
    });
  }

  showWarningBackground() {
    this.messageService.add({
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'warning-light-popover',
    });
  }

  showInfoBackground() {
    this.messageService.add({
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'info-background-popover',
    });
  }
  showSuccessBackground() {
    this.messageService.add({
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'success-background-popover',
    });
  }
  showDangerBackground() {
    this.messageService.add({
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'danger-background-popover',
    });
  }

  showTopLeft() {
    this.messageService.add({
      key: 'tl',
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'light-popover',
    });
  }

  showTopCenter() {
    this.messageService.add({
      key: 'tc',
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'light-popover',
    });
  }

  showTopRight() {
    this.messageService.add({
      key: 'tr',
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'light-popover',
    });
  }

  showMiddleLeft() {
    this.messageService.add({
      key: 'c',
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'light-popover',
    });
  }
  showMiddleCenter() {
    this.messageService.add({
      key: 'ml',
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'light-popover',
    });
  }
  showMiddleRight() {
    this.messageService.add({
      key: 'ml',
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'light-popover',
    });
  }

  showBottomLeft() {
    this.messageService.add({
      key: 'bl',
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'light-popover',
    });
  }

  showBottomCenter() {
    this.messageService.add({
      key: 'bc',
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'light-popover',
    });
  }

  showBottomRight() {
    this.messageService.add({
      key: 'br',
      summary: 'Toast',
      detail: 'Your,toast message here.',
      styleClass: 'light-popover',
    });
  }

}
