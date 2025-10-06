import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  // Redireciona para login por padrão
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Páginas fora do layout
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register').then(m => m.Register),
  },

  // Páginas dentro do layout (protegidas)
  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard').then(m => m.Dashboard),
        canActivate: [authGuard]
      },
      {
        path: 'portfolio',
        loadComponent: () =>
          import('./pages/portfolio/portfolio').then(m => m.Portfolio),
        canActivate: [authGuard]
      },
      {
        path: 'skills',
        loadComponent: () =>
          import('./pages/skills/skills').then(m => m.Skills),
        canActivate: [authGuard]
      },
      {
        path: 'projects',
        loadComponent: () =>
          import('./pages/projects/projects').then(m => m.Projects),
        canActivate: [authGuard]
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./pages/settings/settings').then(m => m.Settings),
        canActivate: [authGuard]
      },
    ],
  },

  // Rota coringa (404)
  { path: '**', redirectTo: 'dashboard' }
];
