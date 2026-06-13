import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const ROUTES: Routes = [
  { path: '', redirectTo: 'stations', pathMatch: 'full' },
  { path: 'login',    loadComponent: () => import('./screens/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./screens/register/register.component').then(m => m.RegisterComponent) },
  { path: 'stations', canActivate: [authGuard], loadComponent: () => import('./screens/stations/stations.component').then(m => m.StationsComponent) },
  { path: 'bookings', canActivate: [authGuard], loadComponent: () => import('./screens/bookings/bookings.component').then(m => m.BookingsComponent) },
  { path: '**', redirectTo: 'stations' }
];
