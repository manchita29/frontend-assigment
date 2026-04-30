import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-obdcomp',
  imports: [],
  templateUrl: './obdcomp.html',
  styleUrl: './obdcomp.css',
})
export class Obdcomp {
  obs=new Observable((observer)=>{
      observer.next(10);
      observer.next(20);
      observer.next(30);
    });
  
    handleobserver(){
      this.obs.subscribe({
        next:(ele)=>{
          console.log(ele);
          
  
        }
      })
    }
}
