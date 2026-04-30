import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  standalone: true,
  templateUrl: './child.html',
  styleUrls: ['./child.css']
})
export class Child {

  @Input() chiddata: string=' ';
  senddata(){
    console.log("chid data");
    
  }
}