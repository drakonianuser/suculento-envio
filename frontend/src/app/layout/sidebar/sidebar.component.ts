import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  ruta: string | null; // null = siempre visible
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard',    icon: 'bi-speedometer2',  route: '/dashboard',   ruta: null },
  { label: 'Inventario',   icon: 'bi-flower1',       route: '/plantas',     ruta: '/inventario/plantas' },
  { label: 'Ventas',       icon: 'bi-cart3',         route: '/ventas',      ruta: '/ventas' },
  { label: 'Clientes',     icon: 'bi-people',        route: '/clientes',    ruta: '/clientes' },
  { label: 'Proveedores',  icon: 'bi-truck',         route: '/proveedores', ruta: '/proveedores' },
  { label: 'Empleados',    icon: 'bi-person-badge',  route: '/empleados',   ruta: '/empleados' },
];

@Component({
  selector: 'app-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav
      class="d-flex flex-column bg-success text-white"
      style="width: 220px; min-width: 220px;"
      aria-label="Navegación principal"
    >
      <div class="px-3 py-4 border-bottom border-success-subtle">
        <span class="fw-bold fs-5">🌿 Suculento</span>
      </div>

      <ul class="nav flex-column px-2 py-3 flex-grow-1">
        @for (item of navItems(); track item.route) {
          <li class="nav-item mb-1">
            <a
              [routerLink]="item.route"
              routerLinkActive="active bg-white text-success rounded"
              class="nav-link text-white d-flex align-items-center gap-2 px-3 py-2 rounded"
              [attr.aria-label]="item.label"
            >
              <i class="bi {{ item.icon }}" aria-hidden="true"></i>
              {{ item.label }}
            </a>
          </li>
        }
      </ul>
    </nav>
  `,
})
export class SidebarComponent {
  private readonly authService = inject(AuthService);

  readonly navItems = computed(() =>
    NAV_ITEMS.filter((item) =>
      item.ruta === null || this.authService.canRead(item.ruta)
    )
  );
}
