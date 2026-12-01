import { Component, inject } from '@angular/core';
import { Registerservice } from '../../service/service/registerservice';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-cart',
  styleUrl: './cart.scss',
  templateUrl: './cart.html',
})
export class Cart {
private regservice=inject(Registerservice);
private router=inject(Router)
cartlists:any[]=[]
totalPrice: number = 0;
// carts:any

  ngOnInit(){
   
  this.cartlists = JSON.parse(localStorage.getItem('cart') || '[]');
  console.log(this.cartlists);
  this.calculateTotal();
}

calculateTotal(){
    

    this.totalPrice = this.cartlists.reduce((total, cart) => {
      return total + Number(cart.price);
    }, 0);

    
  }back(){
this.router.navigate(['/dashboard'])}
         
  remove(id: any) {
    // Remove item from array
    this.cartlists = this.cartlists.filter(cart => cart.id !== id);

    localStorage.setItem('cart', JSON.stringify(this.cartlists));
     this.calculateTotal();
  }
  

}