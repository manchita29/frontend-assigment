import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Task1 } from './task1/task1';
import { Task2 } from './task2/task2';
import { Parent } from './parent/parent';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Parent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('task-project');
}
