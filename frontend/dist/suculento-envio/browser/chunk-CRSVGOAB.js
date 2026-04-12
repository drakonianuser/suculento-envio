import {
  AuthService
} from "./chunk-IP5QFNTY.js";
import {
  environment
} from "./chunk-Z3DSTD3Y.js";
import {
  ChangeDetectionStrategy,
  Component,
  DecimalPipe,
  HttpClient,
  Injectable,
  RouterLink,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassMapInterpolate1,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-B7NUSJ44.js";
import "./chunk-VUJOFXKG.js";

// src/app/core/services/dashboard.service.ts
var DashboardService = class _DashboardService {
  http = inject(HttpClient);
  getStats() {
    return this.http.get(`${environment.apiUrl}/dashboard/stats`);
  }
  static \u0275fac = function DashboardService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DashboardService, factory: _DashboardService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/features/dashboard/dashboard.component.ts
var _forTrack0 = ($index, $item) => $item.label;
function DashboardComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 5)(2, "span", 6);
    \u0275\u0275text(3, "Cargando estad\xEDsticas...");
    \u0275\u0275elementEnd()()();
  }
}
function DashboardComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" No se pudieron cargar las estad\xEDsticas. ", ctx_r0.error(), " ");
  }
}
function DashboardComponent_Conditional_8_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
  }
  if (rf & 2) {
    const card_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" $", \u0275\u0275pipeBind2(1, 1, card_r2.valor, "1.0-0"), " ");
  }
}
function DashboardComponent_Conditional_8_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "number");
  }
  if (rf & 2) {
    const card_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, card_r2.valor), " ");
  }
}
function DashboardComponent_Conditional_8_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1, "Atenci\xF3n");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_8_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 23);
    \u0275\u0275text(1, " Ver ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", card_r2.link);
    \u0275\u0275attribute("aria-label", "Ver " + card_r2.label);
  }
}
function DashboardComponent_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 15)(2, "div", 16)(3, "div", 17);
    \u0275\u0275element(4, "i", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 19)(6, "p", 20);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 21);
    \u0275\u0275template(9, DashboardComponent_Conditional_8_For_2_Conditional_9_Template, 2, 4)(10, DashboardComponent_Conditional_8_For_2_Conditional_10_Template, 2, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, DashboardComponent_Conditional_8_For_2_Conditional_11_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, DashboardComponent_Conditional_8_For_2_Conditional_12_Template, 2, 2, "a", 23);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const card_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("border-danger", card_r2.alerta)("border-start", card_r2.alerta)("border-3", card_r2.alerta);
    \u0275\u0275advance(2);
    \u0275\u0275classMap("bg-" + card_r2.color + "-subtle text-" + card_r2.color);
    \u0275\u0275advance();
    \u0275\u0275classMapInterpolate1("bi ", card_r2.icono, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(card_r2.label);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-danger", card_r2.alerta);
    \u0275\u0275advance();
    \u0275\u0275conditional(card_r2.formato === "moneda" ? 9 : 10);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(card_r2.alerta ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(card_r2.link ? 12 : -1);
  }
}
function DashboardComponent_Conditional_8_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 12);
    \u0275\u0275element(1, "i", 24);
    \u0275\u0275text(2, "Nueva venta ");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_8_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 13);
    \u0275\u0275element(1, "i", 25);
    \u0275\u0275text(2, "Agregar planta ");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_8_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 14);
    \u0275\u0275element(1, "i", 26);
    \u0275\u0275text(2, "Nuevo cliente ");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275repeaterCreate(1, DashboardComponent_Conditional_8_For_2_Template, 13, 17, "div", 8, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 9)(4, "h6", 10);
    \u0275\u0275text(5, "Accesos r\xE1pidos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 11);
    \u0275\u0275template(7, DashboardComponent_Conditional_8_Conditional_7_Template, 3, 0, "a", 12)(8, DashboardComponent_Conditional_8_Conditional_8_Template, 3, 0, "a", 13)(9, DashboardComponent_Conditional_8_Conditional_9_Template, 3, 0, "a", 14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.kpis());
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r0.authService.canCreate("/ventas/nuevo") ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.authService.canCreate("/inventario/plantas/nuevo") ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.authService.canCreate("/clientes/nuevo") ? 9 : -1);
  }
}
var DashboardComponent = class _DashboardComponent {
  authService = inject(AuthService);
  dashboardService = inject(DashboardService);
  user = this.authService.currentUser;
  cargando = signal(true);
  error = signal(null);
  kpis = signal([]);
  ngOnInit() {
    this.dashboardService.getStats().subscribe({
      next: (stats) => {
        this.kpis.set(this.buildKpis(stats));
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.message ?? "Error de conexi\xF3n");
        this.cargando.set(false);
      }
    });
  }
  buildKpis(s) {
    const cards = [];
    if (this.authService.canRead("/inventario/plantas")) {
      cards.push({
        label: "Total de plantas",
        valor: s.totalPlantas,
        formato: "numero",
        icono: "bi-flower1",
        color: "success",
        ruta: "/inventario/plantas",
        link: "/plantas"
      });
      cards.push({
        label: "Plantas con stock bajo",
        valor: s.plantasStockBajo,
        formato: "numero",
        icono: "bi-exclamation-triangle",
        color: s.plantasStockBajo > 0 ? "danger" : "success",
        ruta: "/inventario/plantas",
        link: "/plantas",
        alerta: s.plantasStockBajo > 0
      });
    }
    if (this.authService.canRead("/ventas")) {
      cards.push({
        label: "Ventas este mes",
        valor: s.ventasMes,
        formato: "numero",
        icono: "bi-cart3",
        color: "primary",
        ruta: "/ventas",
        link: "/ventas"
      });
      cards.push({
        label: "Monto ventas (mes)",
        valor: s.montoVentasMes,
        formato: "moneda",
        icono: "bi-currency-dollar",
        color: "success",
        ruta: "/ventas",
        link: "/ventas"
      });
    }
    if (this.authService.canRead("/clientes")) {
      cards.push({
        label: "Clientes registrados",
        valor: s.totalClientes,
        formato: "numero",
        icono: "bi-people",
        color: "info",
        ruta: "/clientes",
        link: "/clientes"
      });
    }
    if (this.authService.canRead("/proveedores")) {
      cards.push({
        label: "Proveedores activos",
        valor: s.totalProveedores,
        formato: "numero",
        icono: "bi-truck",
        color: "warning",
        ruta: "/proveedores",
        link: "/proveedores"
      });
    }
    return cards;
  }
  static \u0275fac = function DashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], decls: 9, vars: 4, consts: [[1, "mb-4"], [1, "h4", "fw-bold", "mb-1"], [1, "text-muted", "mb-0"], ["role", "status", "aria-live", "polite", 1, "d-flex", "justify-content-center", "py-5"], ["role", "alert", 1, "alert", "alert-warning"], [1, "spinner-border", "text-success"], [1, "visually-hidden"], [1, "row", "g-3"], [1, "col-sm-6", "col-xl-4"], [1, "mt-4"], [1, "text-muted", "fw-semibold", "text-uppercase", "small", "mb-3"], [1, "d-flex", "flex-wrap", "gap-2"], ["routerLink", "/ventas/nuevo", 1, "btn", "btn-success"], ["routerLink", "/plantas/nuevo", 1, "btn", "btn-outline-success"], ["routerLink", "/clientes/nuevo", 1, "btn", "btn-outline-secondary"], [1, "card", "border-0", "shadow-sm", "h-100"], [1, "card-body", "d-flex", "align-items-center", "gap-3"], [1, "rounded-3", "p-3", "fs-4"], ["aria-hidden", "true"], [1, "flex-grow-1"], [1, "text-muted", "small", "mb-1"], [1, "h4", "fw-bold", "mb-0"], [1, "badge", "bg-danger-subtle", "text-danger", "small"], [1, "btn", "btn-sm", "btn-outline-secondary", 3, "routerLink"], ["aria-hidden", "true", 1, "bi", "bi-cart-plus", "me-1"], ["aria-hidden", "true", 1, "bi", "bi-flower1", "me-1"], ["aria-hidden", "true", 1, "bi", "bi-person-plus", "me-1"]], template: function DashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div")(1, "div", 0)(2, "h2", 1);
      \u0275\u0275text(3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p", 2);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(6, DashboardComponent_Conditional_6_Template, 4, 0, "div", 3)(7, DashboardComponent_Conditional_7_Template, 2, 1, "div", 4)(8, DashboardComponent_Conditional_8_Template, 10, 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      let tmp_1_0;
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate2(" Bienvenido, ", (tmp_0_0 = ctx.user()) == null ? null : tmp_0_0.nombre, " ", (tmp_0_0 = ctx.user()) == null ? null : tmp_0_0.apellido, " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", (tmp_1_0 = ctx.user()) == null ? null : tmp_1_0.nombrePerfil, " \xB7 Resumen del sistema ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cargando() ? 6 : ctx.error() ? 7 : 8);
    }
  }, dependencies: [DecimalPipe, RouterLink], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardComponent, [{
    type: Component,
    args: [{
      selector: "app-dashboard",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [DecimalPipe, RouterLink],
      template: `
    <div>
      <div class="mb-4">
        <h2 class="h4 fw-bold mb-1">
          Bienvenido, {{ user()?.nombre }} {{ user()?.apellido }}
        </h2>
        <p class="text-muted mb-0">
          {{ user()?.nombrePerfil }} \xB7 Resumen del sistema
        </p>
      </div>

      @if (cargando()) {
        <div class="d-flex justify-content-center py-5" role="status" aria-live="polite">
          <div class="spinner-border text-success">
            <span class="visually-hidden">Cargando estad\xEDsticas...</span>
          </div>
        </div>
      } @else if (error()) {
        <div class="alert alert-warning" role="alert">
          No se pudieron cargar las estad\xEDsticas. {{ error() }}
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
                      <span class="badge bg-danger-subtle text-danger small">Atenci\xF3n</span>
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

        <!-- Accesos r\xE1pidos -->
        <div class="mt-4">
          <h6 class="text-muted fw-semibold text-uppercase small mb-3">Accesos r\xE1pidos</h6>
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
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "src/app/features/dashboard/dashboard.component.ts", lineNumber: 119 });
})();
export {
  DashboardComponent
};
//# sourceMappingURL=chunk-CRSVGOAB.js.map
