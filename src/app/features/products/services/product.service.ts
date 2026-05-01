import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ProductsService {

  products = signal<any[]>([]);

  constructor(private http: HttpClient) {}

  load() {
    this.http.get<any[]>('https://fakestoreapi.com/products')
      .subscribe(res => this.products.set(res));
  }

  getById(id: number) {
    return this.products().find(p => p.id == id);
  }
}