import { Routes } from '@angular/router';

export const proveedoresRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/lista/proveedores-lista.component').then(
        (m) => m.ProveedoresListaComponent,
      ),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/formulario/proveedores-formulario.component').then(
        (m) => m.ProveedoresFormularioComponent,
      ),
  },
  {
    path: ':id/editar',
    loadComponent: () =>
      import('./pages/formulario/proveedores-formulario.component').then(
        (m) => m.ProveedoresFormularioComponent,
      ),
  },
];
