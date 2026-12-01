import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';

import { Userservice } from '../userservice';
import { mergeMap, Observable, of, switchMap } from 'rxjs';
import { HttpClient } from '@angular/common/http';



@Component({
  imports: [ReactiveFormsModule,],
  selector: 'app-employee',
  styleUrl: './employee.scss',
  templateUrl: './employee.html',
})
export class Employee {

  city$ = of(['hyd', 'telangana', 'bang'])
  name$ = of(['vysh', 'vijji', 'prasad'])

  


  searchControl = new FormControl('');

  users: any[] = [];

  constructor(private http: HttpClient) {
    this.searchControl.valueChanges.pipe(
      
      switchMap(value =>
        this.http.get<any[]>(
          'https://fakestoreapi.com/users' 
        )
      )
    ).subscribe(result => {
       debugger;
      this.users = result;
    });
  }


data: any;

  private router = inject(Router)
  private emp = inject(FormBuilder)
isboolean = true;

  private userdata = inject(Userservice)
ngOnInit() {

  this.userdata.products().subscribe({
    next: (response: any) => {
      console.log(response);
      this.data = response
    }
  });

}

empform = this.emp.group({

  firstname: ['', [Validators.required]],
  lastname: ['', [Validators.required]],
  email: ['', [Validators.required]],

  password: ['', [Validators.required]],
  confirmpassword: ['', [Validators.required]],


})

empdetails() {
  this.router.navigate(['/employeedetails'])
}




register() {

  if (this.empform.invalid) {
    this.empform.markAllAsTouched();
    return;
  }

  const data = this.empform.value;
  console.log(data)
  this.router.navigate(['/login'])
  localStorage.setItem('employee', JSON.stringify(data));
}


  //Calling API





}




