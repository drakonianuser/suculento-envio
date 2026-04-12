import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProveedorService } from '../../../../core/services/proveedor.service';
import { CatalogoService } from '../../../../core/services/catalogo.service';
import type { TipoDocumento } from '../../../../shared/models/catalogo.model';

@Component({
  selector: 'app-proveedores-formulario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid py-4" style="max-width: 720px;">
      <div class="d-flex align-items-center gap-3 mb-4">
        <a routerLink="/proveedores" class="btn btn-outline-secondary btn-sm">← Volver</a>
        <h1 class="h3 mb-0">{{ modoEdicion() ? 'Editar proveedor' : 'Nuevo proveedor' }}</h1>
      </div>

      @if (error()) {
        <div class="alert alert-danger" role="alert">{{ error() }}</div>
      }

      <form [formGroup]="form" (ngSubmit)="guardar()" novalidate>

        <div class="card shadow-sm mb-3">
          <div class="card-header bg-white fw-semibold">Datos de la empresa</div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-6">
                <label for="nombreEmpresa" class="form-label">Nombre de empresa <span class="text-danger">*</span></label>
                <input id="nombreEmpresa" type="text" class="form-control"
                  [class.is-invalid]="invalid('nombreEmpresa')" formControlName="nombreEmpresa" />
                @if (invalid('nombreEmpresa')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-6">
                <label for="nombreContacto" class="form-label">Persona de contacto</label>
                <input id="nombreContacto" type="text" class="form-control" formControlName="nombreContacto" />
              </div>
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
                <label for="telefono" class="form-label">Teléfono <span class="text-danger">*</span></label>
                <input id="telefono" type="tel" class="form-control"
                  [class.is-invalid]="invalid('telefono')" formControlName="telefono" />
                @if (invalid('telefono')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-6">
                <label for="correo" class="form-label">Correo</label>
                <input id="correo" type="email" class="form-control"
                  [class.is-invalid]="invalid('correo')" formControlName="correo" />
                @if (invalid('correo')) { <div class="invalid-feedback">Correo inválido</div> }
              </div>
              <div class="col-12">
                <label for="direccion" class="form-label">Dirección</label>
                <input id="direccion" type="text" class="form-control" formControlName="direccion" />
              </div>
            </div>
          </div>
        </div>

        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-success" [disabled]="cargando()">
            @if (cargando()) {
              <span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
            }
            {{ modoEdicion() ? 'Guardar cambios' : 'Crear proveedor' }}
          </button>
          <a routerLink="/proveedores" class="btn btn-outline-secondary">Cancelar</a>
        </div>

      </form>
    </div>
  `,
})
export class ProveedoresFormularioComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(ProveedorService);
  private readonly catalogoService = inject(CatalogoService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly modoEdicion = signal(false);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  readonly documentos = signal<TipoDocumento[]>([]);

  private proveedorId: number | null = null;

  readonly form = this.fb.nonNullable.group({
    nombreEmpresa:   ['', Validators.required],
    nombreContacto:  [''],
    idDocumento:     [null as number | null, Validators.required],
    numeroDocumento: ['', Validators.required],
    telefono:        ['', Validators.required],
    correo:          ['', Validators.email],
    direccion:       [''],
  });

  ngOnInit(): void {
    this.catalogoService.getTiposDocumento().subscribe({
      next: (data) => this.documentos.set(data),
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.modoEdicion.set(true);
      this.proveedorId = Number(id);
      this.cargando.set(true);
      this.service.getById(this.proveedorId).subscribe({
        next: (p) => {
          this.form.patchValue({
            nombreEmpresa:   p.nombreEmpresa,
            nombreContacto:  p.nombreContacto ?? '',
            idDocumento:     p.idDocumento,
            numeroDocumento: p.numeroDocumento,
            telefono:        p.telefono,
            correo:          p.correo ?? '',
            direccion:       p.direccion ?? '',
          });
          this.cargando.set(false);
        },
        error: () => {
          this.error.set('No se pudo cargar el proveedor.');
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
      nombreEmpresa:   val.nombreEmpresa,
      nombreContacto:  val.nombreContacto || undefined,
      idDocumento:     val.idDocumento!,
      numeroDocumento: val.numeroDocumento,
      telefono:        val.telefono,
      correo:          val.correo || undefined,
      direccion:       val.direccion || undefined,
    };

    const op = this.modoEdicion()
      ? this.service.update(this.proveedorId!, body as any)
      : this.service.create(body as any);

    op.subscribe({
      next: () => this.router.navigate(['/proveedores']),
      error: (err) => {
        this.error.set(err?.error?.message ?? 'Error al guardar el proveedor.');
        this.cargando.set(false);
      },
    });
  }
}
