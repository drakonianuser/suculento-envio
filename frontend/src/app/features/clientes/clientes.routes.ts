import { Routes } from '@angular/router';

export const clientesRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/lista/clientes-lista.component').then(
        (m) => m.ClientesListaComponent,
      ),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/formulario/clientes-formulario.component').then(
        (m) => m.ClientesFormularioComponent,
      ),
  },
  {
    path: ':id/editar',
    loadComponent: () =>
      import('./pages/formulario/clientes-formulario.component').then(
        (m) => m.ClientesFormularioComponent,
      ),
  },
];
