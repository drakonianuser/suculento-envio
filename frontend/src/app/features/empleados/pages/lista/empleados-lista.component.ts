import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { EmpleadoService } from '../../../../core/services/empleado.service';
import type { Empleado } from '../../../../shared/models/empleado.model';

type FiltroEstado = 'TODOS' | 'ACTIVO' | 'INACTIVO';

@Component({
  selector: 'app-empleados-lista',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <div class="container-fluid py-4">

      <!-- Encabezado -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="h3 mb-0">Empleados</h1>
          <p class="text-muted small mb-0">Gestión de usuarios del sistema</p>
        </div>
        <a routerLink="nuevo" class="btn btn-primary">
          + Nuevo empleado
        </a>
      </div>

      <!-- Error -->
      @if (error()) {
        <div class="alert alert-danger d-flex justify-content-between align-items-center" role="alert">
          <span>{{ error() }}</span>
          <button type="button" class="btn btn-sm btn-outline-danger" (click)="cargar()">
            Reintentar
          </button>
        </div>
      }

      <div class="card shadow-sm">
        <!-- Filtros -->
        <div class="card-header bg-white py-3">
          <div class="row g-2 align-items-center">
            <div class="col-md-6">
              <input
                type="search"
                class="form-control"
                placeholder="Buscar por nombre, usuario, cargo..."
                [value]="filtro()"
                (input)="filtro.set($any($event.target).value)"
                aria-label="Buscar empleados"
              />
            </div>
            <div class="col-md-auto">
              <div class="btn-group btn-group-sm" role="group" aria-label="Filtrar por estado">
                @for (opcion of filtrosEstado; track opcion.valor) {
                  <button
                    type="button"
                    class="btn"
                    [class.btn-primary]="filtroEstado() === opcion.valor"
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

        <!-- Tabla -->
        <div class="card-body p-0">
          @if (cargando()) {
            <div class="d-flex justify-content-center py-5" role="status" aria-live="polite">
              <div class="spinner-border text-primary">
                <span class="visually-hidden">Cargando empleados...</span>
              </div>
            </div>
          } @else {
            <div class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th scope="col">Empleado</th>
                    <th scope="col">Usuario</th>
                    <th scope="col">Cargo</th>
                    <th scope="col">Perfil</th>
                    <th scope="col">Documento</th>
                    <th scope="col">Teléfono</th>
                    <th scope="col">Contratación</th>
                    <th scope="col">Estado</th>
                    <th scope="col" class="text-end">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  @for (emp of empleadosFiltrados(); track emp.idEmpleado) {
                    <tr>
                      <td>
                        <div class="fw-semibold">
                          {{ emp.nombre }}
                          @if (emp.segundoNombre) { {{ emp.segundoNombre }} }
                          {{ emp.apellido }}
                          @if (emp.segundoApellido) { {{ emp.segundoApellido }} }
                        </div>
                        @if (emp.correo) {
                          <small class="text-muted">{{ emp.correo }}</small>
                        }
                      </td>
                      <td><code>{{ emp.usuario }}</code></td>
                      <td>{{ emp.nombreCargo }}</td>
                      <td>{{ emp.nombrePerfil }}</td>
                      <td>
                        <span class="badge bg-light text-dark border me-1">
                          {{ emp.abreviaturaDocumento }}
                        </span>
                        {{ emp.numeroDocumento }}
                      </td>
                      <td>{{ emp.telefono }}</td>
                      <td>{{ emp.fechaContratacion }}</td>
                      <td>
                        <span
                          class="badge"
                          [class.bg-success]="emp.estado === 'ACTIVO'"
                          [class.bg-secondary]="emp.estado === 'INACTIVO'"
                        >
                          {{ emp.estado }}
                        </span>
                      </td>
                      <td class="text-end">
                        <div class="btn-group btn-group-sm">
                          <button
                            type="button"
                            class="btn btn-outline-primary"
                            (click)="editar(emp.idEmpleado!)"
                            [attr.aria-label]="'Editar a ' + emp.nombre + ' ' + emp.apellido"
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            class="btn"
                            [class.btn-outline-danger]="emp.estado === 'ACTIVO'"
                            [class.btn-outline-success]="emp.estado === 'INACTIVO'"
                            (click)="toggleEstado(emp)"
                            [attr.aria-label]="(emp.estado === 'ACTIVO' ? 'Desactivar a ' : 'Activar a ') + emp.nombre + ' ' + emp.apellido"
                          >
                            {{ emp.estado === 'ACTIVO' ? 'Desactivar' : 'Activar' }}
                          </button>
                        </div>
                      </td>
                    </tr>
                  } @empty {
                    <tr>
                      <td colspan="9" class="text-center py-5 text-muted">
                        No se encontraron empleados
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
        </div>

        <!-- Footer -->
        @if (!cargando() && empleados().length > 0) {
          <div class="card-footer text-muted small">
            Mostrando {{ empleadosFiltrados().length }} de {{ empleados().length }} empleados
          </div>
        }
      </div>
    </div>
  `,
})
export class EmpleadosListaComponent implements OnInit {
  private readonly service = inject(EmpleadoService);
  private readonly router = inject(Router);

  readonly empleados = signal<Empleado[]>([]);
  readonly cargando = signal(true);
  readonly error = signal<string | null>(null);
  readonly filtro = signal('');
  readonly filtroEstado = signal<FiltroEstado>('TODOS');

  readonly filtrosEstado: { valor: FiltroEstado; etiqueta: string }[] = [
    { valor: 'TODOS', etiqueta: 'Todos' },
    { valor: 'ACTIVO', etiqueta: 'Activos' },
    { valor: 'INACTIVO', etiqueta: 'Inactivos' },
  ];

  readonly empleadosFiltrados = computed(() => {
    const texto = this.filtro().toLowerCase().trim();
    const estado = this.filtroEstado();

    return this.empleados().filter(e => {
      const matchEstado = estado === 'TODOS' || e.estado === estado;
      if (!texto) return matchEstado;

      const matchTexto =
        e.nombre.toLowerCase().includes(texto) ||
        e.apellido.toLowerCase().includes(texto) ||
        e.usuario.toLowerCase().includes(texto) ||
        (e.nombreCargo ?? '').toLowerCase().includes(texto) ||
        (e.nombrePerfil ?? '').toLowerCase().includes(texto);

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
      next: data => {
        this.empleados.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('Error al cargar los empleados. Intenta nuevamente.');
        this.cargando.set(false);
      },
    });
  }

  editar(id: number): void {
    this.router.navigate(['/empleados', id, 'editar']);
  }

  toggleEstado(emp: Empleado): void {
    const nuevoEstado: 'ACTIVO' | 'INACTIVO' =
      emp.estado === 'ACTIVO' ? 'INACTIVO' : 'ACTIVO';
    const accion = nuevoEstado === 'ACTIVO' ? 'activar' : 'desactivar';

    if (!confirm(`¿Deseas ${accion} a ${emp.nombre} ${emp.apellido}?`)) return;

    this.service.cambiarEstado(emp.idEmpleado!, nuevoEstado).subscribe({
      next: () => {
        this.empleados.update(lista =>
          lista.map(e =>
            e.idEmpleado === emp.idEmpleado ? { ...e, estado: nuevoEstado } : e,
          ),
        );
      },
      error: () => this.error.set('Error al cambiar el estado del empleado.'),
    });
  }
}
