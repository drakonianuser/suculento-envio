import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forbidden',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center">
      <div class="text-center">
        <h1 class="display-1 fw-bold text-danger">403</h1>
        <p class="h5 text-muted mb-4">No tienes permiso para acceder a esta sección</p>
        <a routerLink="/dashboard" class="btn btn-success">Volver al inicio</a>
      </div>
    </div>
  `,
})
export class ForbiddenComponent {}
