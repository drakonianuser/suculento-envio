import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ClienteService } from '../../../../core/services/cliente.service';
import { AuthService } from '../../../../core/services/auth.service';
import type { Cliente } from '../../../../shared/models/cliente.model';

@Component({
  selector: 'app-clientes-lista',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <div class="container-fluid py-4">

      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="h3 mb-0">Clientes</h1>
          <p class="text-muted small mb-0">Gestión de clientes registrados</p>
        </div>
        @if (authService.canCreate('/clientes/nuevo')) {
          <a routerLink="nuevo" class="btn btn-success">+ Nuevo cliente</a>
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
          <input
            type="search"
            class="form-control"
            style="max-width: 360px;"
            placeholder="Buscar por nombre, documento..."
            [value]="filtro()"
            (input)="filtro.set($any($event.target).value)"
            aria-label="Buscar clientes"
          />
        </div>

        <div class="card-body p-0">
          @if (cargando()) {
            <div class="d-flex justify-content-center py-5" role="status" aria-live="polite">
              <div class="spinner-border text-success">
                <span class="visually-hidden">Cargando clientes...</span>
              </div>
            </div>
          } @else {
            <div class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th scope="col">Nombre</th>
                    <th scope="col">Documento</th>
                    <th scope="col">Dirección</th>
                    <th scope="col">Teléfono</th>
                    <th scope="col">Correo</th>
                    @if (authService.canUpdate('/clientes/nuevo')) {
                      <th scope="col" class="text-end">Acciones</th>
                    }
                  </tr>
                </thead>
                <tbody>
                  @for (cliente of clientesFiltrados(); track cliente.idCliente) {
                    <tr>
                      <td>
                        <div class="fw-semibold">
                          {{ cliente.nombre }}
                          @if (cliente.segundoNombre) { {{ cliente.segundoNombre }} }
                          {{ cliente.apellido }}
                          @if (cliente.segundoApellido) { {{ cliente.segundoApellido }} }
                        </div>
                      </td>
                      <td>
                        <span class="badge bg-light text-dark border me-1">
                          {{ cliente.abreviaturaDocumento }}
                        </span>
                        {{ cliente.numeroDocumento }}
                      </td>
                      <td class="text-muted small">{{ cliente.direccion }}</td>
                      <td>{{ cliente.telefonoContacto }}</td>
                      <td class="text-muted small">{{ cliente.correo ?? '—' }}</td>
                      @if (authService.canUpdate('/clientes/nuevo')) {
                        <td class="text-end">
                          <button
                            type="button"
                            class="btn btn-outline-primary btn-sm"
                            (click)="editar(cliente.idCliente!)"
                            [attr.aria-label]="'Editar a ' + cliente.nombre + ' ' + cliente.apellido"
                          >
                            Editar
                          </button>
                        </td>
                      }
                    </tr>
                  } @empty {
                    <tr>
                      <td colspan="6" class="text-center py-5 text-muted">
                        No se encontraron clientes
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
        </div>

        @if (!cargando() && clientes().length > 0) {
          <div class="card-footer text-muted small">
            Mostrando {{ clientesFiltrados().length }} de {{ clientes().length }} clientes
          </div>
        }
      </div>
    </div>
  `,
})
export class ClientesListaComponent implements OnInit {
  private readonly service = inject(ClienteService);
  private readonly router = inject(Router);
  protected readonly authService = inject(AuthService);

  readonly clientes = signal<Cliente[]>([]);
  readonly cargando = signal(true);
  readonly error = signal<string | null>(null);
  readonly filtro = signal('');

  readonly clientesFiltrados = computed(() => {
    const texto = this.filtro().toLowerCase().trim();
    if (!texto) return this.clientes();
    return this.clientes().filter(
      (c) =>
        c.nombre.toLowerCase().includes(texto) ||
        c.apellido.toLowerCase().includes(texto) ||
        c.numeroDocumento.toLowerCase().includes(texto) ||
        (c.correo ?? '').toLowerCase().includes(texto),
    );
  });

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.service.getAll().subscribe({
      next: (data) => {
        this.clientes.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('Error al cargar los clientes. Intenta nuevamente.');
        this.cargando.set(false);
      },
    });
  }

  editar(id: number): void {
    this.router.navigate(['/clientes', id, 'editar']);
  }
}
