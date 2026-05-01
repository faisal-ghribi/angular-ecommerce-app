import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../services/product.service';
import { ProductCard } from '../components/product-card';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Navbar } from '../../../shared/navbar';
@Component({
  standalone: true,
  selector: 'app-products-page',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ProductCard,
    Navbar
  ],
  templateUrl: './products-page.html',
  styleUrls: ['./products-page.scss']
})
export class ProductsPage implements OnInit {

  service = inject(ProductsService);

  // 🔍 FormControl
  searchControl = new FormControl('');

  // 🔥 Signal مربوط بالبحث
  search = signal('');

  ngOnInit() {
    this.service.load();

    // ⚠️ هذا أهم سطر (بدونه البحث لا يعمل)
    this.searchControl.valueChanges.subscribe(value => {
      this.search.set(value ?? '');
    });
  }

  // ✅ فلترة المنتجات
  filteredProducts = computed(() => {
    const term = this.search().toLowerCase();

    return this.service.products().filter(product =>
      product.title.toLowerCase().includes(term)
    );
  });
}