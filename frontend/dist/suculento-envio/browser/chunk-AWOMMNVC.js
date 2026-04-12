import {
  EmpleadoService
} from "./chunk-JXEWRWJV.js";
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

// src/app/features/empleados/pages/lista/empleados-lista.component.ts
var _forTrack0 = ($index, $item) => $item.valor;
var _forTrack1 = ($index, $item) => $item.idEmpleado;
function EmpleadosListaComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 18);
    \u0275\u0275listener("click", function EmpleadosListaComponent_Conditional_9_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cargar());
    });
    \u0275\u0275text(4, " Reintentar ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function EmpleadosListaComponent_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function EmpleadosListaComponent_For_18_Template_button_click_0_listener() {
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
    \u0275\u0275classProp("btn-primary", ctx_r1.filtroEstado() === opcion_r4.valor)("btn-outline-secondary", ctx_r1.filtroEstado() !== opcion_r4.valor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", opcion_r4.etiqueta, " ");
  }
}
function EmpleadosListaComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 20)(2, "span", 21);
    \u0275\u0275text(3, "Cargando empleados...");
    \u0275\u0275elementEnd()()();
  }
}
function EmpleadosListaComponent_Conditional_21_For_24_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const emp_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", emp_r6.segundoNombre, " ");
  }
}
function EmpleadosListaComponent_Conditional_21_For_24_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const emp_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", emp_r6.segundoApellido, " ");
  }
}
function EmpleadosListaComponent_Conditional_21_For_24_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const emp_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(emp_r6.correo);
  }
}
function EmpleadosListaComponent_Conditional_21_For_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 26);
    \u0275\u0275text(3);
    \u0275\u0275template(4, EmpleadosListaComponent_Conditional_21_For_24_Conditional_4_Template, 1, 1);
    \u0275\u0275text(5);
    \u0275\u0275template(6, EmpleadosListaComponent_Conditional_21_For_24_Conditional_6_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, EmpleadosListaComponent_Conditional_21_For_24_Conditional_7_Template, 2, 1, "small", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td")(9, "code");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td")(16, "span", 28);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "td")(24, "span", 29);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "td", 30)(27, "div", 31)(28, "button", 32);
    \u0275\u0275listener("click", function EmpleadosListaComponent_Conditional_21_For_24_Template_button_click_28_listener() {
      const emp_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editar(emp_r6.idEmpleado));
    });
    \u0275\u0275text(29, " Editar ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 19);
    \u0275\u0275listener("click", function EmpleadosListaComponent_Conditional_21_For_24_Template_button_click_30_listener() {
      const emp_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleEstado(emp_r6));
    });
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const emp_r6 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", emp_r6.nombre, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(emp_r6.segundoNombre ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", emp_r6.apellido, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(emp_r6.segundoApellido ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(emp_r6.correo ? 7 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(emp_r6.usuario);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(emp_r6.nombreCargo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(emp_r6.nombrePerfil);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", emp_r6.abreviaturaDocumento, " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", emp_r6.numeroDocumento, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(emp_r6.telefono);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(emp_r6.fechaContratacion);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-success", emp_r6.estado === "ACTIVO")("bg-secondary", emp_r6.estado === "INACTIVO");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", emp_r6.estado, " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", "Editar a " + emp_r6.nombre + " " + emp_r6.apellido);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("btn-outline-danger", emp_r6.estado === "ACTIVO")("btn-outline-success", emp_r6.estado === "INACTIVO");
    \u0275\u0275attribute("aria-label", (emp_r6.estado === "ACTIVO" ? "Desactivar a " : "Activar a ") + emp_r6.nombre + " " + emp_r6.apellido);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", emp_r6.estado === "ACTIVO" ? "Desactivar" : "Activar", " ");
  }
}
function EmpleadosListaComponent_Conditional_21_ForEmpty_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 33);
    \u0275\u0275text(2, " No se encontraron empleados ");
    \u0275\u0275elementEnd()();
  }
}
function EmpleadosListaComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "table", 22)(2, "thead", 23)(3, "tr")(4, "th", 24);
    \u0275\u0275text(5, "Empleado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 24);
    \u0275\u0275text(7, "Usuario");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 24);
    \u0275\u0275text(9, "Cargo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 24);
    \u0275\u0275text(11, "Perfil");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 24);
    \u0275\u0275text(13, "Documento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 24);
    \u0275\u0275text(15, "Tel\xE9fono");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 24);
    \u0275\u0275text(17, "Contrataci\xF3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 24);
    \u0275\u0275text(19, "Estado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th", 25);
    \u0275\u0275text(21, "Acciones");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "tbody");
    \u0275\u0275repeaterCreate(23, EmpleadosListaComponent_Conditional_21_For_24_Template, 32, 24, "tr", null, _forTrack1, false, EmpleadosListaComponent_Conditional_21_ForEmpty_25_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(23);
    \u0275\u0275repeater(ctx_r1.empleadosFiltrados());
  }
}
function EmpleadosListaComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" Mostrando ", ctx_r1.empleadosFiltrados().length, " de ", ctx_r1.empleados().length, " empleados ");
  }
}
var EmpleadosListaComponent = class _EmpleadosListaComponent {
  service = inject(EmpleadoService);
  router = inject(Router);
  empleados = signal([]);
  cargando = signal(true);
  error = signal(null);
  filtro = signal("");
  filtroEstado = signal("TODOS");
  filtrosEstado = [
    { valor: "TODOS", etiqueta: "Todos" },
    { valor: "ACTIVO", etiqueta: "Activos" },
    { valor: "INACTIVO", etiqueta: "Inactivos" }
  ];
  empleadosFiltrados = computed(() => {
    const texto = this.filtro().toLowerCase().trim();
    const estado = this.filtroEstado();
    return this.empleados().filter((e) => {
      const matchEstado = estado === "TODOS" || e.estado === estado;
      if (!texto)
        return matchEstado;
      const matchTexto = e.nombre.toLowerCase().includes(texto) || e.apellido.toLowerCase().includes(texto) || e.usuario.toLowerCase().includes(texto) || (e.nombreCargo ?? "").toLowerCase().includes(texto) || (e.nombrePerfil ?? "").toLowerCase().includes(texto);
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
        this.empleados.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set("Error al cargar los empleados. Intenta nuevamente.");
        this.cargando.set(false);
      }
    });
  }
  editar(id) {
    this.router.navigate(["/empleados", id, "editar"]);
  }
  toggleEstado(emp) {
    const nuevoEstado = emp.estado === "ACTIVO" ? "INACTIVO" : "ACTIVO";
    const accion = nuevoEstado === "ACTIVO" ? "activar" : "desactivar";
    if (!confirm(`\xBFDeseas ${accion} a ${emp.nombre} ${emp.apellido}?`))
      return;
    this.service.cambiarEstado(emp.idEmpleado, nuevoEstado).subscribe({
      next: () => {
        this.empleados.update((lista) => lista.map((e) => e.idEmpleado === emp.idEmpleado ? __spreadProps(__spreadValues({}, e), { estado: nuevoEstado }) : e));
      },
      error: () => this.error.set("Error al cambiar el estado del empleado.")
    });
  }
  static \u0275fac = function EmpleadosListaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EmpleadosListaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EmpleadosListaComponent, selectors: [["app-empleados-lista"]], decls: 23, vars: 4, consts: [[1, "container-fluid", "py-4"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-4"], [1, "h3", "mb-0"], [1, "text-muted", "small", "mb-0"], ["routerLink", "nuevo", 1, "btn", "btn-primary"], ["role", "alert", 1, "alert", "alert-danger", "d-flex", "justify-content-between", "align-items-center"], [1, "card", "shadow-sm"], [1, "card-header", "bg-white", "py-3"], [1, "row", "g-2", "align-items-center"], [1, "col-md-6"], ["type", "search", "placeholder", "Buscar por nombre, usuario, cargo...", "aria-label", "Buscar empleados", 1, "form-control", 3, "input", "value"], [1, "col-md-auto"], ["role", "group", "aria-label", "Filtrar por estado", 1, "btn-group", "btn-group-sm"], ["type", "button", 1, "btn", 3, "btn-primary", "btn-outline-secondary"], [1, "card-body", "p-0"], ["role", "status", "aria-live", "polite", 1, "d-flex", "justify-content-center", "py-5"], [1, "table-responsive"], [1, "card-footer", "text-muted", "small"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-danger", 3, "click"], ["type", "button", 1, "btn", 3, "click"], [1, "spinner-border", "text-primary"], [1, "visually-hidden"], [1, "table", "table-hover", "align-middle", "mb-0"], [1, "table-light"], ["scope", "col"], ["scope", "col", 1, "text-end"], [1, "fw-semibold"], [1, "text-muted"], [1, "badge", "bg-light", "text-dark", "border", "me-1"], [1, "badge"], [1, "text-end"], [1, "btn-group", "btn-group-sm"], ["type", "button", 1, "btn", "btn-outline-primary", 3, "click"], ["colspan", "9", 1, "text-center", "py-5", "text-muted"]], template: function EmpleadosListaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
      \u0275\u0275text(4, "Empleados");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6, "Gesti\xF3n de usuarios del sistema");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "a", 4);
      \u0275\u0275text(8, " + Nuevo empleado ");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(9, EmpleadosListaComponent_Conditional_9_Template, 5, 1, "div", 5);
      \u0275\u0275elementStart(10, "div", 6)(11, "div", 7)(12, "div", 8)(13, "div", 9)(14, "input", 10);
      \u0275\u0275listener("input", function EmpleadosListaComponent_Template_input_input_14_listener($event) {
        return ctx.filtro.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 11)(16, "div", 12);
      \u0275\u0275repeaterCreate(17, EmpleadosListaComponent_For_18_Template, 2, 5, "button", 13, _forTrack0);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(19, "div", 14);
      \u0275\u0275template(20, EmpleadosListaComponent_Conditional_20_Template, 4, 0, "div", 15)(21, EmpleadosListaComponent_Conditional_21_Template, 26, 1, "div", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275template(22, EmpleadosListaComponent_Conditional_22_Template, 2, 2, "div", 17);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275conditional(ctx.error() ? 9 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.filtro());
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.filtrosEstado);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.cargando() ? 20 : 21);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.cargando() && ctx.empleados().length > 0 ? 22 : -1);
    }
  }, dependencies: [RouterLink], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmpleadosListaComponent, [{
    type: Component,
    args: [{
      selector: "app-empleados-lista",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [RouterLink],
      template: `
    <div class="container-fluid py-4">

      <!-- Encabezado -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="h3 mb-0">Empleados</h1>
          <p class="text-muted small mb-0">Gesti\xF3n de usuarios del sistema</p>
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
                    <th scope="col">Tel\xE9fono</th>
                    <th scope="col">Contrataci\xF3n</th>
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
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EmpleadosListaComponent, { className: "EmpleadosListaComponent", filePath: "src/app/features/empleados/pages/lista/empleados-lista.component.ts", lineNumber: 179 });
})();
export {
  EmpleadosListaComponent
};
//# sourceMappingURL=chunk-AWOMMNVC.js.map
