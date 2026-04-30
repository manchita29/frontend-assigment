import { Component } from '@angular/core';
import { Child } from '../child/child';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [Child],
  templateUrl: './parent.html',
  styleUrls: ['./parent.css'],
})
export class Parent {
  msg: string = "Hello Child";
  chiddata: string = "";

  array: string[] = ["happy", "manu", "nonu"];

  users = [
    { name: 'happy', age: 21, status: 'active' },
    { name: 'mohan', age: 23, status: 'inactive' },
    { name: 'Rahul', age: 22, status: 'active' }
  ];

  getdata(val: string) {
    console.log(val);
    this.chiddata = val;
  }
  
  receivedArray: string[] = [];

getArray(data: string[]) {
  this.receivedArray = data;
  console.log(data);
}
  
}