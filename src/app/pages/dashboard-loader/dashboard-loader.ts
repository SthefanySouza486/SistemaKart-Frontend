import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

import { ClientDashboardComponent } from '../../components/client-dashboard/client-dashboard';
import { EmployeeDashboardComponent } from '../../components/employee-dashboard/employee-dashboard';

@Component({
  selector: 'app-dashboard-loader',
  standalone: true,
  imports: [CommonModule, ClientDashboardComponent, EmployeeDashboardComponent],
  template: `
    @if (authService.user()?.tipo === 'cliente') {
      <app-client-dashboard />
    } @else {
      <app-employee-dashboard />
    }
  `
})
export class DashboardLoaderComponent {
  public authService = inject(AuthService);
}