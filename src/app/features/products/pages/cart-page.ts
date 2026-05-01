import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart.service';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../../shared/navbar';

@Component({
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './cart-page.html',
  styleUrls: ['./cart-page.scss']
})
export class CartPage {
cartService: any;
decrease(_t9: any) {
throw new Error('Method not implemented.');
}
increase(_t9: any) {
throw new Error('Method not implemented.');
}
total() {
throw new Error('Method not implemented.');
}

  cart = inject(CartService);
  
}

