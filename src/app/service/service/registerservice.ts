import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class Registerservice {

    private apiurl="https://fakestoreapi.com/carts"

    private http=inject(HttpClient);

cart(){
return this.http.get<any>(this.apiurl);
}
}
