import {
  ProveedorService
} from "./chunk-7S54UNEN.js";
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
  ɵɵclassProp,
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
import {
  __spreadProps,
  __spreadValues
} from "./chunk-VUJOFXKG.js";

// src/app/features/proveedores/pages/lista/proveedores-lista.component.ts
var _forTrack0 = ($index, $item) => $item.valor;
var _forTrack1 = ($index, $item) => $item.idProveedor;
function ProveedoresListaComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 4);
    \u0275\u0275text(1, "+ Nuevo proveedor");
    \u0275\u0275elementEnd();
  }
}
function ProveedoresListaComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 18);
    \u0275\u0275listener("click", function ProveedoresListaComponent_Conditional_8_Template_button_click_3_listener() {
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
function ProveedoresListaComponent_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function ProveedoresListaComponent_For_17_Template_button_click_0_listener() {
      const opcion_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.filtroEstado.set(opcion_r4.valor));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opcion_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("btn-success", ctx_r1.filtroEstado() === opcion_r4.valor)("btn-outline-secondary", ctx_r1.filtroEstado() !== opcion_r4.valor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", opcion_r4.etiqueta, " ");
  }
}
function ProveedoresListaComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 20)(2, "span", 21);
    \u0275\u0275text(3, "Cargando proveedores...");
    \u0275\u0275elementEnd()()();
  }
}
function ProveedoresListaComponent_Conditional_20_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 25);
    \u0275\u0275text(1, "Acciones");
    \u0275\u0275elementEnd();
  }
}
function ProveedoresListaComponent_Conditional_20_For_19_Conditional_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function ProveedoresListaComponent_Conditional_20_For_19_Conditional_16_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const prov_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editar(prov_r6.idProveedor));
    });
    \u0275\u0275text(1, "Editar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 19);
    \u0275\u0275listener("click", function ProveedoresListaComponent_Conditional_20_For_19_Conditional_16_Conditional_2_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r5);
      const prov_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleEstado(prov_r6));
    });
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prov_r6 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275attribute("aria-label", "Editar " + prov_r6.nombreEmpresa);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("btn-outline-danger", prov_r6.estado === "ACTIVO")("btn-outline-success", prov_r6.estado === "INACTIVO");
    \u0275\u0275attribute("aria-label", (prov_r6.estado === "ACTIVO" ? "Desactivar " : "Activar ") + prov_r6.nombreEmpresa);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", prov_r6.estado === "ACTIVO" ? "Desactivar" : "Activar", " ");
  }
}
function ProveedoresListaComponent_Conditional_20_For_19_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 30)(1, "div", 31);
    \u0275\u0275template(2, ProveedoresListaComponent_Conditional_20_For_19_Conditional_16_Conditional_2_Template, 4, 7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.authService.canUpdate("/proveedores/nuevo") ? 2 : -1);
  }
}
function ProveedoresListaComponent_Conditional_20_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "span", 27);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 28);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td")(14, "span", 29);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(16, ProveedoresListaComponent_Conditional_20_For_19_Conditional_16_Template, 3, 1, "td", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_12_0;
    let tmp_16_0;
    const prov_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(prov_r6.nombreEmpresa);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_12_0 = prov_r6.nombreContacto) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : "\u2014");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(prov_r6.abreviaturaDocumento);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", prov_r6.numeroDocumento, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(prov_r6.telefono);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_16_0 = prov_r6.correo) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-success", prov_r6.estado === "ACTIVO")("bg-secondary", prov_r6.estado === "INACTIVO");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", prov_r6.estado, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.puedeEditar() ? 16 : -1);
  }
}
function ProveedoresListaComponent_Conditional_20_ForEmpty_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 33);
    \u0275\u0275text(2, "No se encontraron proveedores");
    \u0275\u0275elementEnd()();
  }
}
function ProveedoresListaComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "table", 22)(2, "thead", 23)(3, "tr")(4, "th", 24);
    \u0275\u0275text(5, "Empresa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 24);
    \u0275\u0275text(7, "Contacto");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 24);
    \u0275\u0275text(9, "Documento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 24);
    \u0275\u0275text(11, "Tel\xE9fono");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 24);
    \u0275\u0275text(13, "Correo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 24);
    \u0275\u0275text(15, "Estado");
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, ProveedoresListaComponent_Conditional_20_Conditional_16_Template, 2, 0, "th", 25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275repeaterCreate(18, ProveedoresListaComponent_Conditional_20_For_19_Template, 17, 12, "tr", null, _forTrack1, false, ProveedoresListaComponent_Conditional_20_ForEmpty_20_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(16);
    \u0275\u0275conditional(ctx_r1.puedeEditar() ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.proveedoresFiltrados());
  }
}
function ProveedoresListaComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" Mostrando ", ctx_r1.proveedoresFiltrados().length, " de ", ctx_r1.proveedores().length, " proveedores ");
  }
}
var ProveedoresListaComponent = class _ProveedoresListaComponent {
  service = inject(ProveedorService);
  router = inject(Router);
  authService = inject(AuthService);
  proveedores = signal([]);
  cargando = signal(true);
  error = signal(null);
  filtro = signal("");
  filtroEstado = signal("TODOS");
  filtrosEstado = [
    { valor: "TODOS", etiqueta: "Todos" },
    { valor: "ACTIVO", etiqueta: "Activos" },
    { valor: "INACTIVO", etiqueta: "Inactivos" }
  ];
  puedeEditar = computed(() => this.authService.canUpdate("/proveedores/nuevo"));
  proveedoresFiltrados = computed(() => {
    const texto = this.filtro().toLowerCase().trim();
    const estado = this.filtroEstado();
    return this.proveedores().filter((p) => {
      const matchEstado = estado === "TODOS" || p.estado === estado;
      if (!texto)
        return matchEstado;
      const matchTexto = p.nombreEmpresa.toLowerCase().includes(texto) || (p.nombreContacto ?? "").toLowerCase().includes(texto) || p.numeroDocumento.toLowerCase().includes(texto);
      return matchEstado && matchTexto;
    });
  });
  ngOnInit() {
    this.cargar();
  }
  cargar() {
    this.cargando.set(true);
    this.error.set(null);
    this.service.getAll().subscribe({
      next: (data) => {
        this.proveedores.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set("Error al cargar los proveedores. Intenta nuevamente.");
        this.cargando.set(false);
      }
    });
  }
  editar(id) {
    this.router.navigate(["/proveedores", id, "editar"]);
  }
  toggleEstado(prov) {
    const nuevoEstado = prov.estado === "ACTIVO" ? "INACTIVO" : "ACTIVO";
    const accion = nuevoEstado === "ACTIVO" ? "activar" : "desactivar";
    if (!confirm(`\xBFDeseas ${accion} a "${prov.nombreEmpresa}"?`))
      return;
    this.service.cambiarEstado(prov.idProveedor, nuevoEstado).subscribe({
      next: () => this.proveedores.update((lista) => lista.map((p) => p.idProveedor === prov.idProveedor ? __spreadProps(__spreadValues({}, p), { estado: nuevoEstado }) : p)),
      error: () => this.error.set("Error al cambiar el estado del proveedor.")
    });
  }
  static \u0275fac = function ProveedoresListaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProveedoresListaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProveedoresListaComponent, selectors: [["app-proveedores-lista"]], decls: 22, vars: 5, consts: [[1, "container-fluid", "py-4"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-4"], [1, "h3", "mb-0"], [1, "text-muted", "small", "mb-0"], ["routerLink", "nuevo", 1, "btn", "btn-success"], ["role", "alert", 1, "alert", "alert-danger", "d-flex", "justify-content-between", "align-items-center"], [1, "card", "shadow-sm"], [1, "card-header", "bg-white", "py-3"], [1, "row", "g-2", "align-items-center"], [1, "col-md-6"], ["type", "search", "placeholder", "Buscar por empresa, contacto...", "aria-label", "Buscar proveedores", 1, "form-control", 3, "input", "value"], [1, "col-md-auto"], ["role", "group", "aria-label", "Filtrar por estado", 1, "btn-group", "btn-group-sm"], ["type", "button", 1, "btn", 3, "btn-success", "btn-outline-secondary"], [1, "card-body", "p-0"], ["role", "status", "aria-live", "polite", 1, "d-flex", "justify-content-center", "py-5"], [1, "table-responsive"], [1, "card-footer", "text-muted", "small"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-danger", 3, "click"], ["type", "button", 1, "btn", 3, "click"], [1, "spinner-border", "text-success"], [1, "visually-hidden"], [1, "table", "table-hover", "align-middle", "mb-0"], [1, "table-light"], ["scope", "col"], ["scope", "col", 1, "text-end"], [1, "fw-semibold"], [1, "badge", "bg-light", "text-dark", "border", "me-1"], [1, "text-muted", "small"], [1, "badge"], [1, "text-end"], [1, "btn-group", "btn-group-sm"], ["type", "button", 1, "btn", "btn-outline-primary", 3, "click"], ["colspan", "7", 1, "text-center", "py-5", "text-muted"]], template: function ProveedoresListaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
      \u0275\u0275text(4, "Proveedores");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6, "Gesti\xF3n de proveedores");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(7, ProveedoresListaComponent_Conditional_7_Template, 2, 0, "a", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275template(8, ProveedoresListaComponent_Conditional_8_Template, 5, 1, "div", 5);
      \u0275\u0275elementStart(9, "div", 6)(10, "div", 7)(11, "div", 8)(12, "div", 9)(13, "input", 10);
      \u0275\u0275listener("input", function ProveedoresListaComponent_Template_input_input_13_listener($event) {
        return ctx.filtro.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "div", 11)(15, "div", 12);
      \u0275\u0275repeaterCreate(16, ProveedoresListaComponent_For_17_Template, 2, 5, "button", 13, _forTrack0);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(18, "div", 14);
      \u0275\u0275template(19, ProveedoresListaComponent_Conditional_19_Template, 4, 0, "div", 15)(20, ProveedoresListaComponent_Conditional_20_Template, 21, 2, "div", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275template(21, ProveedoresListaComponent_Conditional_21_Template, 2, 2, "div", 17);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.authService.canCreate("/proveedores/nuevo") ? 7 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 8 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.filtro());
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.filtrosEstado);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.cargando() ? 19 : 20);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.cargando() && ctx.proveedores().length > 0 ? 21 : -1);
    }
  }, dependencies: [RouterLink], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProveedoresListaComponent, [{
    type: Component,
    args: [{
      selector: "app-proveedores-lista",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [RouterLink],
      template: `
    <div class="container-fluid py-4">

      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="h3 mb-0">Proveedores</h1>
          <p class="text-muted small mb-0">Gesti\xF3n de proveedores</p>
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
                    <th scope="col">Tel\xE9fono</th>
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
                      <td>{{ prov.nombreContacto ?? '\u2014' }}</td>
                      <td>
                        <span class="badge bg-light text-dark border me-1">{{ prov.abreviaturaDocumento }}</span>
                        {{ prov.numeroDocumento }}
                      </td>
                      <td>{{ prov.telefono }}</td>
                      <td class="text-muted small">{{ prov.correo ?? '\u2014' }}</td>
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
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProveedoresListaComponent, { className: "ProveedoresListaComponent", filePath: "src/app/features/proveedores/pages/lista/proveedores-lista.component.ts", lineNumber: 153 });
})();
export {
  ProveedoresListaComponent
};
//# sourceMappingURL=chunk-7YLR773E.js.map
