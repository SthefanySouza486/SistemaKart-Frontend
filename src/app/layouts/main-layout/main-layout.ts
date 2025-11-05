import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // Importa o <router-outlet>
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    LucideAngularModule
  ],
  templateUrl: './main-layout.html',
})
export class MainLayoutComponent {
  public authService = inject(AuthService);

  public logoPath = 'assets/293fb0b63c3b3414d1ca85b17696d332468428d7.png';

  public user = this.authService.user;
}