import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
interface User {
  name: string;
  age: number;
  city: string;
  salary: number;
  dis:string
}
@Component({
  selector: 'app-pipe-component',
  imports: [CommonModule,FormsModule],
  templateUrl: './pipe-component.html',
  styleUrl: './pipe-component.css',
})

export class PipeComponent {
  
  users: User[] = [
    { name: 'Manchita', age: 21, city: 'Delhi', salary: 30000,dis:"hi how are u" },
    { name: 'Abir', age: 23, city: 'Kolkata', salary: 40000,dis:"hi how are u" },
    { name: 'Riya', age: 22, city: 'Mumbai', salary: 35000,dis:"hi how are u" },
    { name: 'Aman', age: 24, city: 'Chandigarh', salary: 45000 ,dis:"hi how are u"}
  ];

changenob(val:Event){
  let value=val.target as HTMLInputElement
  this.users[0].name=value.value as string;
}

}

