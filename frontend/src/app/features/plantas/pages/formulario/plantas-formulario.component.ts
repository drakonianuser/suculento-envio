import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { PlantaService } from '../../../../core/services/planta.service';
import { ProveedorService } from '../../../../core/services/proveedor.service';
import type { Proveedor } from '../../../../shared/models/proveedor.model';

@Component({
  selector: 'app-plantas-formulario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid py-4" style="max-width: 800px;">
      <div class="d-flex align-items-center gap-3 mb-4">
        <a routerLink="/plantas" class="btn btn-outline-secondary btn-sm">← Volver</a>
        <h1 class="h3 mb-0">{{ modoEdicion() ? 'Editar planta' : 'Nueva planta' }}</h1>
      </div>

      @if (error()) {
        <div class="alert alert-danger" role="alert">{{ error() }}</div>
      }

      <form [formGroup]="form" (ngSubmit)="guardar()" novalidate>

        <div class="card shadow-sm mb-3">
          <div class="card-header bg-white fw-semibold">Información general</div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-6">
                <label for="nombreComun" class="form-label">Nombre común <span class="text-danger">*</span></label>
                <input id="nombreComun" type="text" class="form-control"
                  [class.is-invalid]="invalid('nombreComun')"
                  formControlName="nombreComun" />
                @if (invalid('nombreComun')) {
                  <div class="invalid-feedback">Requerido</div>
                }
              </div>
              <div class="col-md-6">
                <label for="nombreCientifico" class="form-label">Nombre científico</label>
                <input id="nombreCientifico" type="text" class="form-control fst-italic"
                  formControlName="nombreCientifico" />
              </div>
              <div class="col-md-4">
                <label for="tipo" class="form-label">Tipo</label>
                <input id="tipo" type="text" class="form-control"
                  formControlName="tipo" placeholder="Ej: Suculenta, Cactus..." />
              </div>
              <div class="col-md-4">
                <label for="fechaIngreso" class="form-label">Fecha de ingreso <span class="text-danger">*</span></label>
                <input id="fechaIngreso" type="date" class="form-control"
                  [class.is-invalid]="invalid('fechaIngreso')"
                  formControlName="fechaIngreso" />
                @if (invalid('fechaIngreso')) {
                  <div class="invalid-feedback">Requerido</div>
                }
              </div>
              <div class="col-md-4">
                <label for="idProveedor" class="form-label">Proveedor</label>
                <select id="idProveedor" class="form-select" formControlName="idProveedor">
                  <option [ngValue]="null">Sin proveedor</option>
                  @for (p of proveedores(); track p.idProveedor) {
                    <option [ngValue]="p.idProveedor">{{ p.nombreEmpresa }}</option>
                  }
                </select>
              </div>
              <div class="col-12">
                <label for="descripcion" class="form-label">Descripción</label>
                <textarea id="descripcion" class="form-control" rows="2"
                  formControlName="descripcion"></textarea>
              </div>
              <div class="col-12">
                <label for="cuidados" class="form-label">Cuidados</label>
                <textarea id="cuidados" class="form-control" rows="2"
                  formControlName="cuidados"></textarea>
              </div>
            </div>
          </div>
        </div>

        <div class="card shadow-sm mb-4">
          <div class="card-header bg-white fw-semibold">Precio e inventario</div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-4">
                <label for="precio" class="form-label">Precio <span class="text-danger">*</span></label>
                <div class="input-group">
                  <span class="input-group-text">$</span>
                  <input id="precio" type="number" min="0" step="0.01" class="form-control"
                    [class.is-invalid]="invalid('precio')"
                    formControlName="precio" />
                </div>
                @if (invalid('precio')) {
                  <div class="invalid-feedback d-block">Requerido y mayor a 0</div>
                }
              </div>
              <div class="col-md-4">
                <label for="stock" class="form-label">Stock actual <span class="text-danger">*</span></label>
                <input id="stock" type="number" min="0" class="form-control"
                  [class.is-invalid]="invalid('stock')"
                  formControlName="stock" />
                @if (invalid('stock')) {
                  <div class="invalid-feedback">Requerido</div>
                }
              </div>
              <div class="col-md-4">
                <label for="stockMinimo" class="form-label">Stock mínimo</label>
                <input id="stockMinimo" type="number" min="0" class="form-control"
                  formControlName="stockMinimo" />
              </div>
            </div>
          </div>
        </div>

        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-success" [disabled]="cargando()">
            @if (cargando()) {
              <span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
            }
            {{ modoEdicion() ? 'Guardar cambios' : 'Crear planta' }}
          </button>
          <a routerLink="/plantas" class="btn btn-outline-secondary">Cancelar</a>
        </div>

      </form>
    </div>
  `,
})
export class PlantasFormularioComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(PlantaService);
  private readonly proveedorService = inject(ProveedorService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly modoEdicion = signal(false);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  readonly proveedores = signal<Proveedor[]>([]);

  private plantaId: number | null = null;

  readonly form = this.fb.nonNullable.group({
    nombreComun:      ['', Validators.required],
    nombreCientifico: [''],
    tipo:             [''],
    precio:           [0, [Validators.required, Validators.min(0.01)]],
    stock:            [0, [Validators.required, Validators.min(0)]],
    stockMinimo:      [0],
    descripcion:      [''],
    cuidados:         [''],
    fechaIngreso:     ['', Validators.required],
    idProveedor:      [null as number | null],
  });

  ngOnInit(): void {
    this.proveedorService.getAll().subscribe({
      next: (data) => this.proveedores.set(data),
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.modoEdicion.set(true);
      this.plantaId = Number(id);
      this.cargando.set(true);
      this.service.getById(this.plantaId).subscribe({
        next: (p) => {
          this.form.patchValue({
            nombreComun:      p.nombreComun,
            nombreCientifico: p.nombreCientifico ?? '',
            tipo:             p.tipo ?? '',
            precio:           p.precio,
            stock:            p.stock,
            stockMinimo:      p.stockMinimo,
            descripcion:      p.descripcion ?? '',
            cuidados:         p.cuidados ?? '',
            fechaIngreso:     p.fechaIngreso,
            idProveedor:      p.idProveedor ?? null,
          });
          this.cargando.set(false);
        },
        error: () => {
          this.error.set('No se pudo cargar la planta.');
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
      nombreComun:      val.nombreComun,
      nombreCientifico: val.nombreCientifico || undefined,
      tipo:             val.tipo || undefined,
      precio:           val.precio,
      stock:            val.stock,
      stockMinimo:      val.stockMinimo,
      descripcion:      val.descripcion || undefined,
      cuidados:         val.cuidados || undefined,
      fechaIngreso:     val.fechaIngreso,
      idProveedor:      val.idProveedor ?? undefined,
    };

    const op = this.modoEdicion()
      ? this.service.update(this.plantaId!, body)
      : this.service.create(body);

    op.subscribe({
      next: () => this.router.navigate(['/plantas']),
      error: (err) => {
        this.error.set(err?.error?.message ?? 'Error al guardar la planta.');
        this.cargando.set(false);
      },
    });
  }
}
