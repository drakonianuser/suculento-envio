import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormBuilder, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { VentaService } from '../../../../core/services/venta.service';
import { ClienteService } from '../../../../core/services/cliente.service';
import { PlantaService } from '../../../../core/services/planta.service';
import { AuthService } from '../../../../core/services/auth.service';
import type { Cliente } from '../../../../shared/models/cliente.model';
import type { Planta } from '../../../../shared/models/planta.model';

@Component({
  selector: 'app-ventas-formulario',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink, DecimalPipe],
  template: `
    <div class="container-fluid py-4" style="max-width: 900px;">
      <div class="d-flex align-items-center gap-3 mb-4">
        <a routerLink="/ventas" class="btn btn-outline-secondary btn-sm">← Volver</a>
        <h1 class="h3 mb-0">Nueva venta</h1>
      </div>

      @if (error()) {
        <div class="alert alert-danger" role="alert">{{ error() }}</div>
      }

      <form [formGroup]="form" (ngSubmit)="guardar()" novalidate>

        <!-- Cabecera de venta -->
        <div class="card shadow-sm mb-3">
          <div class="card-header bg-white fw-semibold">Datos de la venta</div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-5">
                <label for="idCliente" class="form-label">Cliente <span class="text-danger">*</span></label>
                <select id="idCliente" class="form-select"
                  [class.is-invalid]="invalid('idCliente')" formControlName="idCliente">
                  <option [ngValue]="null">Seleccionar cliente...</option>
                  @for (c of clientes(); track c.idCliente) {
                    <option [ngValue]="c.idCliente">
                      {{ c.nombre }} {{ c.apellido }} — {{ c.abreviaturaDocumento }} {{ c.numeroDocumento }}
                    </option>
                  }
                </select>
                @if (invalid('idCliente')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-4">
                <label for="fechaVenta" class="form-label">Fecha <span class="text-danger">*</span></label>
                <input id="fechaVenta" type="date" class="form-control"
                  [class.is-invalid]="invalid('fechaVenta')" formControlName="fechaVenta" />
                @if (invalid('fechaVenta')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-3">
                <label for="metodoPago" class="form-label">Método de pago <span class="text-danger">*</span></label>
                <select id="metodoPago" class="form-select"
                  [class.is-invalid]="invalid('metodoPago')" formControlName="metodoPago">
                  <option value="">Seleccionar...</option>
                  <option value="EFECTIVO">Efectivo</option>
                  <option value="TARJETA">Tarjeta</option>
                  <option value="TRANSFERENCIA">Transferencia</option>
                  <option value="NEQUI">Nequi</option>
                  <option value="DAVIPLATA">Daviplata</option>
                </select>
                @if (invalid('metodoPago')) { <div class="invalid-feedback">Requerido</div> }
              </div>
            </div>
          </div>
        </div>

        <!-- Líneas de detalle -->
        <div class="card shadow-sm mb-3">
          <div class="card-header bg-white d-flex justify-content-between align-items-center">
            <span class="fw-semibold">Productos</span>
            <button type="button" class="btn btn-sm btn-outline-success" (click)="agregarLinea()">
              + Agregar producto
            </button>
          </div>
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th scope="col">Planta</th>
                    <th scope="col" style="width:100px">Cantidad</th>
                    <th scope="col" style="width:130px">Precio unit.</th>
                    <th scope="col" style="width:130px">Subtotal</th>
                    <th scope="col" style="width:50px"></th>
                  </tr>
                </thead>
                <tbody formArrayName="detalles">
                  @for (linea of detalles.controls; track $index; let i = $index) {
                    <tr [formGroupName]="i">
                      <td>
                        <select class="form-select form-select-sm"
                          [class.is-invalid]="invalidLinea(i, 'idPlanta')"
                          formControlName="idPlanta"
                          (change)="onPlantaChange(i)"
                        >
                          <option [ngValue]="null">Seleccionar planta...</option>
                          @for (p of plantas(); track p.idPlanta) {
                            <option [ngValue]="p.idPlanta">
                              {{ p.nombreComun }} (stock: {{ p.stock }})
                            </option>
                          }
                        </select>
                      </td>
                      <td>
                        <input type="number" min="1" class="form-control form-control-sm"
                          [class.is-invalid]="invalidLinea(i, 'cantidad')"
                          formControlName="cantidad"
                          (input)="recalcularSubtotal(i)" />
                      </td>
                      <td>
                        <div class="input-group input-group-sm">
                          <span class="input-group-text">$</span>
                          <input type="number" min="0" step="0.01" class="form-control"
                            formControlName="precioUnitario"
                            (input)="recalcularSubtotal(i)" />
                        </div>
                      </td>
                      <td class="fw-semibold text-success">
                        \${{ subtotalLinea(i) | number:'1.2-2' }}
                      </td>
                      <td>
                        @if (detalles.length > 1) {
                          <button type="button" class="btn btn-sm btn-outline-danger"
                            (click)="eliminarLinea(i)"
                            aria-label="Eliminar línea"
                          >✕</button>
                        }
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
          <div class="card-footer bg-white text-end">
            <span class="text-muted me-3">Total:</span>
            <span class="h5 fw-bold text-success">\${{ totalVenta() | number:'1.2-2' }}</span>
          </div>
        </div>

        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-success" [disabled]="cargando()">
            @if (cargando()) {
              <span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
            }
            Registrar venta
          </button>
          <a routerLink="/ventas" class="btn btn-outline-secondary">Cancelar</a>
        </div>

      </form>
    </div>
  `,
})
export class VentasFormularioComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly ventaService = inject(VentaService);
  private readonly clienteService = inject(ClienteService);
  private readonly plantaService = inject(PlantaService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly clientes = signal<Cliente[]>([]);
  readonly plantas = signal<Planta[]>([]);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    idCliente:  [null as number | null, Validators.required],
    fechaVenta: [new Date().toISOString().slice(0, 10), Validators.required],
    metodoPago: ['', Validators.required],
    detalles: this.fb.array([this.crearLineaControl()]),
  });

  get detalles(): FormArray {
    return this.form.get('detalles') as FormArray;
  }

  readonly totalVenta = computed(() => {
    // recalcula cada vez que haya cambios en el formulario — usando un signal auxiliar
    return this._lineas().reduce((sum, l) => sum + (l.subtotal ?? 0), 0);
  });

  private readonly _lineas = signal<{ subtotal: number }[]>([{ subtotal: 0 }]);

  private crearLineaControl() {
    return this.fb.nonNullable.group({
      idPlanta:       [null as number | null, Validators.required],
      cantidad:       [1, [Validators.required, Validators.min(1)]],
      precioUnitario: [0, [Validators.required, Validators.min(0.01)]],
      subtotal:       [0],
    });
  }

  ngOnInit(): void {
    forkJoin({
      clientes: this.clienteService.getAll(),
      plantas:  this.plantaService.getAll(),
    }).subscribe({
      next: ({ clientes, plantas }) => {
        this.clientes.set(clientes);
        this.plantas.set(plantas);
      },
    });
    this.sincronizarLineas();
  }

  agregarLinea(): void {
    this.detalles.push(this.crearLineaControl());
    this.sincronizarLineas();
  }

  eliminarLinea(i: number): void {
    this.detalles.removeAt(i);
    this.sincronizarLineas();
  }

  onPlantaChange(i: number): void {
    const grupo = this.detalles.at(i);
    const idPlanta: number | null = grupo.get('idPlanta')!.value;
    if (!idPlanta) return;
    const planta = this.plantas().find((p) => p.idPlanta === idPlanta);
    if (planta) {
      grupo.patchValue({ precioUnitario: planta.precio });
      this.recalcularSubtotal(i);
    }
  }

  recalcularSubtotal(i: number): void {
    const grupo = this.detalles.at(i);
    const cantidad: number = grupo.get('cantidad')!.value ?? 0;
    const precio: number = grupo.get('precioUnitario')!.value ?? 0;
    grupo.patchValue({ subtotal: +(cantidad * precio).toFixed(2) }, { emitEvent: false });
    this.sincronizarLineas();
  }

  subtotalLinea(i: number): number {
    return this.detalles.at(i).get('subtotal')!.value ?? 0;
  }

  invalid(campo: string): boolean {
    const c = this.form.get(campo);
    return !!(c?.invalid && c?.touched);
  }

  invalidLinea(i: number, campo: string): boolean {
    const c = this.detalles.at(i).get(campo);
    return !!(c?.invalid && c?.touched);
  }

  private sincronizarLineas(): void {
    const lineas = this.detalles.controls.map((g) => ({
      subtotal: g.get('subtotal')!.value ?? 0,
    }));
    this._lineas.set(lineas);
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.error.set(null);

    const val = this.form.getRawValue();
    const payload = {
      idCliente:  val.idCliente!,
      idEmpleado: this.authService.currentUser()!.sub,
      fechaVenta: val.fechaVenta,
      metodoPago: val.metodoPago,
      estado:     'PENDIENTE',
      total:      this.totalVenta(),
      detalles:   val.detalles.map((d) => ({
        idPlanta:       d.idPlanta!,
        cantidad:       d.cantidad,
        precioUnitario: d.precioUnitario,
        subtotal:       d.subtotal,
      })),
    };

    this.ventaService.create(payload).subscribe({
      next: () => this.router.navigate(['/ventas']),
      error: (err) => {
        this.error.set(err?.error?.message ?? 'Error al registrar la venta.');
        this.cargando.set(false);
      },
    });
  }
}
