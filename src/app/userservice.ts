import { Service,inject} from '@angular/core';
import{HttpClient} from '@angular/common/http';


@Service()
export class Userservice {
   

    private http=inject(HttpClient)

    products(){
       return this.http.get<any>('https://fakestoreapi.com/products');
    }


}
