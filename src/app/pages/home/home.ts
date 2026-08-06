import { Component, signal } from '@angular/core';
import { BannerComponent } from "../../layout/banner-component/banner-component"; 
import { AboutComponent } from "../../layout/about-component/about-component";
import { SkillsComponent } from "../../layout/skills-component/skills-component";
import { PortfolioComponent } from "../../layout/portfolio-component/portfolio-component";
import { ReferenceComponent } from "../../layout/reference-component/reference-component";
import { ContactComponent } from "../../layout/contact-component/contact-component";
import { DividerComponent } from "../../layout/divider-component/divider-component";

@Component({
  selector: 'app-home',
  imports: [BannerComponent, AboutComponent, SkillsComponent, PortfolioComponent, ReferenceComponent, ContactComponent, DividerComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.scss'] 
})
export class Home {}
