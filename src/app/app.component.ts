import { afterNextRender, Component, HostListener, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { FpFooter } from '@faepoint/fp-uilib';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FpFooter],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  router = inject(Router);

  isMobile = signal(false);

  constructor() {
    afterNextRender(() => {
      this.isMobile.set(window.innerWidth <= 768);
    });
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.isMobile.set(window.innerWidth <= 768);
  }

  navHome() {
    this.router.navigate(['/']);
  }
}
