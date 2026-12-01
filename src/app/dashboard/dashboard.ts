import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {

  cartList: any;
  showCart: boolean = false;
  private router = inject(Router)


  addToCart(product: any) {

    let cart: any[] = JSON.parse(
      localStorage.getItem('cart') || '[]'

    );

    cart.push(product);

    localStorage.setItem('cart', JSON.stringify(cart));

    alert('Product added to cart!');

  }

  productcart1() {
    this.cartList = JSON.parse(
      localStorage.getItem('cart') || '[]'
    );

    this.showCart = true;
  }

removeFromCart(index: number) {
  this.cartList.splice(index, 1);

  localStorage.setItem(
    'cart',
    JSON.stringify(this.cartList)
  );
}


oncart(){
  this.router.navigate(['/cart'])
}

products =
  [
    { id: 1, productname: 'poco', productprice: 20000, productimage: '/images/poco.jpg' },
    { id: 2, productname: 'vivo', productprice: 30000, productimage: '/images/vivo.jpg' },
    { id: 3, productname: 'samsung', productprice: 40000, productimage: '/images/samsung.jpg' },
    { id: 4, productname: 'apple', productprice: 50000, productimage: '/images/apple.jpg' },
    { id: 5, productname: 'oneplusnord', productprice: 60000, productimage: '/images/oneplus.jpg' },
    { id: 6, productname: 'redmi', productprice: 70000, productimage: '/images/redmi.jpg' }
  ]

}
