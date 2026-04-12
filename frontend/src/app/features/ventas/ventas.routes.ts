import { Routes } from '@angular/router';

export const ventasRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/lista/ventas-lista.component').then(
        (m) => m.VentasListaComponent,
      ),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/formulario/ventas-formulario.component').then(
        (m) => m.VentasFormularioComponent,
      ),
  },
];
