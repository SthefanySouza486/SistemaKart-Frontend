import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { User, UserType } from '../models/user.model';

@Injectable({
  providedIn: 'root', 
})
export class AuthService {
  private router = inject(Router);
  
  public user = signal<User | null>(null);

  constructor() {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.user.set(JSON.parse(storedUser));
    }
  }

  register(nome: string, email: string, senha: string, telefone: string, tipo: UserType): boolean {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const existingUser = users.find((u: any) => u.email === email);

    if (existingUser) {
      return false; 
    }

    const newUser = {
      id: Date.now().toString(),
      nome,
      email,
      telefone,
      tipo,
      senha, 
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    return true;
  }

  login(email: string, senha: string): boolean {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find((u: any) => u.email === email && u.senha === senha);

    if (foundUser) {
      const { senha: _, ...userWithoutPassword } = foundUser;

      this.user.set(userWithoutPassword);

      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      return true;
    }

    return false;
  }

  logout = () => {
    this.user.set(null);
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  };
}