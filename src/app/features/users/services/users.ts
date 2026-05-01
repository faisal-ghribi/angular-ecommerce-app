import { Injectable, signal, effect } from '@angular/core';

export interface User {
  id: number;
  name: string;
  email: string;
}

const STORAGE_KEY = 'users-data';

@Injectable({ providedIn: 'root' })
export class UsersService {

  users = signal<User[]>(this.load());

  constructor() {
    effect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.users()));
    });
  }

  private load(): User[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  add(user: User) {
    this.users.update(list => [...list, user]);
  }

  update(user: User) {
    this.users.update(list =>
      list.map(u => u.id === user.id ? user : u)
    );
  }

  delete(id: number) {
    this.users.update(list =>
      list.filter(u => u.id !== id)
    );
  }

  clear() {
    this.users.set([]);
  }
}