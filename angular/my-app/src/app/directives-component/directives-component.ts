import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
interface userData{
  name:String;
  age:number;
  city:String;
  ismarried:boolean;

}
@Component({
  selector: 'app-directives-component',
  imports: [CommonModule],
  templateUrl: './directives-component.html',
  styleUrl: './directives-component.css',
})
export class DirectivesComponent {
  // paraClass: string = 'paraClass';
  className: String='paraClass';
  togglefun(){
    this.className="secondClass";
    

  }
  islogged:boolean=false;
  para : boolean=false;

  user:userData[]=[
    // {name:"abc",age:20,city:"xyz",ismarried:true},
    // {name:"mohan",age:23,city:"bihar",ismarried:false},
    // {name:"soham",age:60,city:"hp",ismarried:true},
    // {name:"happy",age:80,city:"up",ismarried:false},
    // {name:"yup",age:90,city:"mp",ismarried:true},
  ]
  apiStatus="error";


}

