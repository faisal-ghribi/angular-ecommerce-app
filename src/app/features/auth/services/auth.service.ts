import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private api = 'https://dummyjson.com/auth/login';

  token = signal<string | null>(localStorage.getItem('token'));

  constructor(private http: HttpClient) {}

  login(username: string, password: string) {
    return this.http.post<any>(this.api, { username, password });
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
    this.token.set(token);
  }

  logout() {
    localStorage.removeItem('token');
    this.token.set(null);
  }

  isLoggedIn() {
    return !!this.token();
  }
}