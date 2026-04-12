import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = async () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Si ya sabemos que está logueado, dejar pasar
  if (authService.isLoggedIn()) return true;

  // Intentar restaurar sesión desde la cookie (ej: recarga de página)
  await authService.restoreSession();

  if (authService.isLoggedIn()) return true;

  return router.createUrlTree(['/login']);
};
