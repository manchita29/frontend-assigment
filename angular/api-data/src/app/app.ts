import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Obdcomp } from '../core/obdcomp/obdcomp';
import { Showdata } from '../core/showdata/showdata';

@Component({
  selector: 'app-root',
  imports: [Showdata],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('api-data');
}
