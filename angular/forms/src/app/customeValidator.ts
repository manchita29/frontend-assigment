import { AbstractControl, Validators } from "@angular/forms";


export function userNameValidator(control: AbstractControl) {

  

  if (control.value.toLowerCase() === 'username') {
    return { username: true }; 
  }

  return null;
}