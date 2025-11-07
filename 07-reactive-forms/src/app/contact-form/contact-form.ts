import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors, ValidatorFn, FormArray } from '@angular/forms';
import { differenceInYears, parseISO } from 'date-fns';
import { isValidDate } from 'rxjs/internal/util/isDate';
import { User } from '../models/user.models';

// Custom validator for minimum date
function minDateValidator(minDate: string) {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    return new Date(control.value) < new Date(minDate)
      ? { minDate: true }
      : null;
  };
}

function noDigits(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const v = (control.value ?? '') as string;
    return /\d/.test(v) ? { noDigits: true } : null;
  }
}


function minAge(minYears: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const v = control.value;
    const dob = parseISO(v);

    if (!dob || !isValidDate(dob)) {
      return { minAge: { requiredAge: minYears, actualAge: null } }
    }

    const age = differenceInYears(new Date(), dob);
    return age < minYears ? { minAge: { requiredAge: minYears, actualAge: age } } : null;
  }
}
@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact-form.html',
  styleUrls: ['./contact-form.css']
})
export class ContactForm {

  educations: User['highestEducation'][] = ['Diploma', 'Graduate', 'Post-Graduate', 'Doctorate'];

  userForm = new FormGroup({
    name: new FormControl<string>('', {
      validators: [Validators.required, Validators.minLength(3), noDigits()],
      nonNullable: true
    }),
    email: new FormControl<string>('', {
      validators: [
        Validators.required,
        Validators.email,
        Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")
      ],
      nonNullable: true
    }),
    dob: new FormControl<string>('', {
      validators: [Validators.required, minAge(18)],
      nonNullable: true
    }),
    gender: new FormControl<User['gender']>('male', {
      validators: [Validators.required],
      nonNullable: true
    }),
    highestEducation: new FormControl<User['highestEducation']>('Graduate', {
      validators: [Validators.required],
      nonNullable: true
    }),

    skills: new FormArray<FormControl<string>>(
      [
        new FormControl<string>('', {
          validators: [Validators.required, Validators.minLength(5)],
          nonNullable: true
        })
      ]
    )
  });

  get skills(): FormArray<FormControl<string>> {
    return this.userForm.get('skills') as FormArray<FormControl<string>>;
  }

 addSkill(): void {
    this.skills.push(
      new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(3)],
      })
    );
  }

  removeSkill(index: number): void {
    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    } else {
      alert('At least one skill is required!');
    }
  }

  onSubmit() {
    if (this.userForm.valid) {
      const formData: User = this.userForm.value as User;
      console.log('Form submitted:', formData);
      alert('Form submitted successfully!');
      this.userForm.reset({
        gender: 'male',
        highestEducation: 'Graduate'
      });
    } else {
      console.log('Form is invalid');
      this.markAllFieldsAsTouched();
    }
  }

  markAllFieldsAsTouched() {
    Object.keys(this.userForm.controls).forEach(key => {
      this.userForm.get(key)?.markAsTouched();
    });
  }

 


}
