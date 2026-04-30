import { Component, DoCheck, inject, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { DataServices } from '../data-services';

@Component({
  selector: 'app-chid',
  imports: [],
  templateUrl: './chid.html',
  styleUrl: './chid.css',
})
export class Chid implements OnChanges ,OnInit,DoCheck,OnDestroy {
  userdata:DataServices=inject(DataServices);
  servicedata:string=" ";
  @Input() data:string='';
  getparentdata(){
    console.log(this.data);
    
  }
  constructor(private dataservice:DataServices){
    
  }
  ngOnChanges ()
  {
    this.getparentdata();
    
  }
  injectdata=" ";
  ngOnInit(){
    console.log('this method work ony once');
    this.servicedata=this.dataservice.getdata();
  }
  ngOnDestroy() {
    console.log('it will call when the componet wil get destroyes');
    
  }
  ngDoCheck(){
    console.log('call every time when there is a chage in the component');
    
    
  }


}
