import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header-component/header';
import { BannerComponent } from "./layout/banner-component/banner-component"; 
import { AboutComponent } from "./layout/about-component/about-component";
import { SkillsComponent } from "./layout/skills-component/skills-component";
import { PortfolioComponent } from "./layout/portfolio-component/portfolio-component";
import { ReferenceComponent } from "./layout/reference-component/reference-component";
import { ContactComponent } from "./layout/contact-component/contact-component";
import { FooterComponent } from "./layout/footer-component/footer-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, BannerComponent, AboutComponent, SkillsComponent, PortfolioComponent, ReferenceComponent, ContactComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'] 
})

export class App {
  protected readonly title = signal('portfolio');
    ngOnInit(): void {
    const y = sessionStorage.getItem('y');
    if (y) {
      sessionStorage.removeItem('y');
      window.scrollTo(0, Number(y));
    }
  }
}
