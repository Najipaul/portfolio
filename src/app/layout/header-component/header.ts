import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  LOCALE_ID,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { DOCUMENT, ViewportScroller } from '@angular/common';
import { Router } from '@angular/router';

/** Extra gap (px) between the fixed header and a section title after an anchor jump. */
const ANCHOR_GAP = 16;

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  localeId: string = inject(LOCALE_ID);
  menuOpen = false;

  private doc = inject(DOCUMENT);
  private router = inject(Router);
  private viewportScroller = inject(ViewportScroller);
  private headerRef = viewChild.required<ElementRef<HTMLElement>>('headerRef');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const header = this.headerRef().nativeElement;
      const update = () => {
        const height = header.offsetHeight;
        this.doc.documentElement.style.setProperty('--header-height', `${height}px`);
      };
      update();
      const observer = new ResizeObserver(update);
      observer.observe(header);
      destroyRef.onDestroy(() => observer.disconnect());
      this.viewportScroller.setOffset(() => [0, header.offsetHeight + ANCHOR_GAP]);
    });
  }

  toggleColors() {
    this.doc.body.classList.toggle('darkmode');
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.closeMenu();
  }

  /**
   * Switches between the English (root) and German (/de/) build.
   * Keeps the current route and the scroll position (restored in App).
   */
  toggleLang(): void {
    sessionStorage.setItem('y', String(window.scrollY));
    const base = this.doc.querySelector('base')?.getAttribute('href') ?? '/';
    const targetBase = this.localeId.startsWith('de') ? base.replace(/de\/$/, '') : base + 'de/';
    const route = this.router.url.split('#')[0].replace(/^\//, '');
    window.location.href = targetBase + (route === '' ? '' : route);
  }
}
