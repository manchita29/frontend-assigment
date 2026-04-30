import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  templateUrl: './child.html',
  styleUrls: ['./child.css'],
})
export class Child {
  @Input() parentData: string = '';
  @Input() data: string[] = [];
  @Input() list: any[] = [];

  @Output() notify = new EventEmitter<string>();

  senddata() {
    this.notify.emit("Hello from parent");
  }

  @Output() manu=new EventEmitter<String[]>();
   arr: string[] = ['Angular', 'React', 'Vue'];

  
  givedata(){
    this.manu.emit(this.arr);
  }
  
}
