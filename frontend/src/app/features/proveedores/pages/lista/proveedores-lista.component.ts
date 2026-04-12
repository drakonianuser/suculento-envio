import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProveedorService } from '../../../../core/services/proveedor.service';
import { AuthService } from '../../../../core/services/auth.service';
import type { Proveedor } from '../../../../shared/models/proveedor.model';

type FiltroEstado = 'TODOS' | 'ACTIVO' | 'INACTIVO';

@Component({
  selector: 'app-proveedores-lista',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <div class="container-fluid py-4">

      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="h3 mb-0">Proveedores</h1>
          <p class="text-muted small mb-0">Gestión de proveedores</p>
        </div>
        @if (authService.canCreate('/proveedores/nuevo')) {
          <a routerLink="nuevo" class="btn btn-success">+ Nuevo proveedor</a>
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
            <div class="col-md-6">
              <input
                type="search"
                class="form-control"
                placeholder="Buscar por empresa, contacto..."
                [value]="filtro()"
                (input)="filtro.set($any($event.target).value)"
                aria-label="Buscar proveedores"
              />
            </div>
            <div class="col-md-auto">
              <div class="btn-group btn-group-sm" role="group" aria-label="Filtrar por estado">
                @for (opcion of filtrosEstado; track opcion.valor) {
                  <button
                    type="button" class="btn"
                    [class.btn-success]="filtroEstado() === opcion.valor"
                    [class.btn-outline-secondary]="filtroEstado() !== opcion.valor"
                    (click)="filtroEstado.set(opcion.valor)"
                  >
                    {{ opcion.etiqueta }}
                  </button>
                }
              </div>
            </div>
          </div>
        </div>

        <div class="card-body p-0">
          @if (cargando()) {
            <div class="d-flex justify-content-center py-5" role="status" aria-live="polite">
              <div class="spinner-border text-success">
                <span class="visually-hidden">Cargando proveedores...</span>
              </div>
            </div>
          } @else {
            <div class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th scope="col">Empresa</th>
                    <th scope="col">Contacto</th>
                    <th scope="col">Documento</th>
                    <th scope="col">Teléfono</th>
                    <th scope="col">Correo</th>
                    <th scope="col">Estado</th>
                    @if (puedeEditar()) {
                      <th scope="col" class="text-end">Acciones</th>
                    }
                  </tr>
                </thead>
                <tbody>
                  @for (prov of proveedoresFiltrados(); track prov.idProveedor) {
                    <tr>
                      <td class="fw-semibold">{{ prov.nombreEmpresa }}</td>
                      <td>{{ prov.nombreContacto ?? '—' }}</td>
                      <td>
                        <span class="badge bg-light text-dark border me-1">{{ prov.abreviaturaDocumento }}</span>
                        {{ prov.numeroDocumento }}
                      </td>
                      <td>{{ prov.telefono }}</td>
                      <td class="text-muted small">{{ prov.correo ?? '—' }}</td>
                      <td>
                        <span class="badge"
                          [class.bg-success]="prov.estado === 'ACTIVO'"
                          [class.bg-secondary]="prov.estado === 'INACTIVO'"
                        >
                          {{ prov.estado }}
                        </span>
                      </td>
                      @if (puedeEditar()) {
                        <td class="text-end">
                          <div class="btn-group btn-group-sm">
                            @if (authService.canUpdate('/proveedores/nuevo')) {
                              <button type="button" class="btn btn-outline-primary"
                                (click)="editar(prov.idProveedor!)"
                                [attr.aria-label]="'Editar ' + prov.nombreEmpresa"
                              >Editar</button>
                              <button type="button" class="btn"
                                [class.btn-outline-danger]="prov.estado === 'ACTIVO'"
                                [class.btn-outline-success]="prov.estado === 'INACTIVO'"
                                (click)="toggleEstado(prov)"
                                [attr.aria-label]="(prov.estado === 'ACTIVO' ? 'Desactivar ' : 'Activar ') + prov.nombreEmpresa"
                              >
                                {{ prov.estado === 'ACTIVO' ? 'Desactivar' : 'Activar' }}
                              </button>
                            }
                          </div>
                        </td>
                      }
                    </tr>
                  } @empty {
                    <tr>
                      <td colspan="7" class="text-center py-5 text-muted">No se encontraron proveedores</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
        </div>

        @if (!cargando() && proveedores().length > 0) {
          <div class="card-footer text-muted small">
            Mostrando {{ proveedoresFiltrados().length }} de {{ proveedores().length }} proveedores
          </div>
        }
      </div>
    </div>
  `,
})
export class ProveedoresListaComponent implements OnInit {
  private readonly service = inject(ProveedorService);
  private readonly router = inject(Router);
  protected readonly authService = inject(AuthService);

  readonly proveedores = signal<Proveedor[]>([]);
  readonly cargando = signal(true);
  readonly error = signal<string | null>(null);
  readonly filtro = signal('');
  readonly filtroEstado = signal<FiltroEstado>('TODOS');

  readonly filtrosEstado: { valor: FiltroEstado; etiqueta: string }[] = [
    { valor: 'TODOS', etiqueta: 'Todos' },
    { valor: 'ACTIVO', etiqueta: 'Activos' },
    { valor: 'INACTIVO', etiqueta: 'Inactivos' },
  ];

  readonly puedeEditar = computed(() => this.authService.canUpdate('/proveedores/nuevo'));

  readonly proveedoresFiltrados = computed(() => {
    const texto = this.filtro().toLowerCase().trim();
    const estado = this.filtroEstado();
    return this.proveedores().filter((p) => {
      const matchEstado = estado === 'TODOS' || p.estado === estado;
      if (!texto) return matchEstado;
      const matchTexto =
        p.nombreEmpresa.toLowerCase().includes(texto) ||
        (p.nombreContacto ?? '').toLowerCase().includes(texto) ||
        p.numeroDocumento.toLowerCase().includes(texto);
      return matchEstado && matchTexto;
    });
  });

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.service.getAll().subscribe({
      next: (data) => {
        this.proveedores.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('Error al cargar los proveedores. Intenta nuevamente.');
        this.cargando.set(false);
      },
    });
  }

  editar(id: number): void {
    this.router.navigate(['/proveedores', id, 'editar']);
  }

  toggleEstado(prov: Proveedor): void {
    const nuevoEstado: 'ACTIVO' | 'INACTIVO' = prov.estado === 'ACTIVO' ? 'INACTIVO' : 'ACTIVO';
    const accion = nuevoEstado === 'ACTIVO' ? 'activar' : 'desactivar';
    if (!confirm(`¿Deseas ${accion} a "${prov.nombreEmpresa}"?`)) return;
    this.service.cambiarEstado(prov.idProveedor!, nuevoEstado).subscribe({
      next: () =>
        this.proveedores.update((lista) =>
          lista.map((p) => (p.idProveedor === prov.idProveedor ? { ...p, estado: nuevoEstado } : p)),
        ),
      error: () => this.error.set('Error al cambiar el estado del proveedor.'),
    });
  }
}
