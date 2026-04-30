import { CommonModule} from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule} from '@angular/forms';
import { NgForm } from '@angular/forms';
type User={
  countryName:String;
  countryCode:string;

}
// type skill={
//   skillname:String;
//   skillCode:string;

// }
@Component({
  selector: 'app-template-driven',
  imports: [FormsModule,CommonModule],
  templateUrl: './template-driven.html',
  styleUrl: './template-driven.css',
})
export class TemplateDriven {
onSubmit(form: NgForm) {
    console.log('Form submitted!', form);
    console.log('Form value:', form.value);
  }

  countrys: User[]=[
    { countryName: 'India', countryCode: 'IN' },
    { countryName: 'United States', countryCode: 'US' },
    { countryName: 'United Kingdom', countryCode: 'UK' },
    { countryName: 'Australia', countryCode: 'AU' },
    { countryName: 'Canada', countryCode: 'CA' }
  ]
  // skills: skill[]=[
  //   { skillname: 'html', skillCode: 'ht' },
  //   { skillname: 'css', skillCode: 'IN' },
  //   { skillname: 'js', skillCode: 'IN' },
  //   { skillname: 'India', skillCode: 'IN' },
    
  // ]
  skill: string[] = [];

handleclick(event: Event) {
  const input = event.target as HTMLInputElement;

  if (input.checked) {
    this.skill.push(input.value);
  } else {
    this.skill = this.skill.filter((ele) => ele !== input.value);
  }

  console.log(this.skill);
}

}
