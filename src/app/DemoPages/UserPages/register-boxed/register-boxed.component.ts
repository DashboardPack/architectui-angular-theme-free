import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-register-boxed',
  templateUrl: './register-boxed.component.html',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: []
})
export class RegisterBoxedComponent {

  constructor() { }

  onSubmit(form: NgForm) {
    if (form.invalid || form.value.password !== form.value.confirmPassword) {
      return;
    }
    // Send form.value to your API.
  }

  onTermsClick() {
    // Handle terms and conditions click
  }

}
