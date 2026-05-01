import { Component, inject, signal, computed, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';
import { Navbar } from '../../../../shared/navbar';

/* PrimeNG */
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { InputTextModule } from 'primeng/inputtext';
import { MessageService, ConfirmationService } from 'primeng/api';
import { User, UsersService } from '../../services/users';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Navbar,
    ButtonModule,
    DialogModule,
    ToastModule,
    ConfirmDialogModule,
    InputTextModule
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './users-page.html',
  styleUrls: ['./users-page.scss'],
  encapsulation: ViewEncapsulation.None   // ✅ يسمح للـ styles بالوصول لـ p-confirmDialog
})
export class UsersPage {

  usersService = inject(UsersService);
  message = inject(MessageService);
  confirm = inject(ConfirmationService);

  search = signal('');

  filteredUsers = computed(() => {
    const term = this.search().toLowerCase();
    return this.usersService.users().filter(u =>
      u.name.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term)
    );
  });

  visible = signal(false);
  isEdit = signal(false);

  form = signal<User>({
    id: 0,
    name: '',
    email: ''
  });

  openAdd() {
    this.isEdit.set(false);
    this.form.set({ id: Date.now(), name: '', email: '' });
    this.visible.set(true);
  }

  openEdit(user: User) {
    this.isEdit.set(true);
    this.form.set({ ...user });
    this.visible.set(true);
  }

  save() {
    if (!this.form().name || !this.form().email) return;

    if (this.isEdit()) {
      this.usersService.update(this.form());
      this.message.add({ severity: 'success', summary: 'Updated', detail: 'User updated' });
    } else {
      this.usersService.add(this.form());
      this.message.add({ severity: 'success', summary: 'Added', detail: 'User added' });
    }

    this.visible.set(false);
  }

  confirmDelete(user: User) {
    this.confirm.confirm({
      message: `Delete ${user.name}?`,
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.usersService.delete(user.id);
        this.message.add({ severity: 'warn', summary: 'Deleted', detail: 'User removed' });
      }
    });
  }
}