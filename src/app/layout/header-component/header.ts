import { Component, LOCALE_ID, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';


@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  localeId: string = inject(LOCALE_ID);
    doc = inject(DOCUMENT);

  toggleColors() {
    document.body.classList.toggle('darkmode');
  }

  toggleLang(): void {
    sessionStorage.setItem('y', String(window.scrollY));
    const base = this.doc.querySelector('base')?.getAttribute('href') ?? '/';
    if (this.localeId.startsWith('de')) {
      window.location.href = base.replace('de/', '');
    } else {
      window.location.href = base + 'de/';
    }
  }
}
