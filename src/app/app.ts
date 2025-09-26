import { Component, signal } from '@angular/core';
import { CartComponent } from './features/cart/cart';
import { ProductsComponent } from './features/products/products';

@Component({
  selector: 'app-root',
  imports: [ProductsComponent, CartComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('mini-cart');
}
