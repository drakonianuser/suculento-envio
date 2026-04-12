import {
  PlantaService
} from "./chunk-E42AKTJN.js";
import {
  AuthService
} from "./chunk-IP5QFNTY.js";
import "./chunk-Z3DSTD3Y.js";
import {
  ChangeDetectionStrategy,
  Component,
  DecimalPipe,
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

// src/app/features/plantas/pages/lista/plantas-lista.component.ts
var _forTrack0 = ($index, $item) => $item.idPlanta;
function PlantasListaComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 4);
    \u0275\u0275text(1, "+ Nueva planta");
    \u0275\u0275elementEnd();
  }
}
function PlantasListaComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 18);
    \u0275\u0275listener("click", function PlantasListaComponent_Conditional_8_Template_button_click_3_listener() {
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
function PlantasListaComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 19)(2, "span", 20);
    \u0275\u0275text(3, "Cargando plantas...");
    \u0275\u0275elementEnd()()();
  }
}
function PlantasListaComponent_Conditional_20_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 24);
    \u0275\u0275text(1, "Acciones");
    \u0275\u0275elementEnd();
  }
}
function PlantasListaComponent_Conditional_20_For_19_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const planta_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(planta_r3.nombreCientifico);
  }
}
function PlantasListaComponent_Conditional_20_For_19_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const planta_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(planta_r3.tipo);
  }
}
function PlantasListaComponent_Conditional_20_For_19_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function PlantasListaComponent_Conditional_20_For_19_Conditional_18_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 36);
    \u0275\u0275listener("click", function PlantasListaComponent_Conditional_20_For_19_Conditional_18_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const planta_r3 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editar(planta_r3.idPlanta));
    });
    \u0275\u0275text(1, " Editar ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const planta_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275attribute("aria-label", "Editar " + planta_r3.nombreComun);
  }
}
function PlantasListaComponent_Conditional_20_For_19_Conditional_18_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function PlantasListaComponent_Conditional_20_For_19_Conditional_18_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const planta_r3 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.eliminar(planta_r3));
    });
    \u0275\u0275text(1, " Eliminar ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const planta_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275attribute("aria-label", "Eliminar " + planta_r3.nombreComun);
  }
}
function PlantasListaComponent_Conditional_20_For_19_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32)(1, "div", 33);
    \u0275\u0275template(2, PlantasListaComponent_Conditional_20_For_19_Conditional_18_Conditional_2_Template, 2, 1, "button", 34)(3, PlantasListaComponent_Conditional_20_For_19_Conditional_18_Conditional_3_Template, 2, 1, "button", 35);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.authService.canUpdate("/inventario/plantas/nuevo") ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.authService.canDelete("/inventario/plantas/nuevo") ? 3 : -1);
  }
}
function PlantasListaComponent_Conditional_20_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 26);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, PlantasListaComponent_Conditional_20_For_19_Conditional_4_Template, 2, 1, "small", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275template(6, PlantasListaComponent_Conditional_20_For_19_Conditional_6_Template, 2, 1, "span", 28)(7, PlantasListaComponent_Conditional_20_For_19_Conditional_7_Template, 2, 0, "span", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 26);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td")(12, "span", 30);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td", 29);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td", 31);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, PlantasListaComponent_Conditional_20_For_19_Conditional_18_Template, 4, 2, "td", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const planta_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("table-warning", planta_r3.stock <= planta_r3.stockMinimo);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(planta_r3.nombreComun);
    \u0275\u0275advance();
    \u0275\u0275conditional(planta_r3.nombreCientifico ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(planta_r3.tipo ? 6 : 7);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("$", \u0275\u0275pipeBind2(10, 14, planta_r3.precio, "1.2-2"), "");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("bg-danger", planta_r3.stock <= planta_r3.stockMinimo)("bg-success", planta_r3.stock > planta_r3.stockMinimo);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", planta_r3.stock, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(planta_r3.stockMinimo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(planta_r3.fechaIngreso);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.puedeEditar() ? 18 : -1);
  }
}
function PlantasListaComponent_Conditional_20_ForEmpty_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 38);
    \u0275\u0275text(2, " No se encontraron plantas ");
    \u0275\u0275elementEnd()();
  }
}
function PlantasListaComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "table", 21)(2, "thead", 22)(3, "tr")(4, "th", 23);
    \u0275\u0275text(5, "Nombre");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 23);
    \u0275\u0275text(7, "Tipo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 23);
    \u0275\u0275text(9, "Precio");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 23);
    \u0275\u0275text(11, "Stock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 23);
    \u0275\u0275text(13, "M\xEDn.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 23);
    \u0275\u0275text(15, "Ingreso");
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, PlantasListaComponent_Conditional_20_Conditional_16_Template, 2, 0, "th", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275repeaterCreate(18, PlantasListaComponent_Conditional_20_For_19_Template, 19, 17, "tr", 25, _forTrack0, false, PlantasListaComponent_Conditional_20_ForEmpty_20_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(16);
    \u0275\u0275conditional(ctx_r1.puedeEditar() ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.plantasFiltradas());
  }
}
function PlantasListaComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" Mostrando ", ctx_r1.plantasFiltradas().length, " de ", ctx_r1.plantas().length, " plantas ");
  }
}
var PlantasListaComponent = class _PlantasListaComponent {
  service = inject(PlantaService);
  router = inject(Router);
  authService = inject(AuthService);
  plantas = signal([]);
  cargando = signal(true);
  error = signal(null);
  filtro = signal("");
  soloStockBajo = signal(false);
  puedeEditar = computed(() => this.authService.canUpdate("/inventario/plantas/nuevo") || this.authService.canDelete("/inventario/plantas/nuevo"));
  plantasFiltradas = computed(() => {
    const texto = this.filtro().toLowerCase().trim();
    const stockBajo = this.soloStockBajo();
    return this.plantas().filter((p) => {
      const matchStock = !stockBajo || p.stock <= p.stockMinimo;
      if (!texto)
        return matchStock;
      const matchTexto = p.nombreComun.toLowerCase().includes(texto) || (p.nombreCientifico ?? "").toLowerCase().includes(texto) || (p.tipo ?? "").toLowerCase().includes(texto);
      return matchStock && matchTexto;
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
        this.plantas.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set("Error al cargar el inventario. Intenta nuevamente.");
        this.cargando.set(false);
      }
    });
  }
  toggleStockBajo() {
    this.soloStockBajo.set(!this.soloStockBajo());
  }
  editar(id) {
    this.router.navigate(["/plantas", id, "editar"]);
  }
  eliminar(planta) {
    if (!confirm(`\xBFEliminar "${planta.nombreComun}"? Esta acci\xF3n no se puede deshacer.`))
      return;
    this.service.delete(planta.idPlanta).subscribe({
      next: () => this.plantas.update((lista) => lista.filter((p) => p.idPlanta !== planta.idPlanta)),
      error: () => this.error.set("Error al eliminar la planta.")
    });
  }
  static \u0275fac = function PlantasListaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PlantasListaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlantasListaComponent, selectors: [["app-plantas-lista"]], decls: 22, vars: 9, consts: [[1, "container-fluid", "py-4"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-4"], [1, "h3", "mb-0"], [1, "text-muted", "small", "mb-0"], ["routerLink", "nuevo", 1, "btn", "btn-success"], ["role", "alert", 1, "alert", "alert-danger", "d-flex", "justify-content-between", "align-items-center"], [1, "card", "shadow-sm"], [1, "card-header", "bg-white", "py-3"], [1, "row", "g-2", "align-items-center"], [1, "col-md-6"], ["type", "search", "placeholder", "Buscar por nombre, tipo...", "aria-label", "Buscar plantas", 1, "form-control", 3, "input", "value"], [1, "col-md-auto"], ["role", "group", "aria-label", "Filtrar por stock", 1, "btn-group", "btn-group-sm"], ["type", "button", 1, "btn", 3, "click"], [1, "card-body", "p-0"], ["role", "status", "aria-live", "polite", 1, "d-flex", "justify-content-center", "py-5"], [1, "table-responsive"], [1, "card-footer", "text-muted", "small"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-danger", 3, "click"], [1, "spinner-border", "text-success"], [1, "visually-hidden"], [1, "table", "table-hover", "align-middle", "mb-0"], [1, "table-light"], ["scope", "col"], ["scope", "col", 1, "text-end"], [3, "table-warning"], [1, "fw-semibold"], [1, "text-muted", "fst-italic"], [1, "badge", "bg-success-subtle", "text-success"], [1, "text-muted"], [1, "badge"], [1, "text-muted", "small"], [1, "text-end"], [1, "btn-group", "btn-group-sm"], ["type", "button", 1, "btn", "btn-outline-primary"], ["type", "button", 1, "btn", "btn-outline-danger"], ["type", "button", 1, "btn", "btn-outline-primary", 3, "click"], ["type", "button", 1, "btn", "btn-outline-danger", 3, "click"], ["colspan", "7", 1, "text-center", "py-5", "text-muted"]], template: function PlantasListaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
      \u0275\u0275text(4, "Inventario de Plantas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6, "Gesti\xF3n del cat\xE1logo de plantas");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(7, PlantasListaComponent_Conditional_7_Template, 2, 0, "a", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275template(8, PlantasListaComponent_Conditional_8_Template, 5, 1, "div", 5);
      \u0275\u0275elementStart(9, "div", 6)(10, "div", 7)(11, "div", 8)(12, "div", 9)(13, "input", 10);
      \u0275\u0275listener("input", function PlantasListaComponent_Template_input_input_13_listener($event) {
        return ctx.filtro.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "div", 11)(15, "div", 12)(16, "button", 13);
      \u0275\u0275listener("click", function PlantasListaComponent_Template_button_click_16_listener() {
        return ctx.toggleStockBajo();
      });
      \u0275\u0275text(17, " Stock bajo ");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(18, "div", 14);
      \u0275\u0275template(19, PlantasListaComponent_Conditional_19_Template, 4, 0, "div", 15)(20, PlantasListaComponent_Conditional_20_Template, 21, 2, "div", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275template(21, PlantasListaComponent_Conditional_21_Template, 2, 2, "div", 17);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.authService.canCreate("/inventario/plantas/nuevo") ? 7 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 8 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("value", ctx.filtro());
      \u0275\u0275advance(3);
      \u0275\u0275classProp("btn-success", ctx.soloStockBajo())("btn-outline-secondary", !ctx.soloStockBajo());
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.cargando() ? 19 : 20);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.cargando() && ctx.plantas().length > 0 ? 21 : -1);
    }
  }, dependencies: [RouterLink, DecimalPipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PlantasListaComponent, [{
    type: Component,
    args: [{
      selector: "app-plantas-lista",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [RouterLink, DecimalPipe],
      template: `
    <div class="container-fluid py-4">

      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="h3 mb-0">Inventario de Plantas</h1>
          <p class="text-muted small mb-0">Gesti\xF3n del cat\xE1logo de plantas</p>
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
                    <th scope="col">M\xEDn.</th>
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
                          <span class="text-muted">\u2014</span>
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
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlantasListaComponent, { className: "PlantasListaComponent", filePath: "src/app/features/plantas/pages/lista/plantas-lista.component.ts", lineNumber: 169 });
})();
export {
  PlantasListaComponent
};
//# sourceMappingURL=chunk-KPBVA4LD.js.map
