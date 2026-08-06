import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-contact-component',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-component.html',
  styleUrl: './contact-component.scss',
})
export class ContactComponent {
  private http = inject(HttpClient);
  contactForm = new FormGroup({
    name: new FormControl('', { validators: [Validators.required, Validators.minLength(3)] }),
    email: new FormControl('', { validators: [Validators.required, Validators.email] }),
    message: new FormControl('', { validators: [Validators.required] }),
    privacy: new FormControl('', { validators: [Validators.required] }),
  });
  formSubmit() {
    this.http.post('https://najikhalifeh.de/send_mail.php', this.contactForm.value).subscribe({
      next: (res) => console.log('Antwort:', res),
      error: (err) => console.error('Fehler:', err),
    });
  }


  fillDefault(field: string, value: string): void {
  this.contactForm.get(field)?.setValue(value);
}
}
