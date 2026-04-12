import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { rbacGuard } from './core/guards/rbac.guard';

export const routes: Routes = [
  // Pública
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login.component').then((m) => m.LoginComponent),
  },

  // Autenticadas (con layout shell)
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./layout/shell/shell.component').then((m) => m.ShellComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then(
            (m) => m.DashboardComponent,
          ),
      },

      {
        path: 'empleados',
        canActivate: [rbacGuard],
        data: { ruta: '/empleados' },
        loadChildren: () =>
          import('./features/empleados/empleados.routes').then(
            (m) => m.empleadosRoutes,
          ),
      },

      {
        path: 'plantas',
        canActivate: [rbacGuard],
        data: { ruta: '/inventario/plantas' },
        loadChildren: () =>
          import('./features/plantas/plantas.routes').then(
            (m) => m.plantasRoutes,
          ),
      },

      {
        path: 'clientes',
        canActivate: [rbacGuard],
        data: { ruta: '/clientes' },
        loadChildren: () =>
          import('./features/clientes/clientes.routes').then(
            (m) => m.clientesRoutes,
          ),
      },

      {
        path: 'proveedores',
        canActivate: [rbacGuard],
        data: { ruta: '/proveedores' },
        loadChildren: () =>
          import('./features/proveedores/proveedores.routes').then(
            (m) => m.proveedoresRoutes,
          ),
      },

      {
        path: 'ventas',
        canActivate: [rbacGuard],
        data: { ruta: '/ventas' },
        loadChildren: () =>
          import('./features/ventas/ventas.routes').then(
            (m) => m.ventasRoutes,
          ),
      },
    ],
  },

  // Acceso denegado
  {
    path: '403',
    loadComponent: () =>
      import('./shared/components/forbidden/forbidden.component').then(
        (m) => m.ForbiddenComponent,
      ),
  },

  // 404
  {
    path: '**',
    loadComponent: () =>
      import('./shared/components/not-found/not-found.component').then(
        (m) => m.NotFoundComponent,
      ),
  },
];
