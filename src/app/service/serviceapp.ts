import { Service ,inject} from '@angular/core';
import {HttpClient}from '@angular/common/http'
@Service()
export class Serviceapp {

    private http=inject(HttpClient);

    getuser(){
       return this.http.get<any>('https://fakestoreapi.com/users');
    }
    addUser(user: any) {
  return this.http.post('https://fakestoreapi.com/users', user);
}
}
