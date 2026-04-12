import {
  VentaService
} from "./chunk-3TJAAKME.js";
import {
  AuthService
} from "./chunk-IP5QFNTY.js";
import "./chunk-Z3DSTD3Y.js";
import {
  ChangeDetectionStrategy,
  Component,
  DecimalPipe,
  RouterLink,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-B7NUSJ44.js";
import "./chunk-VUJOFXKG.js";

// src/app/features/ventas/pages/lista/ventas-lista.component.ts
var _forTrack0 = ($index, $item) => $item.idVenta;
function VentasListaComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 4);
    \u0275\u0275text(1, "+ Nueva venta");
    \u0275\u0275elementEnd();
  }
}
function VentasListaComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 21);
    \u0275\u0275listener("click", function VentasListaComponent_Conditional_8_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cargar());
    });
    \u0275\u0275text(4, "Reintentar");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function VentasListaComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 22)(2, "span", 23);
    \u0275\u0275text(3, "Cargando ventas...");
    \u0275\u0275elementEnd()()();
  }
}
function VentasListaComponent_Conditional_26_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 27);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 28);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 29);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 30);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td")(15, "span", 31);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const venta_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", venta_r3.idVenta, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(venta_r3.fechaVenta);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(venta_r3.nombreCliente);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(venta_r3.nombreEmpleado);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(venta_r3.metodoPago);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("$", \u0275\u0275pipeBind2(13, 15, venta_r3.total, "1.2-2"), "");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("bg-warning", venta_r3.estado === "PENDIENTE")("bg-success", venta_r3.estado === "COMPLETADA")("bg-danger", venta_r3.estado === "CANCELADA")("text-dark", venta_r3.estado === "PENDIENTE");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", venta_r3.estado, " ");
  }
}
function VentasListaComponent_Conditional_26_ForEmpty_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 32);
    \u0275\u0275text(2, "No se encontraron ventas");
    \u0275\u0275elementEnd()();
  }
}
function VentasListaComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "table", 24)(2, "thead", 25)(3, "tr")(4, "th", 26);
    \u0275\u0275text(5, "#");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 26);
    \u0275\u0275text(7, "Fecha");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 26);
    \u0275\u0275text(9, "Cliente");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 26);
    \u0275\u0275text(11, "Empleado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 26);
    \u0275\u0275text(13, "M\xE9todo pago");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 26);
    \u0275\u0275text(15, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 26);
    \u0275\u0275text(17, "Estado");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275repeaterCreate(19, VentasListaComponent_Conditional_26_For_20_Template, 17, 18, "tr", null, _forTrack0, false, VentasListaComponent_Conditional_26_ForEmpty_21_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275repeater(ctx_r1.ventasFiltradas());
  }
}
function VentasListaComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 28);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Mostrando ", ctx_r1.ventasFiltradas().length, " de ", ctx_r1.ventas().length, " ventas");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Total filtrado: $", \u0275\u0275pipeBind2(5, 3, ctx_r1.totalFiltrado(), "1.2-2"), " ");
  }
}
var VentasListaComponent = class _VentasListaComponent {
  service = inject(VentaService);
  authService = inject(AuthService);
  ventas = signal([]);
  cargando = signal(true);
  error = signal(null);
  filtro = signal("");
  filtroEstado = signal("");
  ventasFiltradas = computed(() => {
    const texto = this.filtro().toLowerCase().trim();
    const estado = this.filtroEstado();
    return this.ventas().filter((v) => {
      const matchEstado = !estado || v.estado === estado;
      if (!texto)
        return matchEstado;
      const matchTexto = (v.nombreCliente ?? "").toLowerCase().includes(texto) || (v.nombreEmpleado ?? "").toLowerCase().includes(texto);
      return matchEstado && matchTexto;
    });
  });
  totalFiltrado = computed(() => this.ventasFiltradas().reduce((sum, v) => sum + Number(v.total), 0));
  ngOnInit() {
    this.cargar();
  }
  cargar() {
    this.cargando.set(true);
    this.error.set(null);
    this.service.getAll().subscribe({
      next: (data) => {
        this.ventas.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set("Error al cargar las ventas. Intenta nuevamente.");
        this.cargando.set(false);
      }
    });
  }
  static \u0275fac = function VentasListaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VentasListaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VentasListaComponent, selectors: [["app-ventas-lista"]], decls: 28, vars: 6, consts: [[1, "container-fluid", "py-4"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-4"], [1, "h3", "mb-0"], [1, "text-muted", "small", "mb-0"], ["routerLink", "nuevo", 1, "btn", "btn-success"], ["role", "alert", 1, "alert", "alert-danger", "d-flex", "justify-content-between", "align-items-center"], [1, "card", "shadow-sm"], [1, "card-header", "bg-white", "py-3"], [1, "row", "g-2", "align-items-center"], [1, "col-md-5"], ["type", "search", "placeholder", "Buscar por cliente, empleado...", "aria-label", "Buscar ventas", 1, "form-control", 3, "input", "value"], [1, "col-md-auto"], ["aria-label", "Filtrar por estado", 1, "form-select", "form-select-sm", 3, "change", "value"], ["value", ""], ["value", "PENDIENTE"], ["value", "COMPLETADA"], ["value", "CANCELADA"], [1, "card-body", "p-0"], ["role", "status", "aria-live", "polite", 1, "d-flex", "justify-content-center", "py-5"], [1, "table-responsive"], [1, "card-footer", "text-muted", "small", "d-flex", "justify-content-between"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-danger", 3, "click"], [1, "spinner-border", "text-success"], [1, "visually-hidden"], [1, "table", "table-hover", "align-middle", "mb-0"], [1, "table-light"], ["scope", "col"], [1, "text-muted", "small"], [1, "fw-semibold"], [1, "text-muted"], [1, "fw-semibold", "text-success"], [1, "badge"], ["colspan", "7", 1, "text-center", "py-5", "text-muted"]], template: function VentasListaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
      \u0275\u0275text(4, "Ventas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6, "Historial de ventas registradas");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(7, VentasListaComponent_Conditional_7_Template, 2, 0, "a", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275template(8, VentasListaComponent_Conditional_8_Template, 5, 1, "div", 5);
      \u0275\u0275elementStart(9, "div", 6)(10, "div", 7)(11, "div", 8)(12, "div", 9)(13, "input", 10);
      \u0275\u0275listener("input", function VentasListaComponent_Template_input_input_13_listener($event) {
        return ctx.filtro.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "div", 11)(15, "select", 12);
      \u0275\u0275listener("change", function VentasListaComponent_Template_select_change_15_listener($event) {
        return ctx.filtroEstado.set($event.target.value);
      });
      \u0275\u0275elementStart(16, "option", 13);
      \u0275\u0275text(17, "Todos los estados");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "option", 14);
      \u0275\u0275text(19, "Pendiente");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "option", 15);
      \u0275\u0275text(21, "Completada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "option", 16);
      \u0275\u0275text(23, "Cancelada");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(24, "div", 17);
      \u0275\u0275template(25, VentasListaComponent_Conditional_25_Template, 4, 0, "div", 18)(26, VentasListaComponent_Conditional_26_Template, 22, 1, "div", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275template(27, VentasListaComponent_Conditional_27_Template, 6, 6, "div", 20);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.authService.canCreate("/ventas/nuevo") ? 7 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 8 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.filtro());
      \u0275\u0275advance(2);
      \u0275\u0275property("value", ctx.filtroEstado());
      \u0275\u0275advance(10);
      \u0275\u0275conditional(ctx.cargando() ? 25 : 26);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.cargando() && ctx.ventas().length > 0 ? 27 : -1);
    }
  }, dependencies: [RouterLink, DecimalPipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VentasListaComponent, [{
    type: Component,
    args: [{
      selector: "app-ventas-lista",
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
                    <th scope="col">M\xE9todo pago</th>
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
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VentasListaComponent, { className: "VentasListaComponent", filePath: "src/app/features/ventas/pages/lista/ventas-lista.component.ts", lineNumber: 132 });
})();
export {
  VentasListaComponent
};
//# sourceMappingURL=chunk-DWU7A3NQ.js.map
