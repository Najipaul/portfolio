import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-footer-component',
  imports: [RouterLink],
  templateUrl: './footer-component.html',
  styleUrl: './footer-component.scss',
})
export class FooterComponent {
  // TODO: add your LinkedIn profile URL, e.g. 'https://www.linkedin.com/in/<your-name>/'.
  // The icon is hidden as long as this is empty, so there is no dead link.
  linkedinUrl = '';
}
