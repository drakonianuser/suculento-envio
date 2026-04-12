import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { forkJoin } from 'rxjs';
import { EmpleadoService } from '../../../../core/services/empleado.service';
import { CatalogoService } from '../../../../core/services/catalogo.service';
import type { Cargo, Perfil, TipoDocumento } from '../../../../shared/models/catalogo.model';

@Component({
  selector: 'app-empleados-formulario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container py-4" style="max-width: 860px;">

      <!-- Encabezado -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="h3 mb-0">
            {{ modoEdicion() ? 'Editar empleado' : 'Nuevo empleado' }}
          </h1>
          <p class="text-muted small mb-0">
            {{ modoEdicion() ? 'Actualiza los datos del empleado' : 'Completa los campos para registrar un nuevo empleado' }}
          </p>
        </div>
        <a routerLink="/empleados" class="btn btn-outline-secondary btn-sm">
          &larr; Volver
        </a>
      </div>

      <!-- Error general -->
      @if (error()) {
        <div class="alert alert-danger" role="alert">{{ error() }}</div>
      }

      <!-- Spinner de carga -->
      @if (cargando()) {
        <div class="d-flex justify-content-center py-5" role="status" aria-live="polite">
          <div class="spinner-border text-primary">
            <span class="visually-hidden">Cargando...</span>
          </div>
        </div>
      } @else {
        <form [formGroup]="form" (ngSubmit)="guardar()" novalidate>

          <!-- Datos personales -->
          <div class="card shadow-sm mb-4">
            <div class="card-header bg-white fw-semibold">Datos personales</div>
            <div class="card-body">
              <div class="row g-3">

                <div class="col-md-6">
                  <label for="nombre" class="form-label">
                    Nombre <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    id="nombre"
                    type="text"
                    class="form-control"
                    formControlName="nombre"
                    [class.is-invalid]="campoInvalido('nombre')"
                    autocomplete="given-name"
                  />
                  @if (campoInvalido('nombre')) {
                    <div class="invalid-feedback">El nombre es requerido.</div>
                  }
                </div>

                <div class="col-md-6">
                  <label for="segundoNombre" class="form-label">Segundo nombre</label>
                  <input
                    id="segundoNombre"
                    type="text"
                    class="form-control"
                    formControlName="segundoNombre"
                    autocomplete="additional-name"
                  />
                </div>

                <div class="col-md-6">
                  <label for="apellido" class="form-label">
                    Apellido <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    id="apellido"
                    type="text"
                    class="form-control"
                    formControlName="apellido"
                    [class.is-invalid]="campoInvalido('apellido')"
                    autocomplete="family-name"
                  />
                  @if (campoInvalido('apellido')) {
                    <div class="invalid-feedback">El apellido es requerido.</div>
                  }
                </div>

                <div class="col-md-6">
                  <label for="segundoApellido" class="form-label">Segundo apellido</label>
                  <input
                    id="segundoApellido"
                    type="text"
                    class="form-control"
                    formControlName="segundoApellido"
                    autocomplete="family-name"
                  />
                </div>

              </div>
            </div>
          </div>

          <!-- Documento de identidad -->
          <div class="card shadow-sm mb-4">
            <div class="card-header bg-white fw-semibold">Documento de identidad</div>
            <div class="card-body">
              <div class="row g-3">

                <div class="col-md-6">
                  <label for="idDocumento" class="form-label">
                    Tipo de documento <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <select
                    id="idDocumento"
                    class="form-select"
                    formControlName="idDocumento"
                    [class.is-invalid]="campoInvalido('idDocumento')"
                  >
                    <option [value]="0" disabled>Seleccionar tipo...</option>
                    @for (tipo of tiposDocumento(); track tipo.idDocumentoIdentidad) {
                      <option [value]="tipo.idDocumentoIdentidad">
                        {{ tipo.nombre }} ({{ tipo.abreviatura }})
                      </option>
                    }
                  </select>
                  @if (campoInvalido('idDocumento')) {
                    <div class="invalid-feedback">Selecciona un tipo de documento.</div>
                  }
                </div>

                <div class="col-md-6">
                  <label for="numeroDocumento" class="form-label">
                    Número de documento <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    id="numeroDocumento"
                    type="text"
                    class="form-control"
                    formControlName="numeroDocumento"
                    [class.is-invalid]="campoInvalido('numeroDocumento')"
                  />
                  @if (campoInvalido('numeroDocumento')) {
                    <div class="invalid-feedback">El número de documento es requerido.</div>
                  }
                </div>

              </div>
            </div>
          </div>

          <!-- Contacto -->
          <div class="card shadow-sm mb-4">
            <div class="card-header bg-white fw-semibold">Contacto</div>
            <div class="card-body">
              <div class="row g-3">

                <div class="col-md-6">
                  <label for="telefono" class="form-label">
                    Teléfono <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    id="telefono"
                    type="tel"
                    class="form-control"
                    formControlName="telefono"
                    [class.is-invalid]="campoInvalido('telefono')"
                    autocomplete="tel"
                  />
                  @if (campoInvalido('telefono')) {
                    <div class="invalid-feedback">El teléfono es requerido.</div>
                  }
                </div>

                <div class="col-md-6">
                  <label for="correo" class="form-label">Correo electrónico</label>
                  <input
                    id="correo"
                    type="email"
                    class="form-control"
                    formControlName="correo"
                    [class.is-invalid]="campoInvalido('correo')"
                    autocomplete="email"
                  />
                  @if (campoInvalido('correo')) {
                    <div class="invalid-feedback">Ingresa un correo válido.</div>
                  }
                </div>

              </div>
            </div>
          </div>

          <!-- Cargo y perfil -->
          <div class="card shadow-sm mb-4">
            <div class="card-header bg-white fw-semibold">Rol en la empresa</div>
            <div class="card-body">
              <div class="row g-3">

                <div class="col-md-4">
                  <label for="idCargo" class="form-label">
                    Cargo <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <select
                    id="idCargo"
                    class="form-select"
                    formControlName="idCargo"
                    [class.is-invalid]="campoInvalido('idCargo')"
                  >
                    <option [value]="0" disabled>Seleccionar cargo...</option>
                    @for (cargo of cargos(); track cargo.idCargo) {
                      <option [value]="cargo.idCargo">{{ cargo.nombreCargo }}</option>
                    }
                  </select>
                  @if (campoInvalido('idCargo')) {
                    <div class="invalid-feedback">Selecciona un cargo.</div>
                  }
                </div>

                <div class="col-md-4">
                  <label for="idPerfil" class="form-label">
                    Perfil de acceso <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <select
                    id="idPerfil"
                    class="form-select"
                    formControlName="idPerfil"
                    [class.is-invalid]="campoInvalido('idPerfil')"
                  >
                    <option [value]="0" disabled>Seleccionar perfil...</option>
                    @for (perfil of perfiles(); track perfil.idPerfil) {
                      <option [value]="perfil.idPerfil">{{ perfil.nombrePerfil }}</option>
                    }
                  </select>
                  @if (campoInvalido('idPerfil')) {
                    <div class="invalid-feedback">Selecciona un perfil.</div>
                  }
                </div>

                <div class="col-md-4">
                  <label for="fechaContratacion" class="form-label">
                    Fecha de contratación <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    id="fechaContratacion"
                    type="date"
                    class="form-control"
                    formControlName="fechaContratacion"
                    [class.is-invalid]="campoInvalido('fechaContratacion')"
                  />
                  @if (campoInvalido('fechaContratacion')) {
                    <div class="invalid-feedback">La fecha de contratación es requerida.</div>
                  }
                </div>

              </div>
            </div>
          </div>

          <!-- Cuenta de acceso -->
          <div class="card shadow-sm mb-4">
            <div class="card-header bg-white fw-semibold">Cuenta de acceso</div>
            <div class="card-body">
              <div class="row g-3">

                <div class="col-md-6">
                  <label for="usuario" class="form-label">
                    Usuario <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    id="usuario"
                    type="text"
                    class="form-control"
                    formControlName="usuario"
                    [class.is-invalid]="campoInvalido('usuario')"
                    autocomplete="username"
                  />
                  @if (modoEdicion()) {
                    <div class="form-text">El usuario no puede modificarse.</div>
                  }
                  @if (campoInvalido('usuario')) {
                    <div class="invalid-feedback">El usuario es requerido (mínimo 4 caracteres).</div>
                  }
                </div>

                <div class="col-md-6">
                  <label for="password" class="form-label">
                    Contraseña
                    @if (!modoEdicion()) {
                      <span aria-hidden="true" class="text-danger">*</span>
                    }
                  </label>
                  <input
                    id="password"
                    type="password"
                    class="form-control"
                    formControlName="password"
                    [class.is-invalid]="campoInvalido('password')"
                    autocomplete="new-password"
                  />
                  @if (modoEdicion()) {
                    <div class="form-text">Déjala vacía para no cambiarla.</div>
                  }
                  @if (campoInvalido('password')) {
                    <div class="invalid-feedback">
                      {{ modoEdicion() ? 'Mínimo 6 caracteres.' : 'La contraseña es requerida (mínimo 6 caracteres).' }}
                    </div>
                  }
                </div>

              </div>
            </div>
          </div>

          <!-- Botones -->
          <div class="d-flex gap-2 justify-content-end">
            <a routerLink="/empleados" class="btn btn-outline-secondary">Cancelar</a>
            <button
              type="submit"
              class="btn btn-primary"
              [disabled]="guardando()"
              [attr.aria-busy]="guardando()"
            >
              @if (guardando()) {
                <span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
                Guardando...
              } @else {
                {{ modoEdicion() ? 'Actualizar empleado' : 'Crear empleado' }}
              }
            </button>
          </div>

        </form>
      }

    </div>
  `,
})
export class EmpleadosFormularioComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly empleadoService = inject(EmpleadoService);
  private readonly catalogoService = inject(CatalogoService);

  readonly idEmpleado = signal<number | null>(null);
  readonly modoEdicion = computed(() => this.idEmpleado() !== null);
  readonly cargando = signal(true);
  readonly guardando = signal(false);
  readonly error = signal<string | null>(null);

  readonly tiposDocumento = signal<TipoDocumento[]>([]);
  readonly cargos = signal<Cargo[]>([]);
  readonly perfiles = signal<Perfil[]>([]);

  readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    segundoNombre: ['', Validators.maxLength(100)],
    apellido: ['', [Validators.required, Validators.maxLength(100)]],
    segundoApellido: ['', Validators.maxLength(100)],
    usuario: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(50)]],
    password: ['', [Validators.minLength(6), Validators.maxLength(100)]],
    idCargo: [0, [Validators.required, Validators.min(1)]],
    idPerfil: [0, [Validators.required, Validators.min(1)]],
    correo: ['', Validators.email],
    telefono: ['', [Validators.required, Validators.maxLength(20)]],
    idDocumento: [0, [Validators.required, Validators.min(1)]],
    numeroDocumento: ['', [Validators.required, Validators.maxLength(20)]],
    fechaContratacion: ['', Validators.required],
  });

  ngOnInit(): void {
    const rawId = this.route.snapshot.paramMap.get('id');

    if (rawId) {
      this.idEmpleado.set(Number(rawId));
      this.form.controls.usuario.disable();
    } else {
      this.form.controls.password.addValidators(Validators.required);
      this.form.controls.password.updateValueAndValidity();
    }

    this.cargarCatalogos();
  }

  campoInvalido(campo: keyof typeof this.form.controls): boolean {
    const ctrl = this.form.controls[campo];
    return ctrl.invalid && ctrl.touched;
  }

  private cargarCatalogos(): void {
    forkJoin({
      tiposDocumento: this.catalogoService.getTiposDocumento(),
      cargos: this.catalogoService.getCargos(),
      perfiles: this.catalogoService.getPerfiles(),
    }).subscribe({
      next: ({ tiposDocumento, cargos, perfiles }) => {
        this.tiposDocumento.set(tiposDocumento);
        this.cargos.set(cargos);
        this.perfiles.set(perfiles);

        if (this.modoEdicion()) {
          this.cargarEmpleado();
        } else {
          this.cargando.set(false);
        }
      },
      error: () => {
        this.error.set('Error al cargar los datos del formulario.');
        this.cargando.set(false);
      },
    });
  }

  private cargarEmpleado(): void {
    this.empleadoService.getById(this.idEmpleado()!).subscribe({
      next: emp => {
        this.form.patchValue({
          nombre: emp.nombre,
          segundoNombre: emp.segundoNombre ?? '',
          apellido: emp.apellido,
          segundoApellido: emp.segundoApellido ?? '',
          usuario: emp.usuario,
          idCargo: emp.idCargo,
          idPerfil: emp.idPerfil,
          correo: emp.correo ?? '',
          telefono: emp.telefono,
          idDocumento: emp.idDocumento,
          numeroDocumento: emp.numeroDocumento,
          fechaContratacion: emp.fechaContratacion,
        });
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se encontró el empleado.');
        this.cargando.set(false);
      },
    });
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.guardando.set(true);
    this.error.set(null);

    const val = this.form.getRawValue();

    if (this.modoEdicion()) {
      const payload = {
        usuario: val.usuario,
        nombre: val.nombre,
        segundoNombre: val.segundoNombre || undefined,
        apellido: val.apellido,
        segundoApellido: val.segundoApellido || undefined,
        idCargo: Number(val.idCargo),
        idPerfil: Number(val.idPerfil),
        correo: val.correo || undefined,
        telefono: val.telefono,
        idDocumento: Number(val.idDocumento),
        numeroDocumento: val.numeroDocumento,
        fechaContratacion: val.fechaContratacion,
      };

      this.empleadoService.update(this.idEmpleado()!, payload).subscribe({
        next: () => this.router.navigate(['/empleados']),
        error: () => {
          this.error.set('Error al actualizar el empleado.');
          this.guardando.set(false);
        },
      });
    } else {
      const payload = {
        usuario: val.usuario,
        password: val.password,
        nombre: val.nombre,
        segundoNombre: val.segundoNombre || undefined,
        apellido: val.apellido,
        segundoApellido: val.segundoApellido || undefined,
        idCargo: Number(val.idCargo),
        idPerfil: Number(val.idPerfil),
        correo: val.correo || undefined,
        telefono: val.telefono,
        idDocumento: Number(val.idDocumento),
        numeroDocumento: val.numeroDocumento,
        fechaContratacion: val.fechaContratacion,
      };

      this.empleadoService.create(payload).subscribe({
        next: () => this.router.navigate(['/empleados']),
        error: () => {
          this.error.set('Error al crear el empleado.');
          this.guardando.set(false);
        },
      });
    }
  }
}
