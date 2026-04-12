import { Routes } from '@angular/router';

export const plantasRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/lista/plantas-lista.component').then(
        (m) => m.PlantasListaComponent,
      ),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/formulario/plantas-formulario.component').then(
        (m) => m.PlantasFormularioComponent,
      ),
  },
  {
    path: ':id/editar',
    loadComponent: () =>
      import('./pages/formulario/plantas-formulario.component').then(
        (m) => m.PlantasFormularioComponent,
      ),
  },
];
