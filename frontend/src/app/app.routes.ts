import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dashboard } from './pages/dashboard/dashboard';
import { authGuard } from './guards/auth-guard'; // <-- 1. Importou o segurança

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  // 2. Colocou o segurança na porta do Dashboard
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] }
];
