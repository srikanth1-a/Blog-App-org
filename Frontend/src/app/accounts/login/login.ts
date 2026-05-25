import { Component ,OnInit} from '@angular/core';
import { FormBuilder,FormGroup,ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,MatButtonModule,MatFormFieldModule,MatInputModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  details !:FormGroup
  constructor(private fb:FormBuilder){}
  ngOnInit(): void {
    this.details=this.fb.group({
      Email:["",[Validators.required,Validators.email]],
      Password:["",[Validators.required,Validators.minLength(8)]],
    })
  }

  myDetails(){
    console.log(this.details.value)
  }
}
