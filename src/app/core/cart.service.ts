import { computed, Injectable, signal } from '@angular/core';

export type CartItem = {
  id: number;
  title: string;
  price: number;
  quantity: number;
};

@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<CartItem[]>([]);

  total = computed(() => this.items().reduce((s, i) => s + i.price * i.quantity, 0));
  count = computed(() => this.items().reduce((s, i) => s + i.quantity, 0));

  getItems = () => this.items.asReadonly();
  add(item: Omit<CartItem, 'quantity'>) {
    const idx = this.items().findIndex((i) => i.id === item.id);
    if (idx >= 0) {
      this.items.update((arr) =>
        arr.map((i, k) => (k === idx ? { ...i, qty: i.quantity + 1 } : i))
      );
    } else {
      this.items.update((arr) => [...arr, { ...item, quantity: 1 }]);
    }
  }
  remove(id: number) {
    this.items.update((arr) => arr.filter((i) => i.id !== id));
  }
  clear() {
    this.items.set([]);
  }
}
