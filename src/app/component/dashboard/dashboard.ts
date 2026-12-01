import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {

cartlist:any[]=[]



private router=inject(Router)
vegetables = [
  {
    id: 1,
    name: 'Onion',
    price: 50,
    quantity: '1kg',
    fresh: 'fresho!',
    loc: '10mins',
    discount: '10% off',
    image: 'images/Onion.jpg'
  },
  {
    id: 2,
    name: 'Carrot',
    price: 60,
    quantity: '1kg',
    fresh: 'fresho!',
    loc: '10mins',
    discount: '20% off',
    image: 'images/carrot.jpg'
  },
  {
    id: 3,
    name: 'Beetroot',
    price: 500,
    quantity: '1kg',
    fresh: 'fresho!',
    loc: '10mins',
    discount: '16% off',
    image: 'images/beetroot.jpg'
  },
  {
    id: 4,
    name: 'Mirchi',
    price: 500,
    quantity: '1kg',
    fresh: 'fresho!',
    loc: '10mins',
    discount: '18% off',
    image: 'images/mirchi.jpg'
  },
  {
    id: 5,
    name: 'Tomato',
    price: 500,
    quantity: '1kg',
    fresh: 'fresho!',
    loc: '10mins',
    discount: '10% off',
    image: 'images/Tomato.jpg'
  }
];

addtocart(veg: any) {

  

  this.cartlist.push(veg);

  console.log(this.cartlist);

  localStorage.setItem('cart', JSON.stringify(this.cartlist));


}
logout(){
  localStorage.removeItem('cart')
  localStorage.removeItem('registerdata')
  this.router.navigate(['/login'])
}
cart(){
   this.router.navigate(['/cart'])
}}
