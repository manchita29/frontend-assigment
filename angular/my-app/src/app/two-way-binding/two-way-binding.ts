import { Component } from '@angular/core';

@Component({
  selector: 'app-two-way-binding',
  imports: [],
  templateUrl: './two-way-binding.html',
  styleUrl: './two-way-binding.css',
})
export class TwoWayBinding {
  count1: number = 0;
  count2: number = 0;

  increase(box: number) {
    if (box === 1) {
      this.count1++;
    } else {
      this.count2++;
    }
  }

  decrease(box: number) {
    if (box === 1) {
      if (this.count1 > 0) {
        this.count1--;
      } else {
        alert("Cannot go below 0");
      }
    } else {
      if (this.count2 > 0) {
        this.count2--;
      } else {
        alert("Cannot go below 0");
      }
    }
  }
}

