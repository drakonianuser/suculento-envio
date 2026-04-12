import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { PlantaService } from '../../../../core/services/planta.service';
import { AuthService } from '../../../../core/services/auth.service';
import type { Planta } from '../../../../shared/models/planta.model';

@Component({
  selector: 'app-plantas-lista',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, DecimalPipe],
  template: `
    <div class="container-fluid py-4">

      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="h3 mb-0">Inventario de Plantas</h1>
          <p class="text-muted small mb-0">Gestión del catálogo de plantas</p>
        </div>
        @if (authService.canCreate('/inventario/plantas/nuevo')) {
          <a routerLink="nuevo" class="btn btn-success">+ Nueva planta</a>
        }
      </div>

      @if (error()) {
        <div class="alert alert-danger d-flex justify-content-between align-items-center" role="alert">
          <span>{{ error() }}</span>
          <button type="button" class="btn btn-sm btn-outline-danger" (click)="cargar()">
            Reintentar
          </button>
        </div>
      }

      <div class="card shadow-sm">
        <div class="card-header bg-white py-3">
          <div class="row g-2 align-items-center">
            <div class="col-md-6">
              <input
                type="search"
                class="form-control"
                placeholder="Buscar por nombre, tipo..."
                [value]="filtro()"
                (input)="filtro.set($any($event.target).value)"
                aria-label="Buscar plantas"
              />
            </div>
            <div class="col-md-auto">
              <div class="btn-group btn-group-sm" role="group" aria-label="Filtrar por stock">
                <button
                  type="button" class="btn"
                  [class.btn-success]="soloStockBajo()"
                  [class.btn-outline-secondary]="!soloStockBajo()"
                  (click)="toggleStockBajo()"
                >
                  Stock bajo
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="card-body p-0">
          @if (cargando()) {
            <div class="d-flex justify-content-center py-5" role="status" aria-live="polite">
              <div class="spinner-border text-success">
                <span class="visually-hidden">Cargando plantas...</span>
              </div>
            </div>
          } @else {
            <div class="table-responsive">
              <table class="table table-hover align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th scope="col">Nombre</th>
                    <th scope="col">Tipo</th>
                    <th scope="col">Precio</th>
                    <th scope="col">Stock</th>
                    <th scope="col">Mín.</th>
                    <th scope="col">Ingreso</th>
                    @if (puedeEditar()) {
                      <th scope="col" class="text-end">Acciones</th>
                    }
                  </tr>
                </thead>
                <tbody>
                  @for (planta of plantasFiltradas(); track planta.idPlanta) {
                    <tr [class.table-warning]="planta.stock <= planta.stockMinimo">
                      <td>
                        <div class="fw-semibold">{{ planta.nombreComun }}</div>
                        @if (planta.nombreCientifico) {
                          <small class="text-muted fst-italic">{{ planta.nombreCientifico }}</small>
                        }
                      </td>
                      <td>
                        @if (planta.tipo) {
                          <span class="badge bg-success-subtle text-success">{{ planta.tipo }}</span>
                        } @else {
                          <span class="text-muted">—</span>
                        }
                      </td>
                      <td class="fw-semibold">\${{ planta.precio | number:'1.2-2' }}</td>
                      <td>
                        <span
                          class="badge"
                          [class.bg-danger]="planta.stock <= planta.stockMinimo"
                          [class.bg-success]="planta.stock > planta.stockMinimo"
                        >
                          {{ planta.stock }}
                        </span>
                      </td>
                      <td class="text-muted">{{ planta.stockMinimo }}</td>
                      <td class="text-muted small">{{ planta.fechaIngreso }}</td>
                      @if (puedeEditar()) {
                        <td class="text-end">
                          <div class="btn-group btn-group-sm">
                            @if (authService.canUpdate('/inventario/plantas/nuevo')) {
                              <button
                                type="button"
                                class="btn btn-outline-primary"
                                (click)="editar(planta.idPlanta!)"
                                [attr.aria-label]="'Editar ' + planta.nombreComun"
                              >
                                Editar
                              </button>
                            }
                            @if (authService.canDelete('/inventario/plantas/nuevo')) {
                              <button
                                type="button"
                                class="btn btn-outline-danger"
                                (click)="eliminar(planta)"
                                [attr.aria-label]="'Eliminar ' + planta.nombreComun"
                              >
                                Eliminar
                              </button>
                            }
                          </div>
                        </td>
                      }
                    </tr>
                  } @empty {
                    <tr>
                      <td colspan="7" class="text-center py-5 text-muted">
                        No se encontraron plantas
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
        </div>

        @if (!cargando() && plantas().length > 0) {
          <div class="card-footer text-muted small">
            Mostrando {{ plantasFiltradas().length }} de {{ plantas().length }} plantas
          </div>
        }
      </div>
    </div>
  `,
})
export class PlantasListaComponent implements OnInit {
  private readonly service = inject(PlantaService);
  private readonly router = inject(Router);
  protected readonly authService = inject(AuthService);

  readonly plantas = signal<Planta[]>([]);
  readonly cargando = signal(true);
  readonly error = signal<string | null>(null);
  readonly filtro = signal('');
  readonly soloStockBajo = signal(false);

  readonly puedeEditar = computed(
    () =>
      this.authService.canUpdate('/inventario/plantas/nuevo') ||
      this.authService.canDelete('/inventario/plantas/nuevo'),
  );

  readonly plantasFiltradas = computed(() => {
    const texto = this.filtro().toLowerCase().trim();
    const stockBajo = this.soloStockBajo();
    return this.plantas().filter((p) => {
      const matchStock = !stockBajo || p.stock <= p.stockMinimo;
      if (!texto) return matchStock;
      const matchTexto =
        p.nombreComun.toLowerCase().includes(texto) ||
        (p.nombreCientifico ?? '').toLowerCase().includes(texto) ||
        (p.tipo ?? '').toLowerCase().includes(texto);
      return matchStock && matchTexto;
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
        this.plantas.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('Error al cargar el inventario. Intenta nuevamente.');
        this.cargando.set(false);
      },
    });
  }

  toggleStockBajo(): void {
    this.soloStockBajo.set(!this.soloStockBajo());
  }

  editar(id: number): void {
    this.router.navigate(['/plantas', id, 'editar']);
  }

  eliminar(planta: Planta): void {
    if (!confirm(`¿Eliminar "${planta.nombreComun}"? Esta acción no se puede deshacer.`)) return;
    this.service.delete(planta.idPlanta!).subscribe({
      next: () => this.plantas.update((lista) => lista.filter((p) => p.idPlanta !== planta.idPlanta)),
      error: () => this.error.set('Error al eliminar la planta.'),
    });
  }
}
