import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterOutlet, Scroll } from '@angular/router';
import { filter, take } from 'rxjs';
import { Header } from './layout/header-component/header';
import { FooterComponent } from './layout/footer-component/footer-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, FooterComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
  protected readonly title = signal('portfolio');
  private router = inject(Router);

  constructor() {
    this.restoreScrollAfterLanguageSwitch();
  }

  /**
   * After a language switch the page reloads in the other locale.
   * The header stores the scroll position; it is restored once the router has done its own
   * initial scrolling and all images are loaded (otherwise the layout would still shift).
   */
  private restoreScrollAfterLanguageSwitch(): void {
    const stored = sessionStorage.getItem('y');
    if (stored === null) return;
    sessionStorage.removeItem('y');
    const y = Number(stored);

    this.router.events
      .pipe(
        filter((e): e is Scroll => e instanceof Scroll),
        take(1),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(() => {
        const restore = () =>
          requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' }));
        if (document.readyState === 'complete') restore();
        else window.addEventListener('load', restore, { once: true });
      });
  }
}
