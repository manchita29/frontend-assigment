import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {  Observable } from 'rxjs';
import { AnyCatcher } from 'rxjs/internal/AnyCatcher';

@Injectable({
  providedIn: 'root',
})
export class ApiData {
  
  http:HttpClient=inject(HttpClient);
  // getData(){
  //   return this.http.get('https://api.escuelajs.co/api/v1/products')
  // }

  sendData(data:any){
    return this.http.post('https://api.escuelajs.co/api/v1/products',data);
  }

  deletedata(id: any){
  return this.http.delete(`https://api.escuelajs.co/api/v1/products/${id}`);
}


  
}

