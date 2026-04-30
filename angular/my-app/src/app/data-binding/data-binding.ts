import { Component } from '@angular/core';
interface Cardata{
  brand:String;
  color:String;

}
class Car implements Cardata{
   constructor( public brand:String,public color:String){}


}
type Demo = {
  userdemo: String;
  usercity: String;
}

@Component({
  selector: 'app-data-binding',
  imports: [],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  // username:String = "Angular";
  userconatct:number = 1234567890;
  isdisabled:boolean = false;
  value: unknown;
  


  user: Demo = { 
    userdemo: 'abc',
    usercity: 'xyz',

  };
  h1hiding:boolean=true;
  imgpath:String="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTfYQvEKCL28VbVQ_NifQHOQ9AIFz8Ez8Mp6MawvHooRrp4zysv4ChWNDDZTWG136u8YbV2rBCRKLgsUW8NIO1LiNhFcPlS";
Cardata:Car;
constructor(){
  this.Cardata=new Car("farari","red");
}
// logged:boolean=false;
// className:string="happy";
// username:string=" ";
// clickhandel(){
//   this.username="mohit";

// }

// inputval:string=" ";
// handleinput(val:Event){
//   let inputdata=val.target as HTMLInputElement
//   this.inputval=inputdata.value;
// }



title = "Angular";

  isActive = false;
  isError = true;

  handleClick() {
    console.log("Button clicked!");
  }

}
