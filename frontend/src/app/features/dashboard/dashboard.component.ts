import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { DashboardService, DashboardStats } from '../../core/services/dashboard.service';

interface KpiCard {
  label:    string;
  valor:    number;
  formato:  'numero' | 'moneda';
  icono:    string;
  color:    string;
  ruta:     string | null;
  link:     string | null;
  alerta?:  boolean;
}

@Component({
  selector: 'app-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DecimalPipe, RouterLink],
  template: `
    <div>
      <div class="mb-4">
        <h2 class="h4 fw-bold mb-1">
          Bienvenido, {{ user()?.nombre }} {{ user()?.apellido }}
        </h2>
        <p class="text-muted mb-0">
          {{ user()?.nombrePerfil }} · Resumen del sistema
        </p>
      </div>

      @if (cargando()) {
        <div class="d-flex justify-content-center py-5" role="status" aria-live="polite">
          <div class="spinner-border text-success">
            <span class="visually-hidden">Cargando estadísticas...</span>
          </div>
        </div>
      } @else if (error()) {
        <div class="alert alert-warning" role="alert">
          No se pudieron cargar las estadísticas. {{ error() }}
        </div>
      } @else {
        <div class="row g-3">
          @for (card of kpis(); track card.label) {
            <div class="col-sm-6 col-xl-4">
              <div
                class="card border-0 shadow-sm h-100"
                [class.border-danger]="card.alerta"
                [class.border-start]="card.alerta"
                [class.border-3]="card.alerta"
              >
                <div class="card-body d-flex align-items-center gap-3">
                  <div
                    class="rounded-3 p-3 fs-4"
                    [class]="'bg-' + card.color + '-subtle text-' + card.color"
                  >
                    <i class="bi {{ card.icono }}" aria-hidden="true"></i>
                  </div>
                  <div class="flex-grow-1">
                    <p class="text-muted small mb-1">{{ card.label }}</p>
                    <p class="h4 fw-bold mb-0" [class.text-danger]="card.alerta">
                      @if (card.formato === 'moneda') {
                        \${{ card.valor | number:'1.0-0' }}
                      } @else {
                        {{ card.valor | number }}
                      }
                    </p>
                    @if (card.alerta) {
                      <span class="badge bg-danger-subtle text-danger small">Atención</span>
                    }
                  </div>
                  @if (card.link) {
                    <a
                      [routerLink]="card.link"
                      class="btn btn-sm btn-outline-secondary"
                      [attr.aria-label]="'Ver ' + card.label"
                    >
                      Ver
                    </a>
                  }
                </div>
              </div>
            </div>
          }
        </div>

        <!-- Accesos rápidos -->
        <div class="mt-4">
          <h6 class="text-muted fw-semibold text-uppercase small mb-3">Accesos rápidos</h6>
          <div class="d-flex flex-wrap gap-2">
            @if (authService.canCreate('/ventas/nuevo')) {
              <a routerLink="/ventas/nuevo" class="btn btn-success">
                <i class="bi bi-cart-plus me-1" aria-hidden="true"></i>Nueva venta
              </a>
            }
            @if (authService.canCreate('/inventario/plantas/nuevo')) {
              <a routerLink="/plantas/nuevo" class="btn btn-outline-success">
                <i class="bi bi-flower1 me-1" aria-hidden="true"></i>Agregar planta
              </a>
            }
            @if (authService.canCreate('/clientes/nuevo')) {
              <a routerLink="/clientes/nuevo" class="btn btn-outline-secondary">
                <i class="bi bi-person-plus me-1" aria-hidden="true"></i>Nuevo cliente
              </a>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  protected readonly authService = inject(AuthService);
  private readonly dashboardService = inject(DashboardService);

  readonly user = this.authService.currentUser;
  readonly cargando = signal(true);
  readonly error = signal<string | null>(null);
  readonly kpis = signal<KpiCard[]>([]);

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe({
      next: (stats) => {
        this.kpis.set(this.buildKpis(stats));
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.message ?? 'Error de conexión');
        this.cargando.set(false);
      },
    });
  }

  private buildKpis(s: DashboardStats): KpiCard[] {
    const cards: KpiCard[] = [];

    if (this.authService.canRead('/inventario/plantas')) {
      cards.push({
        label:  'Total de plantas',
        valor:  s.totalPlantas,
        formato:'numero',
        icono:  'bi-flower1',
        color:  'success',
        ruta:   '/inventario/plantas',
        link:   '/plantas',
      });
      cards.push({
        label:   'Plantas con stock bajo',
        valor:   s.plantasStockBajo,
        formato: 'numero',
        icono:   'bi-exclamation-triangle',
        color:   s.plantasStockBajo > 0 ? 'danger' : 'success',
        ruta:    '/inventario/plantas',
        link:    '/plantas',
        alerta:  s.plantasStockBajo > 0,
      });
    }

    if (this.authService.canRead('/ventas')) {
      cards.push({
        label:  'Ventas este mes',
        valor:  s.ventasMes,
        formato:'numero',
        icono:  'bi-cart3',
        color:  'primary',
        ruta:   '/ventas',
        link:   '/ventas',
      });
      cards.push({
        label:  'Monto ventas (mes)',
        valor:  s.montoVentasMes,
        formato:'moneda',
        icono:  'bi-currency-dollar',
        color:  'success',
        ruta:   '/ventas',
        link:   '/ventas',
      });
    }

    if (this.authService.canRead('/clientes')) {
      cards.push({
        label:  'Clientes registrados',
        valor:  s.totalClientes,
        formato:'numero',
        icono:  'bi-people',
        color:  'info',
        ruta:   '/clientes',
        link:   '/clientes',
      });
    }

    if (this.authService.canRead('/proveedores')) {
      cards.push({
        label:  'Proveedores activos',
        valor:  s.totalProveedores,
        formato:'numero',
        icono:  'bi-truck',
        color:  'warning',
        ruta:   '/proveedores',
        link:   '/proveedores',
      });
    }

    return cards;
  }
}
