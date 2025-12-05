import { Component } from '@angular/core';
import { MatCard } from '@angular/material/card'
import { MatInputModule } from "@angular/material/input";
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button'
import { ReactiveFormsModule , FormBuilder , FormGroup } from '@angular/forms'

@Component({
  selector: 'app-login',
  imports: [MatCard, MatInputModule , MatFormFieldModule , MatButtonModule , ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
    loginForm: FormGroup

    constructor(private fb: FormBuilder){
      this.loginForm = this.fb.group({
        email : [''],
        password : ['']
      })
    }

    submit() {
      console.log(this.loginForm.value)
    }
}
