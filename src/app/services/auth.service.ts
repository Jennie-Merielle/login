import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' // makes it globally available
})
export class AuthService {
  private user: string | null = null;

  // Dummy login function
  login(email: string, password: string): boolean {
    // For testing, accept one hardcoded user
    if (email === 'test@example.com' && password === '123456') {
      this.user = email;
      return true;
    }
    return false;
  }

  isLoggedIn(): boolean {
    return this.user !== null;
  }

  currentUser(): string {
    return this.user ?? '';
  }

  logout(): void {
    this.user = null;
  }
}