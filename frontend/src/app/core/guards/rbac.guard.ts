import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const rbacGuard: CanActivateFn = (_route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const ruta: string | undefined = _route.data['ruta'];

  if (!ruta) return true;

  if (authService.canRead(ruta)) return true;

  return router.createUrlTree(['/403']);
};
