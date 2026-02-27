import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly users = [
    { email: 'admin@example.com', password: '123456' },
    { email: 'user@example.com', password: 'password' },
  ];

  public isLoggedIn = signal(false);
  public currentUser = signal<string | null>(null);

  login(email: string, password: string): boolean {
    const user = this.users.find(u => u.email === email && u.password === password);
    if (user) {
      this.isLoggedIn.set(true);
      this.currentUser.set(email);
      return true;
    }
    return false;
  }

  logout() {
    this.isLoggedIn.set(false);
    this.currentUser.set(null);
  }
}