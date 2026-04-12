import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-topbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="bg-white border-bottom px-4 py-2 d-flex align-items-center justify-content-between">
      <span class="text-muted small">Sistema de Gestión</span>

      <div class="d-flex align-items-center gap-3">
        @if (user()) {
          <span class="text-muted small">
            {{ user()!.nombre }} {{ user()!.apellido }}
            <span class="badge bg-success-subtle text-success ms-1">{{ user()!.nombrePerfil }}</span>
          </span>
        }
        <button
          class="btn btn-outline-secondary btn-sm"
          (click)="logout()"
          type="button"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  `,
})
export class TopbarComponent {
  private readonly authService = inject(AuthService);

  readonly user = this.authService.currentUser;

  logout(): void {
    this.authService.logout();
  }
}
