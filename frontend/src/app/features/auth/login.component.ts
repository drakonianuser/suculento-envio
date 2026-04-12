import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div class="card shadow-sm" style="width: 100%; max-width: 400px;">
        <div class="card-body p-4">

          <div class="text-center mb-4">
            <h1 class="h4 fw-bold text-success mb-1">Suculento Envio</h1>
            <p class="text-muted small mb-0">Ingresa tus credenciales</p>
          </div>

          @if (error()) {
            <div class="alert alert-danger py-2" role="alert">
              {{ error() }}
            </div>
          }

          <form [formGroup]="form" (ngSubmit)="submit()" novalidate>

            <div class="mb-3">
              <label for="usuario" class="form-label fw-semibold">Usuario</label>
              <input
                id="usuario"
                type="text"
                class="form-control"
                [class.is-invalid]="campoInvalido('usuario')"
                formControlName="usuario"
                autocomplete="username"
                placeholder="Tu usuario"
              />
              @if (campoInvalido('usuario')) {
                <div class="invalid-feedback">El usuario es requerido</div>
              }
            </div>

            <div class="mb-4">
              <label for="password" class="form-label fw-semibold">Contraseña</label>
              <input
                id="password"
                type="password"
                class="form-control"
                [class.is-invalid]="campoInvalido('password')"
                formControlName="password"
                autocomplete="current-password"
                placeholder="Tu contraseña"
              />
              @if (campoInvalido('password')) {
                <div class="invalid-feedback">La contraseña es requerida</div>
              }
            </div>

            <button
              type="submit"
              class="btn btn-success w-100"
              [disabled]="cargando()"
            >
              @if (cargando()) {
                <span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                <span class="visually-hidden">Iniciando sesión...</span>
                Ingresando...
              } @else {
                Ingresar
              }
            </button>

          </form>
        </div>
      </div>
    </div>
  `,
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);

  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    usuario:  ['', Validators.required],
    password: ['', Validators.required],
  });

  campoInvalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!(control?.invalid && control?.touched);
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.error.set(null);

    try {
      await this.authService.login(this.form.getRawValue());
    } catch (err: any) {
      const msg = err?.error?.message ?? 'Error al iniciar sesión';
      this.error.set(msg);
    } finally {
      this.cargando.set(false);
    }
  }
}
