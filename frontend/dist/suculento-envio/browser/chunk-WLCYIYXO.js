import {
  ClienteService
} from "./chunk-IRF7HE5L.js";
import {
  AuthService
} from "./chunk-IP5QFNTY.js";
import "./chunk-Z3DSTD3Y.js";
import {
  ChangeDetectionStrategy,
  Component,
  Router,
  RouterLink,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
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

// src/app/features/clientes/pages/lista/clientes-lista.component.ts
var _forTrack0 = ($index, $item) => $item.idCliente;
function ClientesListaComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 4);
    \u0275\u0275text(1, "+ Nuevo cliente");
    \u0275\u0275elementEnd();
  }
}
function ClientesListaComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 13);
    \u0275\u0275listener("click", function ClientesListaComponent_Conditional_8_Template_button_click_3_listener() {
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
function ClientesListaComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 14)(2, "span", 15);
    \u0275\u0275text(3, "Cargando clientes...");
    \u0275\u0275elementEnd()()();
  }
}
function ClientesListaComponent_Conditional_14_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 19);
    \u0275\u0275text(1, "Acciones");
    \u0275\u0275elementEnd();
  }
}
function ClientesListaComponent_Conditional_14_For_17_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const cliente_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", cliente_r3.segundoNombre, " ");
  }
}
function ClientesListaComponent_Conditional_14_For_17_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const cliente_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", cliente_r3.segundoApellido, " ");
  }
}
function ClientesListaComponent_Conditional_14_For_17_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 23)(1, "button", 24);
    \u0275\u0275listener("click", function ClientesListaComponent_Conditional_14_For_17_Conditional_17_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const cliente_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editar(cliente_r3.idCliente));
    });
    \u0275\u0275text(2, " Editar ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cliente_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Editar a " + cliente_r3.nombre + " " + cliente_r3.apellido);
  }
}
function ClientesListaComponent_Conditional_14_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 20);
    \u0275\u0275text(3);
    \u0275\u0275template(4, ClientesListaComponent_Conditional_14_For_17_Conditional_4_Template, 1, 1);
    \u0275\u0275text(5);
    \u0275\u0275template(6, ClientesListaComponent_Conditional_14_For_17_Conditional_6_Template, 1, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "td")(8, "span", 21);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 22);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 22);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, ClientesListaComponent_Conditional_14_For_17_Conditional_17_Template, 3, 1, "td", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    const cliente_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", cliente_r3.nombre, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(cliente_r3.segundoNombre ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cliente_r3.apellido, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(cliente_r3.segundoApellido ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", cliente_r3.abreviaturaDocumento, " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cliente_r3.numeroDocumento, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cliente_r3.direccion);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cliente_r3.telefonoContacto);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_19_0 = cliente_r3.correo) !== null && tmp_19_0 !== void 0 ? tmp_19_0 : "\u2014");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.authService.canUpdate("/clientes/nuevo") ? 17 : -1);
  }
}
function ClientesListaComponent_Conditional_14_ForEmpty_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 25);
    \u0275\u0275text(2, " No se encontraron clientes ");
    \u0275\u0275elementEnd()();
  }
}
function ClientesListaComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "table", 16)(2, "thead", 17)(3, "tr")(4, "th", 18);
    \u0275\u0275text(5, "Nombre");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 18);
    \u0275\u0275text(7, "Documento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 18);
    \u0275\u0275text(9, "Direcci\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 18);
    \u0275\u0275text(11, "Tel\xE9fono");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 18);
    \u0275\u0275text(13, "Correo");
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, ClientesListaComponent_Conditional_14_Conditional_14_Template, 2, 0, "th", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "tbody");
    \u0275\u0275repeaterCreate(16, ClientesListaComponent_Conditional_14_For_17_Template, 18, 10, "tr", null, _forTrack0, false, ClientesListaComponent_Conditional_14_ForEmpty_18_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(14);
    \u0275\u0275conditional(ctx_r1.authService.canUpdate("/clientes/nuevo") ? 14 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.clientesFiltrados());
  }
}
function ClientesListaComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" Mostrando ", ctx_r1.clientesFiltrados().length, " de ", ctx_r1.clientes().length, " clientes ");
  }
}
var ClientesListaComponent = class _ClientesListaComponent {
  service = inject(ClienteService);
  router = inject(Router);
  authService = inject(AuthService);
  clientes = signal([]);
  cargando = signal(true);
  error = signal(null);
  filtro = signal("");
  clientesFiltrados = computed(() => {
    const texto = this.filtro().toLowerCase().trim();
    if (!texto)
      return this.clientes();
    return this.clientes().filter((c) => c.nombre.toLowerCase().includes(texto) || c.apellido.toLowerCase().includes(texto) || c.numeroDocumento.toLowerCase().includes(texto) || (c.correo ?? "").toLowerCase().includes(texto));
  });
  ngOnInit() {
    this.cargar();
  }
  cargar() {
    this.cargando.set(true);
    this.error.set(null);
    this.service.getAll().subscribe({
      next: (data) => {
        this.clientes.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set("Error al cargar los clientes. Intenta nuevamente.");
        this.cargando.set(false);
      }
    });
  }
  editar(id) {
    this.router.navigate(["/clientes", id, "editar"]);
  }
  static \u0275fac = function ClientesListaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClientesListaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ClientesListaComponent, selectors: [["app-clientes-lista"]], decls: 16, vars: 5, consts: [[1, "container-fluid", "py-4"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-4"], [1, "h3", "mb-0"], [1, "text-muted", "small", "mb-0"], ["routerLink", "nuevo", 1, "btn", "btn-success"], ["role", "alert", 1, "alert", "alert-danger", "d-flex", "justify-content-between", "align-items-center"], [1, "card", "shadow-sm"], [1, "card-header", "bg-white", "py-3"], ["type", "search", "placeholder", "Buscar por nombre, documento...", "aria-label", "Buscar clientes", 1, "form-control", 2, "max-width", "360px", 3, "input", "value"], [1, "card-body", "p-0"], ["role", "status", "aria-live", "polite", 1, "d-flex", "justify-content-center", "py-5"], [1, "table-responsive"], [1, "card-footer", "text-muted", "small"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-danger", 3, "click"], [1, "spinner-border", "text-success"], [1, "visually-hidden"], [1, "table", "table-hover", "align-middle", "mb-0"], [1, "table-light"], ["scope", "col"], ["scope", "col", 1, "text-end"], [1, "fw-semibold"], [1, "badge", "bg-light", "text-dark", "border", "me-1"], [1, "text-muted", "small"], [1, "text-end"], ["type", "button", 1, "btn", "btn-outline-primary", "btn-sm", 3, "click"], ["colspan", "6", 1, "text-center", "py-5", "text-muted"]], template: function ClientesListaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
      \u0275\u0275text(4, "Clientes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6, "Gesti\xF3n de clientes registrados");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(7, ClientesListaComponent_Conditional_7_Template, 2, 0, "a", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275template(8, ClientesListaComponent_Conditional_8_Template, 5, 1, "div", 5);
      \u0275\u0275elementStart(9, "div", 6)(10, "div", 7)(11, "input", 8);
      \u0275\u0275listener("input", function ClientesListaComponent_Template_input_input_11_listener($event) {
        return ctx.filtro.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "div", 9);
      \u0275\u0275template(13, ClientesListaComponent_Conditional_13_Template, 4, 0, "div", 10)(14, ClientesListaComponent_Conditional_14_Template, 19, 2, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275template(15, ClientesListaComponent_Conditional_15_Template, 2, 2, "div", 12);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.authService.canCreate("/clientes/nuevo") ? 7 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 8 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275property("value", ctx.filtro());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.cargando() ? 13 : 14);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.cargando() && ctx.clientes().length > 0 ? 15 : -1);
    }
  }, dependencies: [RouterLink], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ClientesListaComponent, [{
    type: Component,
    args: [{
      selector: "app-clientes-lista",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [RouterLink],
      template: `
    <div class="container-fluid py-4">

      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="h3 mb-0">Clientes</h1>
          <p class="text-muted small mb-0">Gesti\xF3n de clientes registrados</p>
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
                    <th scope="col">Direcci\xF3n</th>
                    <th scope="col">Tel\xE9fono</th>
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
                      <td class="text-muted small">{{ cliente.correo ?? '\u2014' }}</td>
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
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ClientesListaComponent, { className: "ClientesListaComponent", filePath: "src/app/features/clientes/pages/lista/clientes-lista.component.ts", lineNumber: 128 });
})();
export {
  ClientesListaComponent
};
//# sourceMappingURL=chunk-WLCYIYXO.js.map
