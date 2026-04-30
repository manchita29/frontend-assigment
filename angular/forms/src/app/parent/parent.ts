import { Component } from '@angular/core';
import { Chid } from '../chid/chid';
import { DataServices } from '../data-services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parent',
  imports: [Chid,CommonModule],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
  data:string=" hi parent";
  constructor(private dataservice:DataServices){
    this.dataservice.setData("data from service");
  }
}
