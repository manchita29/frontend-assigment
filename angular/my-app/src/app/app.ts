import { Component, signal, twoWayBinding } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { Nav } from './nav/nav';
// import { Main } from './main/main';
// import { Footer } from './footer/footer';
// import { DataBinding } from './data-binding/data-binding';
import { Child } from './child/child';
import { TwoWayBinding } from './two-way-binding/two-way-binding';
import { DirectivesComponent } from './directives-component/directives-component';
import { Parent } from './parent/parent';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Child,Parent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
