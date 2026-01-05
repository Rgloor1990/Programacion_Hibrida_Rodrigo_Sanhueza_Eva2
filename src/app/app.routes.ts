import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    loadComponent: () =>
      import('./paginas/inicio/inicio.page').then(m => m.InicioPage),
  },
  {
    path: 'gestion-citas',
    loadComponent: () =>
      import('./paginas/gestion/gestion-citas.page').then(m => m.GestionCitasPage),
  },
  {
    path: 'configuracion',
    loadComponent: () =>
      import('./paginas/configuracion/configuracion.page').then(m => m.ConfiguracionPage),
  },
];