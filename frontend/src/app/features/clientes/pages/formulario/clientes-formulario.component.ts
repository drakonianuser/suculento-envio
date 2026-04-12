import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClienteService } from '../../../../core/services/cliente.service';
import { CatalogoService } from '../../../../core/services/catalogo.service';
import type { TipoDocumento } from '../../../../shared/models/catalogo.model';

@Component({
  selector: 'app-clientes-formulario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid py-4" style="max-width: 720px;">
      <div class="d-flex align-items-center gap-3 mb-4">
        <a routerLink="/clientes" class="btn btn-outline-secondary btn-sm">← Volver</a>
        <h1 class="h3 mb-0">{{ modoEdicion() ? 'Editar cliente' : 'Nuevo cliente' }}</h1>
      </div>

      @if (error()) {
        <div class="alert alert-danger" role="alert">{{ error() }}</div>
      }

      <form [formGroup]="form" (ngSubmit)="guardar()" novalidate>

        <div class="card shadow-sm mb-3">
          <div class="card-header bg-white fw-semibold">Datos personales</div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-6">
                <label for="nombre" class="form-label">Primer nombre <span class="text-danger">*</span></label>
                <input id="nombre" type="text" class="form-control"
                  [class.is-invalid]="invalid('nombre')" formControlName="nombre" />
                @if (invalid('nombre')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-6">
                <label for="segundoNombre" class="form-label">Segundo nombre</label>
                <input id="segundoNombre" type="text" class="form-control" formControlName="segundoNombre" />
              </div>
              <div class="col-md-6">
                <label for="apellido" class="form-label">Primer apellido <span class="text-danger">*</span></label>
                <input id="apellido" type="text" class="form-control"
                  [class.is-invalid]="invalid('apellido')" formControlName="apellido" />
                @if (invalid('apellido')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-6">
                <label for="segundoApellido" class="form-label">Segundo apellido</label>
                <input id="segundoApellido" type="text" class="form-control" formControlName="segundoApellido" />
              </div>
            </div>
          </div>
        </div>

        <div class="card shadow-sm mb-3">
          <div class="card-header bg-white fw-semibold">Documento e identificación</div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-4">
                <label for="idDocumento" class="form-label">Tipo de documento <span class="text-danger">*</span></label>
                <select id="idDocumento" class="form-select"
                  [class.is-invalid]="invalid('idDocumento')" formControlName="idDocumento">
                  <option [ngValue]="null">Seleccionar...</option>
                  @for (d of documentos(); track d.idDocumentoIdentidad) {
                    <option [ngValue]="d.idDocumentoIdentidad">{{ d.nombre }} ({{ d.abreviatura }})</option>
                  }
                </select>
                @if (invalid('idDocumento')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-8">
                <label for="numeroDocumento" class="form-label">Número de documento <span class="text-danger">*</span></label>
                <input id="numeroDocumento" type="text" class="form-control"
                  [class.is-invalid]="invalid('numeroDocumento')" formControlName="numeroDocumento" />
                @if (invalid('numeroDocumento')) { <div class="invalid-feedback">Requerido</div> }
              </div>
            </div>
          </div>
        </div>

        <div class="card shadow-sm mb-4">
          <div class="card-header bg-white fw-semibold">Contacto</div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-6">
                <label for="telefonoContacto" class="form-label">Teléfono <span class="text-danger">*</span></label>
                <input id="telefonoContacto" type="tel" class="form-control"
                  [class.is-invalid]="invalid('telefonoContacto')" formControlName="telefonoContacto" />
                @if (invalid('telefonoContacto')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-6">
                <label for="correo" class="form-label">Correo</label>
                <input id="correo" type="email" class="form-control"
                  [class.is-invalid]="invalid('correo')" formControlName="correo" />
                @if (invalid('correo')) { <div class="invalid-feedback">Correo inválido</div> }
              </div>
              <div class="col-12">
                <label for="direccion" class="form-label">Dirección <span class="text-danger">*</span></label>
                <input id="direccion" type="text" class="form-control"
                  [class.is-invalid]="invalid('direccion')" formControlName="direccion" />
                @if (invalid('direccion')) { <div class="invalid-feedback">Requerido</div> }
              </div>
            </div>
          </div>
        </div>

        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-success" [disabled]="cargando()">
            @if (cargando()) {
              <span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
            }
            {{ modoEdicion() ? 'Guardar cambios' : 'Crear cliente' }}
          </button>
          <a routerLink="/clientes" class="btn btn-outline-secondary">Cancelar</a>
        </div>

      </form>
    </div>
  `,
})
export class ClientesFormularioComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(ClienteService);
  private readonly catalogoService = inject(CatalogoService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly modoEdicion = signal(false);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  readonly documentos = signal<TipoDocumento[]>([]);

  private clienteId: number | null = null;

  readonly form = this.fb.nonNullable.group({
    nombre:           ['', Validators.required],
    segundoNombre:    [''],
    apellido:         ['', Validators.required],
    segundoApellido:  [''],
    idDocumento:      [null as number | null, Validators.required],
    numeroDocumento:  ['', Validators.required],
    direccion:        ['', Validators.required],
    telefonoContacto: ['', Validators.required],
    correo:           ['', Validators.email],
  });

  ngOnInit(): void {
    this.catalogoService.getTiposDocumento().subscribe({
      next: (data) => this.documentos.set(data),
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.modoEdicion.set(true);
      this.clienteId = Number(id);
      this.cargando.set(true);
      this.service.getById(this.clienteId).subscribe({
        next: (c) => {
          this.form.patchValue({
            nombre:           c.nombre,
            segundoNombre:    c.segundoNombre ?? '',
            apellido:         c.apellido,
            segundoApellido:  c.segundoApellido ?? '',
            idDocumento:      c.idDocumento,
            numeroDocumento:  c.numeroDocumento,
            direccion:        c.direccion,
            telefonoContacto: c.telefonoContacto,
            correo:           c.correo ?? '',
          });
          this.cargando.set(false);
        },
        error: () => {
          this.error.set('No se pudo cargar el cliente.');
          this.cargando.set(false);
        },
      });
    }
  }

  invalid(campo: string): boolean {
    const c = this.form.get(campo);
    return !!(c?.invalid && c?.touched);
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.error.set(null);

    const val = this.form.getRawValue();
    const body = {
      nombre:           val.nombre,
      segundoNombre:    val.segundoNombre || undefined,
      apellido:         val.apellido,
      segundoApellido:  val.segundoApellido || undefined,
      idDocumento:      val.idDocumento!,
      numeroDocumento:  val.numeroDocumento,
      direccion:        val.direccion,
      telefonoContacto: val.telefonoContacto,
      correo:           val.correo || undefined,
    };

    const op = this.modoEdicion()
      ? this.service.update(this.clienteId!, body as any)
      : this.service.create(body as any);

    op.subscribe({
      next: () => this.router.navigate(['/clientes']),
      error: (err) => {
        this.error.set(err?.error?.message ?? 'Error al guardar el cliente.');
        this.cargando.set(false);
      },
    });
  }
}
