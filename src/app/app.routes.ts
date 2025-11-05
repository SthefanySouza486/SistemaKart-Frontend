import { Routes } from '@angular/router';

import { authGuard, loginGuard } from './guards/auth.guard';

import { MainLayoutComponent } from './layouts/main-layout/main-layout';
import { LoginPageComponent } from './pages/login-page/login-page';
import { DashboardLoaderComponent } from './pages/dashboard-loader/dashboard-loader';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginPageComponent,
    canActivate: [loginGuard]
  },
  
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [

      {
        path: 'dashboard',
        component: DashboardLoaderComponent
      },

      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  { path: '**', redirectTo: 'login' }
];