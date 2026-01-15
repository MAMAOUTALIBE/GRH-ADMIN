import { Component, ElementRef, ViewChild } from '@angular/core';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-video-call',
  imports: [RouterLink],
  templateUrl: './video-call.component.html',
  styleUrl: './video-call.component.scss'
})
export class VideoCallComponent {
  routes=routes
  @ViewChild('videoContainer') videoContainer!: ElementRef<HTMLDivElement>;

  ngAfterViewInit() {
    // Optional: Ensure the element is available after view init
  }

  fullscreen() {
    const element = this.videoContainer.nativeElement;

    if (!document.fullscreenElement) {
      // Enter fullscreen on the specific div
      if (element.requestFullscreen) {
        element.requestFullscreen();
      }
    } else {
      // Exit fullscreen (works for any element)
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

}
