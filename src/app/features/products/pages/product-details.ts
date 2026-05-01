import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../../shared/navbar';

@Component({
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.scss']
})
export class ProductDetails {
[x: string]: any;

  route = inject(ActivatedRoute);
  router = inject(Router);
  service = inject(ProductsService);
  cart = inject(CartService);

  product = this.service.getById(this.route.snapshot.params['id']);

  goBack() {
    this.router.navigate(['/products']);
  }

  addToCart() {
    if (this.product) {
      this.cart.add(this.product);
    }
  }
  onImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    target.src = 'assets/images/placeholder.png'; // صورة افتراضية
  }
  
}