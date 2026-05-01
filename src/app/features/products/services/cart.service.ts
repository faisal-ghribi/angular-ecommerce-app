import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CartService {

  private items = signal<any[]>([]);

  cartItems = this.items.asReadonly();

  // ✅ إضافة منتج (مع منع التكرار)
  add(product: any) {
    const current = this.items();

    const existing = current.find(p => p.id === product.id);

    if (existing) {
      existing.quantity++;
      this.items.set([...current]);
    } else {
      this.items.set([...current, { ...product, quantity: 1 }]);
    }
  }

  // ➕ زيادة
  increase(item: any) {
    item.quantity++;
    this.items.set([...this.items()]);
  }

  // ➖ نقصان
  decrease(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      this.items.set([...this.items()]);
    }
  }

  // ❌ حذف عنصر
  remove(item: any) {
    this.items.set(this.items().filter(p => p.id !== item.id));
  }

  // 🧹 تفريغ السلة
  clear() {
    this.items.set([]);
  }

  // 💰 حساب المجموع
  total() {
    return this.items().reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);
  }

  // 🔢 عدد العناصر
  count() {
    return this.items().reduce((sum, item) => sum + item.quantity, 0);
  }
}