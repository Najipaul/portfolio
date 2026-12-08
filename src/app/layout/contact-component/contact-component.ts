import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

type FieldName = 'name' | 'email' | 'message' | 'privacy';
type FormStatus = 'idle' | 'sending' | 'success' | 'error';

/** name@domain.tld – stricter than Validators.email, which also accepts "a@b". */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

@Component({
  selector: 'app-contact-component',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './contact-component.html',
  styleUrl: './contact-component.scss',
})
export class ContactComponent {
  private http = inject(HttpClient);

  status = signal<FormStatus>('idle');
  private statusTimer?: ReturnType<typeof setTimeout>;

  contactForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(EMAIL_PATTERN)],
    }),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10)],
    }),
    privacy: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue],
    }),
  });

  showError(field: FieldName): boolean {
    const control = this.contactForm.controls[field];
    return control.touched && control.invalid;
  }

  showValid(field: FieldName): boolean {
    const control = this.contactForm.controls[field];
    return (control.touched || control.dirty) && control.valid;
  }

  formSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    this.setStatus('sending');
    this.http.post('https://najikhalifeh.de/send_mail.php', this.contactForm.getRawValue()).subscribe({
      next: () => {
        this.contactForm.reset();
        this.setStatus('success');
      },
      error: () => this.setStatus('error'),
    });
  }

  fillDefault(field: Exclude<FieldName, 'privacy'>, value: string): void {
    const control = this.contactForm.controls[field];
    control.setValue(value);
    control.markAsDirty();
  }

  /** Shows the success/error message for a few seconds. */
  private setStatus(status: FormStatus) {
    clearTimeout(this.statusTimer);
    this.status.set(status);
    if (status === 'success' || status === 'error') {
      this.statusTimer = setTimeout(() => this.status.set('idle'), 6000);
    }
  }
}
