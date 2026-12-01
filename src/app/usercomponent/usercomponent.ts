import { Component ,inject} from '@angular/core';
import{Serviceapp} from '../service/serviceapp';


@Component({
  imports: [],
  selector: 'app-usercomponent',
  styleUrl: './usercomponent.scss',
  templateUrl: './usercomponent.html',
})
export class Usercomponent {
  
  private master=inject(Serviceapp)
  data: any[] = [];

 

  ngOnInit() {
    this.master.getuser().subscribe({
      next:(response:any) => {
        this.data=response;
        console.log(response)

      }
    });

  }
  addUser() {
  const user = {
    email: 'abc@gmail.com',
    address: 'Hyderabad'
  };

  this.master.addUser(user).subscribe({
    next: (response: any) => {  // Add any here
      console.log('User added:', response);

      this.data = [
        ...this.data,
        {
          ...user,
          id: response.id ?? Date.now()
        }
      ];
    },
    error: (err) => {
      console.error('Error adding user:', err);
    }
  });
}
}