import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-forgot-password-boxed',
  templateUrl: './forgot-password-boxed.component.html',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: []
})
export class ForgotPasswordBoxedComponent {

  constructor() { }

  onSubmit(form: NgForm) {
    if (form.invalid) {
      return;
    }
    // Send form.value to your API.
  }

}
