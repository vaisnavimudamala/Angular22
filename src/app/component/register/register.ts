import { Component ,inject, signal} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { required } from '@angular/forms/signals';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { PipelinePipe } from '../../service/pipes/pipeline-pipe';
import { RolePipe } from '../../service/pipes/role-pipe';
import { CommonModule, UpperCasePipe } from '@angular/common';
@Component({
  imports: [ReactiveFormsModule,RouterLink,RouterOutlet,PipelinePipe,RolePipe,CommonModule],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {
dataform:any
title='angular'
INR=1999
today=new Date()
count = 0;

pluralMap = {
  '=0': 'No employees',
  '=1': 'One employee',
  other: '# employees'
};
  private details=inject(FormBuilder)
  private router =inject(Router)
description=signal('vyshh is  the good girl of ta y yuio sdfghjkqwertyuiopfghjklvbnm,  hjkuytghjjhhhf');
  data=this.details.group({
    firstname:['',[Validators.required]],
    lastname:['',[Validators.required]],
    email:['',[Validators.required]],
    password:['',[Validators.required]],
    confirmpassword:['',[Validators.required]]


  })
 employees=
  [
    { id: 1 ,name: 'vysh', role:'manager'},
     { id:2 , name: 'prasad', role:'lead'},
     { id:3,name:'vyshh',role:'designer' }
  ]
  
   register(){
 if(this.data.invalid){
  this.data.markAllAsTouched();
  return;
  
 }
   this.dataform=this.data.value;
   this.router.navigate(['/login'])
   this.dataform = this.data.value;

let storeddata = JSON.parse(
  localStorage.getItem('registerdata') || '[]'
);

storeddata.push(this.dataform);

localStorage.setItem(
  'registerdata',
  JSON.stringify(storeddata)
);
 console.log(this.dataform)
}
}



