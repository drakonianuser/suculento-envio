import { Routes } from '@angular/router';

export const empleadosRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/lista/empleados-lista.component').then(
        m => m.EmpleadosListaComponent,
      ),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/formulario/empleados-formulario.component').then(
        m => m.EmpleadosFormularioComponent,
      ),
  },
  {
    path: ':id/editar',
    loadComponent: () =>
      import('./pages/formulario/empleados-formulario.component').then(
        m => m.EmpleadosFormularioComponent,
      ),
  },
];
