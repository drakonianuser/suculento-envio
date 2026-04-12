import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VentaService } from '../../../../core/services/venta.service';
import { AuthService } from '../../../../core/services/auth.service';
import type { Venta } from '../../../../shared/models/venta.model';

@Component({
  selector: 'app-ventas-lista',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, DecimalPipe],
  template: `
    <div class="container-fluid py-4">

      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="h3 mb-0">Ventas</h1>
          <p class="text-muted small mb-0">Historial de ventas registradas</p>
        </div>
        @if (authService.canCreate('/ventas/nuevo')) {
          <a routerLink="nuevo" class="btn btn-success">+ Nueva venta</a>
        }
      </div>

      @if (error()) {
        <div class="alert alert-danger d-flex justify-content-between align-items-center" role="alert">
          <span>{{ error() }}</span>
          <button type="button" class="btn btn-sm btn-outline-danger" (click)="cargar()">Reintentar</button>
        </div>
      }

      <div class="card shadow-sm">
        <div class="card-header bg-white py-3">
          <div class="row g-2 align-items-center">
            <div class="col-md-5">
              <input
                type="search"
                class="form-control"
                placeholder="Buscar por cliente, empleado..."
                [value]="filtro()"
                (input)="filtro.set($any($event.target).value)"
                aria-label="Buscar ventas"
              />
            </div>
            <div class="col-md-auto">
              <select
                class="form-select form-select-sm"
                [value]="filtroEstado()"
                (change)="filtroEstado.set($any($event.target).value)"
                aria-label="Filtrar por estado"
              >
                <option value="">Todos los estados</option>
                <option value="PENDIENTE">Pendiente</option>
                <option value="COMPLETADA">Completada</option>
                <option value="CANCELADA">Cancelada</option>
              </select>
            </div>
          </div>
        </div>

        <div class="card-body p-0">
          @if (cargando()) {
            <div class="d-flex justify-content-center py-5" role="status" aria-live="polite">
              <div class="spinner-border text-success">
                <span class="visually-hidden">Cargando ventas...</span>
              </div>
            </div>
          } @else {
            <div class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Fecha</th>
                    <th scope="col">Cliente</th>
                    <th scope="col">Empleado</th>
                    <th scope="col">Método pago</th>
                    <th scope="col">Total</th>
                    <th scope="col">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  @for (venta of ventasFiltradas(); track venta.idVenta) {
                    <tr>
                      <td class="text-muted small">#{{ venta.idVenta }}</td>
                      <td>{{ venta.fechaVenta }}</td>
                      <td class="fw-semibold">{{ venta.nombreCliente }}</td>
                      <td class="text-muted">{{ venta.nombreEmpleado }}</td>
                      <td>{{ venta.metodoPago }}</td>
                      <td class="fw-semibold text-success">\${{ venta.total | number:'1.2-2' }}</td>
                      <td>
                        <span class="badge"
                          [class.bg-warning]="venta.estado === 'PENDIENTE'"
                          [class.bg-success]="venta.estado === 'COMPLETADA'"
                          [class.bg-danger]="venta.estado === 'CANCELADA'"
                          [class.text-dark]="venta.estado === 'PENDIENTE'"
                        >
                          {{ venta.estado }}
                        </span>
                      </td>
                    </tr>
                  } @empty {
                    <tr>
                      <td colspan="7" class="text-center py-5 text-muted">No se encontraron ventas</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
        </div>

        @if (!cargando() && ventas().length > 0) {
          <div class="card-footer text-muted small d-flex justify-content-between">
            <span>Mostrando {{ ventasFiltradas().length }} de {{ ventas().length }} ventas</span>
            <span class="fw-semibold">
              Total filtrado: \${{ totalFiltrado() | number:'1.2-2' }}
            </span>
          </div>
        }
      </div>
    </div>
  `,
})
export class VentasListaComponent implements OnInit {
  private readonly service = inject(VentaService);
  protected readonly authService = inject(AuthService);

  readonly ventas = signal<Venta[]>([]);
  readonly cargando = signal(true);
  readonly error = signal<string | null>(null);
  readonly filtro = signal('');
  readonly filtroEstado = signal('');

  readonly ventasFiltradas = computed(() => {
    const texto = this.filtro().toLowerCase().trim();
    const estado = this.filtroEstado();
    return this.ventas().filter((v) => {
      const matchEstado = !estado || v.estado === estado;
      if (!texto) return matchEstado;
      const matchTexto =
        (v.nombreCliente ?? '').toLowerCase().includes(texto) ||
        (v.nombreEmpleado ?? '').toLowerCase().includes(texto);
      return matchEstado && matchTexto;
    });
  });

  readonly totalFiltrado = computed(() =>
    this.ventasFiltradas().reduce((sum, v) => sum + Number(v.total), 0),
  );

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.service.getAll().subscribe({
      next: (data) => {
        this.ventas.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('Error al cargar las ventas. Intenta nuevamente.');
        this.cargando.set(false);
      },
    });
  }
}
