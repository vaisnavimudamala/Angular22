import { Component,  inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-employeedetails',
  styleUrl: './employeedetails.scss',
  templateUrl: './employeedetails.html',
})
export class Employeedetails {
 private router = inject(Router);
 hasunsavedchanges=false
saveddata:any[]=[];
  students: any[] = [
  { id: 1, name: 'Rahul', age: 20, course: 'Angular', marks: 85 },
  { id: 2, name: 'Priya', age: 21, course: 'Java', marks: 90 },
  { id: 3, name: 'Kiran', age: 22, course: 'Python', marks: 78 },
  { id: 4, name: 'Sneha', age: 20, course: 'React', marks: 88 },
  { id: 5, name: 'Arjun', age: 23, course: 'SQL', marks: 92 }
];
setData(){
localStorage.setItem('students',JSON.stringify(this.students))


}
savedata(){

 this.saveddata= JSON.parse(localStorage.getItem('students') || '[]')
 this.router.navigate(['/login']);
}
removedata()
{
localStorage.removeItem('students');
this.saveddata=[];
alert('remove data')
}
}

