import { Component, inject, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { toast } from 'ngx-sonner';

import { AuthService } from '../../services/auth';
import { UserType } from '../../models/user.model'; 

@Component({
  selector: 'app-register-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule,
  ],
  templateUrl: './register-form.html',
})
export class RegisterFormComponent {
  @Output() switchToLogin = new EventEmitter<void>();

  public nome = '';
  public email = '';
  public senha = '';
  public telefone = ''; 

  public authService = inject(AuthService);

  public onSubmit() {
    if (!this.nome || !this.email || !this.senha || !this.telefone) {
      toast.error('Preencha todos os campos');
      return;
    }

    if (this.senha.length < 6) {
      toast.error('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    const success: boolean = this.authService.register(
      this.nome,
      this.email,
      this.senha,
      this.telefone,
      'cliente'
    );

    if (success) {
      toast.success('Cadastro realizado com sucesso! Faça login para continuar.');
      this.onSwitch(); 
    } else {
      toast.error('Este email já está cadastrado');
    }
  }

  public onSwitch() {
    this.switchToLogin.emit();
  }
}