import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DataServices {
  private meassage=""
  setData(data:string){
  this.meassage=data;



  
}
getdata(){
  return this.meassage;
}

}
