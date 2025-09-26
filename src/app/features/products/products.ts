import { Component, inject } from '@angular/core';
import { CartService } from '../../core/cart.service';

type Product = { id: number; title: string; price: number };

@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.html',
})
export class ProductsComponent {
  cart = inject(CartService);

  products: Product[] = [
    { id: 1, title: 'Clavier', price: 79 },
    { id: 2, title: 'Souris', price: 29.5 },
    { id: 3, title: 'Casque', price: 59.9 },
  ];

  onAdd(p: Product) {
    // aligne les champs selon ton CartService:
    // Option A (service avec title/qty)
    this.cart.add({ id: p.id, title: p.title, price: p.price });
    console.log('ADDED', p);
  }
}
