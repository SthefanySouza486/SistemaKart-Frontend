import { Component, inject, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular'; 
import { toast } from 'ngx-sonner'; 

import { AuthService } from '../../services/auth'; 

@Component({
  selector: 'app-login-form', 
  standalone: true, 
  imports: [
    CommonModule,
    FormsModule,         
    LucideAngularModule, 
  ],
  templateUrl: './login-form.html',
})
export class LoginFormComponent {
  @Output() switchToRegister = new EventEmitter<void>();

  public email = '';
  public senha = '';

  public authService = inject(AuthService);
  private router = inject(Router);

  public onSubmit() {
    if (!this.email || !this.senha) {
      toast.error('Preencha todos os campos');
      return;
    }

    const success: boolean = this.authService.login(this.email, this.senha);
    if (success) {
      toast.success('Login realizado com sucesso!');
      setTimeout(() => {
        this.router.navigate(['/dashboard']);
      }, 500);
    } else {
      toast.error('Email ou senha incorretos');
    }
  }

  public onSwitch() {
    this.switchToRegister.emit();
  }
}