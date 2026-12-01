import { Component,inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  storeddata:any
  isvisible:boolean=false
  issubmitted = false;
  private router=inject(Router)
 ngOnInit() {

  let data = localStorage.getItem('registerdata');

  this.storeddata = data ? JSON.parse(data) : [];

  // Make sure storeddata is always an array
  if (!Array.isArray(this.storeddata)) {
    this.storeddata = [this.storeddata];
  }

  console.log('Registered data:', this.storeddata);
}
  private logindata=inject(FormBuilder)
  loginvalue:any
  login=this.logindata.group({
    email:[''],
    password:['']

  })
submit() {

  this.loginvalue = this.login.value;

  this.storeddata = JSON.parse(
    localStorage.getItem('registerdata') || '[]'
  );

  if (!Array.isArray(this.storeddata)) {
    this.storeddata = [this.storeddata];
  }

  console.log('REGISTERED DATA:', this.storeddata);
  console.log('LOGIN EMAIL:', this.loginvalue.email);
  console.log('LOGIN PASSWORD:', this.loginvalue.password);

  for (let data of this.storeddata) {

    console.log('Stored Email:', data.email);
    console.log('Stored Password:', data.password);

    console.log(
      'Email Match:',
      data.email?.trim().toLowerCase() ===
      this.loginvalue.email?.trim().toLowerCase()
    );

    console.log(
      'Password Match:',
      data.password === this.loginvalue.password
    );

    if (
      data.email?.trim().toLowerCase() ===
      this.loginvalue.email?.trim().toLowerCase() &&
      data.password === this.loginvalue.password
    ) {

      console.log('Login Successful');

      this.isvisible = true;
      this.router.navigate(['/dashboard']);

      return;
    }
  }

  this.isvisible = false;
  console.log('Invalid Email or Password');
}

}

