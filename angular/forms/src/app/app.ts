import { Component, signal } from '@angular/core';
// // import { RouterOutlet } from '@angular/router';
// import { TemplateDriven } from './template-driven/template-driven';
// import { LoginForm } from './login-form/login-form';
// import { ReactiveFroms } from './reactive-froms/reactive-froms';
import { Parent } from './parent/parent';



@Component({
  selector: 'app-root',
  imports: [Parent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('forms');
}
