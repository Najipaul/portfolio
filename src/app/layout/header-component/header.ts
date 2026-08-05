import { Component, LOCALE_ID, inject } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  localeId: string = inject(LOCALE_ID);
  toggleColors() {
    document.body.classList.toggle('darkmode');
  }

  toggleLang(): void {
    sessionStorage.setItem('y', String(window.scrollY));
    const target = this.localeId.startsWith('de');
    if (target) {
      window.location.href = '/';
    } else {
      window.location.href = '/de/';
    }
  }
}
