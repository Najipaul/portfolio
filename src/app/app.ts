import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header-component/header';
import { FooterComponent } from "./layout/footer-component/footer-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header,FooterComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'] 
})

export class App {
  protected readonly title = signal('portfolio');
    ngOnInit(): void {
    const y = sessionStorage.getItem('y');
    if (y) {
      sessionStorage.removeItem('y');
      window.scrollTo({top: Number(y), behavior: 'instant'});
    }
  }
}
