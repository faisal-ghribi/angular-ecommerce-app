import { authGuard } from './core/guards/auth.guard';

export const routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' as const },

  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/pages/login-page').then(m => m.LoginPage)
  },

  {
    path: 'products',
    loadComponent: () =>
      import('./features/products/pages/products-page').then(m => m.ProductsPage)
  },

  {
    path: 'cart',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/products/pages/cart-page').then(m => m.CartPage)
  },
  {
  path: 'products/:id',
  loadComponent: () =>
    import('./features/products/pages/product-details').then(m => m.ProductDetails)
  },
  {
  path: 'users',
  loadComponent: () =>
    import('./features/users/pages/users-page/users-page').then(m => m.UsersPage)
  }
];