import { Component,OnInit } from '@angular/core';
import {ReactiveFormsModule,FormGroup,FormBuilder, Validators} from "@angular/forms"
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,MatFormFieldModule,MatInputModule,MatButtonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register implements OnInit {
  myForm !: FormGroup
  constructor(private fb:FormBuilder){}
  ngOnInit(): void {
    this.myForm=this.fb.group({
      Username:["",[Validators.required,Validators.maxLength(20),Validators.minLength(3)]],
      Email:["",[Validators.required,Validators.email]],
      Password:["",[Validators.required,Validators.minLength(8)]],
      Phone:["",[Validators.required,Validators.pattern("^[0-9]{10}$")]],

    })
  }
  form(){
    console.log(this.myForm.value)
  }
}
