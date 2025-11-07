import { Component } from '@angular/core';
import { ContactModelForm } from '../models/contact-form.model';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css'
})
export class ContactForm {

contactModel: ContactModelForm={
  name:'',
  email:'',
  age:0,
  message:'',
  agree:false
}

onFormSubmit(f: NgForm){

  console.log("form valuers",f.value);
  console.log("ContactModel Value: ",this.contactModel);
  console.log("Form Valid: ",f.valid);
  console.table(this.contactModel);
  this.resetForm(f);
}

  resetForm(f: NgForm){
    f.resetForm({
    });
  }
}
