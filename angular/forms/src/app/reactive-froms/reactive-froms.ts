import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Form, FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { validate } from '@angular/forms/signals';
import { userNameValidator } from '../customeValidator';

@Component({
  selector: 'app-reactive-froms',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-froms.html',
  styleUrl: './reactive-froms.css',
})
export class ReactiveFroms {
   form = new FormGroup({
    // name: new FormControl('', Validators.required,userNameValidator),
    email: new FormControl('', [Validators.required, Validators.email]),
    gender: new FormControl('', Validators.required),
    country: new FormControl('', Validators.required),
    skills: new FormArray([])
  });

  get skills(): FormArray {
    return this.form.get('skills') as FormArray;
  }

  handleform() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.log("Reactive Form Data:", this.form.value);
  }

  handleChange(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.checked) {
      this.skills.push(new FormControl(input.value));
    } else {
      const index = this.skills.controls.findIndex(
        (control) => control.value === input.value
      );

      if (index !== -1) {
        this.skills.removeAt(index);
      }
    }
  }

  resetForm() {
    this.form.reset();
    this.skills.clear();
  }
}


