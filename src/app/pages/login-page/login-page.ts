import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Importa os dois componentes que criamos
import { LoginFormComponent } from '../../components/login-form/login-form';
import { RegisterFormComponent } from '../../components/register-form/register-form';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    CommonModule,
    LoginFormComponent,    
    RegisterFormComponent, 
  ],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css'
})
export class LoginPageComponent {
  public showRegister = false;
  
  public logoPath = 'assets/293fb0b63c3b3414d1ca85b17696d332468428d7.png';
  public backgroundPath = 'assets/d0b153d995416cf8c3793db27814a4fa20fa633a.png';

  public onSwitchToRegister() {
    this.showRegister = true;
  }

  public onSwitchToLogin() {
    this.showRegister = false;
  }
}