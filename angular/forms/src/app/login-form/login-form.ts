import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-login-form',
  imports: [CommonModule,FormsModule],
  templateUrl: './login-form.html',
  styleUrl: './login-form.css',
})
export class LoginForm {
  userData = {
    username: '',
    email: '',
    password: ''
  };

  onLogin(form: NgForm) {
    if (form.valid) {
      console.log('Form Submitted ✅');
      console.log('Form Data:', form.value);

      this.userData = form.value;

      form.reset();
    } else {
      console.log('Form Invalid ');
    }
  }

}
