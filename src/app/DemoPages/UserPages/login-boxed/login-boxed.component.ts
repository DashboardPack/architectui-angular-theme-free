import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-login-boxed',
  templateUrl: './login-boxed.component.html',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: []
})
export class LoginBoxedComponent {

  constructor() { }

  onSubmit(form: NgForm) {
    if (form.invalid) {
      return;
    }
    // Send form.value to your API.
  }

  onForgotPassword() {
    // Handle forgot password action
  }

}
