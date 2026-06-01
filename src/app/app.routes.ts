import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/dashboard/dashboard.component').then((m) => m.Dashboard),
  },
  {
    path: 'equipment/:id/history',
    loadComponent: () =>
      import('./components/status-history/status-history.component').then((m) => m.StatusHistory),
  },
  { path: '**', redirectTo: '' },
];
