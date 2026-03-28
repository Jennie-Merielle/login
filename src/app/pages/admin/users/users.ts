import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import Swal from 'sweetalert2';
import { AuthService } from '../../../services/auth.service';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class Users implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  searchTerm = '';

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.users = this.auth.getUsers();
    this.filteredUsers = [...this.users];
  }

  searchUsers(): void {
    const term = this.searchTerm.toLowerCase().trim();

    this.filteredUsers = this.users.filter(user =>
      user.username.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.role.toLowerCase().includes(term)
    );
  }

  deleteUser(email: string): void {
    const currentUser = this.auth.getCurrentUser();

    if (currentUser?.email === email) {
      Swal.fire('Error', 'You cannot delete your own account.', 'error');
      return;
    }

    Swal.fire({
      title: 'Delete User?',
      text: 'This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      confirmButtonColor: '#d33'
    }).then(result => {
      if (result.isConfirmed) {
        this.auth.deleteUser(email);
        this.loadUsers();
        this.searchUsers();
        Swal.fire('Deleted!', 'User has been removed.', 'success');
      }
    });
  }

  changeRole(email: string, newRole: 'admin' | 'user'): void {
    this.auth.updateUserRole(email, newRole);
    this.loadUsers();
    this.searchUsers();
    Swal.fire('Success', 'User role updated.', 'success');
  }
}