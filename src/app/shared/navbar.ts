import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CartService } from '../features/products/services/cart.service';

@Component({
  standalone: true,
  selector: 'app-navbar',
  imports: [RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class Navbar {
  cartService = inject(CartService);
}