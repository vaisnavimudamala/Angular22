import { HttpClient } from '@angular/common/http';
import { Component, inject ,OnInit} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-datuser',
  styleUrl: './datuser.scss',
  templateUrl: './datuser.html',
})
export class Datuser {
products:any[]=[]
  private apiurl='https://fakestoreapi.com/products'
  private http=inject(HttpClient)
  user={
    id:''
  }

ngOnInit(){
  this.http.get<any>(this.apiurl).subscribe
  ({
    next:(res:any)=>{
this.products=res
console.log(res)

    }
  })
   
}

}
