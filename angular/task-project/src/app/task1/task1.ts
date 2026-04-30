import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-task1',
  imports: [CommonModule],
  templateUrl: './task1.html',
  styleUrl: './task1.css',
})
export class Task1 {
  //1. Show / Hide Paragraph Create a button: Show / Hide Use *ngIf to toggle a paragraph Add an else block using ng-template
  showPara: boolean = true;

  togglePara() {
    this.showPara = !this.showPara;
  }

  // 2. Dynamic List Rendering Create an array of fruits Display using *ngFor Show: index first & last item label
  fruits: string[] = ['Apple', 'Mango', 'Banana', 'Orange'];

  // 3
  emptyList: string[] = [];

  // 4. Conditional Styling
  marks: number = 45;

  // 5. Inline Styling
  fontSize: number = 16;

  increaseFont() {
    this.fontSize += 2;
  }

  decreaseFont() {
    this.fontSize -= 2;
  }
}

