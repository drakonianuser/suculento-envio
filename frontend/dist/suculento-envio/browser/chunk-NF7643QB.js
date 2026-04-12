import {
  ProveedorService
} from "./chunk-7S54UNEN.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  NumberValueAccessor,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-LWS4H5CN.js";
import {
  PlantaService
} from "./chunk-E42AKTJN.js";
import "./chunk-Z3DSTD3Y.js";
import {
  ActivatedRoute,
  ChangeDetectionStrategy,
  Component,
  Router,
  RouterLink,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-B7NUSJ44.js";
import "./chunk-VUJOFXKG.js";

// src/app/features/plantas/pages/formulario/plantas-formulario.component.ts
var _forTrack0 = ($index, $item) => $item.idProveedor;
function PlantasFormularioComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function PlantasFormularioComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function PlantasFormularioComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function PlantasFormularioComponent_For_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r2 = ctx.$implicit;
    \u0275\u0275property("ngValue", p_r2.idProveedor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r2.nombreEmpresa);
  }
}
function PlantasFormularioComponent_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275text(1, "Requerido y mayor a 0");
    \u0275\u0275elementEnd();
  }
}
function PlantasFormularioComponent_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function PlantasFormularioComponent_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 42);
  }
}
var PlantasFormularioComponent = class _PlantasFormularioComponent {
  fb = inject(FormBuilder);
  service = inject(PlantaService);
  proveedorService = inject(ProveedorService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  modoEdicion = signal(false);
  cargando = signal(false);
  error = signal(null);
  proveedores = signal([]);
  plantaId = null;
  form = this.fb.nonNullable.group({
    nombreComun: ["", Validators.required],
    nombreCientifico: [""],
    tipo: [""],
    precio: [0, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    stockMinimo: [0],
    descripcion: [""],
    cuidados: [""],
    fechaIngreso: ["", Validators.required],
    idProveedor: [null]
  });
  ngOnInit() {
    this.proveedorService.getAll().subscribe({
      next: (data) => this.proveedores.set(data)
    });
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.modoEdicion.set(true);
      this.plantaId = Number(id);
      this.cargando.set(true);
      this.service.getById(this.plantaId).subscribe({
        next: (p) => {
          this.form.patchValue({
            nombreComun: p.nombreComun,
            nombreCientifico: p.nombreCientifico ?? "",
            tipo: p.tipo ?? "",
            precio: p.precio,
            stock: p.stock,
            stockMinimo: p.stockMinimo,
            descripcion: p.descripcion ?? "",
            cuidados: p.cuidados ?? "",
            fechaIngreso: p.fechaIngreso,
            idProveedor: p.idProveedor ?? null
          });
          this.cargando.set(false);
        },
        error: () => {
          this.error.set("No se pudo cargar la planta.");
          this.cargando.set(false);
        }
      });
    }
  }
  invalid(campo) {
    const c = this.form.get(campo);
    return !!(c?.invalid && c?.touched);
  }
  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.cargando.set(true);
    this.error.set(null);
    const val = this.form.getRawValue();
    const body = {
      nombreComun: val.nombreComun,
      nombreCientifico: val.nombreCientifico || void 0,
      tipo: val.tipo || void 0,
      precio: val.precio,
      stock: val.stock,
      stockMinimo: val.stockMinimo,
      descripcion: val.descripcion || void 0,
      cuidados: val.cuidados || void 0,
      fechaIngreso: val.fechaIngreso,
      idProveedor: val.idProveedor ?? void 0
    };
    const op = this.modoEdicion() ? this.service.update(this.plantaId, body) : this.service.create(body);
    op.subscribe({
      next: () => this.router.navigate(["/plantas"]),
      error: (err) => {
        this.error.set(err?.error?.message ?? "Error al guardar la planta.");
        this.cargando.set(false);
      }
    });
  }
  static \u0275fac = function PlantasFormularioComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PlantasFormularioComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PlantasFormularioComponent, selectors: [["app-plantas-formulario"]], decls: 83, vars: 19, consts: [[1, "container-fluid", "py-4", 2, "max-width", "800px"], [1, "d-flex", "align-items-center", "gap-3", "mb-4"], ["routerLink", "/plantas", 1, "btn", "btn-outline-secondary", "btn-sm"], [1, "h3", "mb-0"], ["role", "alert", 1, "alert", "alert-danger"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "card", "shadow-sm", "mb-3"], [1, "card-header", "bg-white", "fw-semibold"], [1, "card-body"], [1, "row", "g-3"], [1, "col-md-6"], ["for", "nombreComun", 1, "form-label"], [1, "text-danger"], ["id", "nombreComun", "type", "text", "formControlName", "nombreComun", 1, "form-control"], [1, "invalid-feedback"], ["for", "nombreCientifico", 1, "form-label"], ["id", "nombreCientifico", "type", "text", "formControlName", "nombreCientifico", 1, "form-control", "fst-italic"], [1, "col-md-4"], ["for", "tipo", 1, "form-label"], ["id", "tipo", "type", "text", "formControlName", "tipo", "placeholder", "Ej: Suculenta, Cactus...", 1, "form-control"], ["for", "fechaIngreso", 1, "form-label"], ["id", "fechaIngreso", "type", "date", "formControlName", "fechaIngreso", 1, "form-control"], ["for", "idProveedor", 1, "form-label"], ["id", "idProveedor", "formControlName", "idProveedor", 1, "form-select"], [3, "ngValue"], [1, "col-12"], ["for", "descripcion", 1, "form-label"], ["id", "descripcion", "rows", "2", "formControlName", "descripcion", 1, "form-control"], ["for", "cuidados", 1, "form-label"], ["id", "cuidados", "rows", "2", "formControlName", "cuidados", 1, "form-control"], [1, "card", "shadow-sm", "mb-4"], ["for", "precio", 1, "form-label"], [1, "input-group"], [1, "input-group-text"], ["id", "precio", "type", "number", "min", "0", "step", "0.01", "formControlName", "precio", 1, "form-control"], [1, "invalid-feedback", "d-block"], ["for", "stock", 1, "form-label"], ["id", "stock", "type", "number", "min", "0", "formControlName", "stock", 1, "form-control"], ["for", "stockMinimo", 1, "form-label"], ["id", "stockMinimo", "type", "number", "min", "0", "formControlName", "stockMinimo", 1, "form-control"], [1, "d-flex", "gap-2"], ["type", "submit", 1, "btn", "btn-success", 3, "disabled"], ["aria-hidden", "true", 1, "spinner-border", "spinner-border-sm", "me-1"], ["routerLink", "/plantas", 1, "btn", "btn-outline-secondary"]], template: function PlantasFormularioComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "a", 2);
      \u0275\u0275text(3, "\u2190 Volver");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h1", 3);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(6, PlantasFormularioComponent_Conditional_6_Template, 2, 1, "div", 4);
      \u0275\u0275elementStart(7, "form", 5);
      \u0275\u0275listener("ngSubmit", function PlantasFormularioComponent_Template_form_ngSubmit_7_listener() {
        return ctx.guardar();
      });
      \u0275\u0275elementStart(8, "div", 6)(9, "div", 7);
      \u0275\u0275text(10, "Informaci\xF3n general");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 8)(12, "div", 9)(13, "div", 10)(14, "label", 11);
      \u0275\u0275text(15, "Nombre com\xFAn ");
      \u0275\u0275elementStart(16, "span", 12);
      \u0275\u0275text(17, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(18, "input", 13);
      \u0275\u0275template(19, PlantasFormularioComponent_Conditional_19_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "div", 10)(21, "label", 15);
      \u0275\u0275text(22, "Nombre cient\xEDfico");
      \u0275\u0275elementEnd();
      \u0275\u0275element(23, "input", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 17)(25, "label", 18);
      \u0275\u0275text(26, "Tipo");
      \u0275\u0275elementEnd();
      \u0275\u0275element(27, "input", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 17)(29, "label", 20);
      \u0275\u0275text(30, "Fecha de ingreso ");
      \u0275\u0275elementStart(31, "span", 12);
      \u0275\u0275text(32, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(33, "input", 21);
      \u0275\u0275template(34, PlantasFormularioComponent_Conditional_34_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "div", 17)(36, "label", 22);
      \u0275\u0275text(37, "Proveedor");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "select", 23)(39, "option", 24);
      \u0275\u0275text(40, "Sin proveedor");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(41, PlantasFormularioComponent_For_42_Template, 2, 2, "option", 24, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "div", 25)(44, "label", 26);
      \u0275\u0275text(45, "Descripci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275element(46, "textarea", 27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "div", 25)(48, "label", 28);
      \u0275\u0275text(49, "Cuidados");
      \u0275\u0275elementEnd();
      \u0275\u0275element(50, "textarea", 29);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(51, "div", 30)(52, "div", 7);
      \u0275\u0275text(53, "Precio e inventario");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "div", 8)(55, "div", 9)(56, "div", 17)(57, "label", 31);
      \u0275\u0275text(58, "Precio ");
      \u0275\u0275elementStart(59, "span", 12);
      \u0275\u0275text(60, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(61, "div", 32)(62, "span", 33);
      \u0275\u0275text(63, "$");
      \u0275\u0275elementEnd();
      \u0275\u0275element(64, "input", 34);
      \u0275\u0275elementEnd();
      \u0275\u0275template(65, PlantasFormularioComponent_Conditional_65_Template, 2, 0, "div", 35);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "div", 17)(67, "label", 36);
      \u0275\u0275text(68, "Stock actual ");
      \u0275\u0275elementStart(69, "span", 12);
      \u0275\u0275text(70, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(71, "input", 37);
      \u0275\u0275template(72, PlantasFormularioComponent_Conditional_72_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(73, "div", 17)(74, "label", 38);
      \u0275\u0275text(75, "Stock m\xEDnimo");
      \u0275\u0275elementEnd();
      \u0275\u0275element(76, "input", 39);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(77, "div", 40)(78, "button", 41);
      \u0275\u0275template(79, PlantasFormularioComponent_Conditional_79_Template, 1, 0, "span", 42);
      \u0275\u0275text(80);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(81, "a", 43);
      \u0275\u0275text(82, "Cancelar");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.modoEdicion() ? "Editar planta" : "Nueva planta");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 6 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.form);
      \u0275\u0275advance(11);
      \u0275\u0275classProp("is-invalid", ctx.invalid("nombreComun"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("nombreComun") ? 19 : -1);
      \u0275\u0275advance(14);
      \u0275\u0275classProp("is-invalid", ctx.invalid("fechaIngreso"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("fechaIngreso") ? 34 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.proveedores());
      \u0275\u0275advance(23);
      \u0275\u0275classProp("is-invalid", ctx.invalid("precio"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("precio") ? 65 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275classProp("is-invalid", ctx.invalid("stock"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("stock") ? 72 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275property("disabled", ctx.cargando());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cargando() ? 79 : -1);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.modoEdicion() ? "Guardar cambios" : "Crear planta", " ");
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, RouterLink], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PlantasFormularioComponent, [{
    type: Component,
    args: [{
      selector: "app-plantas-formulario",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [ReactiveFormsModule, RouterLink],
      template: `
    <div class="container-fluid py-4" style="max-width: 800px;">
      <div class="d-flex align-items-center gap-3 mb-4">
        <a routerLink="/plantas" class="btn btn-outline-secondary btn-sm">\u2190 Volver</a>
        <h1 class="h3 mb-0">{{ modoEdicion() ? 'Editar planta' : 'Nueva planta' }}</h1>
      </div>

      @if (error()) {
        <div class="alert alert-danger" role="alert">{{ error() }}</div>
      }

      <form [formGroup]="form" (ngSubmit)="guardar()" novalidate>

        <div class="card shadow-sm mb-3">
          <div class="card-header bg-white fw-semibold">Informaci\xF3n general</div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-6">
                <label for="nombreComun" class="form-label">Nombre com\xFAn <span class="text-danger">*</span></label>
                <input id="nombreComun" type="text" class="form-control"
                  [class.is-invalid]="invalid('nombreComun')"
                  formControlName="nombreComun" />
                @if (invalid('nombreComun')) {
                  <div class="invalid-feedback">Requerido</div>
                }
              </div>
              <div class="col-md-6">
                <label for="nombreCientifico" class="form-label">Nombre cient\xEDfico</label>
                <input id="nombreCientifico" type="text" class="form-control fst-italic"
                  formControlName="nombreCientifico" />
              </div>
              <div class="col-md-4">
                <label for="tipo" class="form-label">Tipo</label>
                <input id="tipo" type="text" class="form-control"
                  formControlName="tipo" placeholder="Ej: Suculenta, Cactus..." />
              </div>
              <div class="col-md-4">
                <label for="fechaIngreso" class="form-label">Fecha de ingreso <span class="text-danger">*</span></label>
                <input id="fechaIngreso" type="date" class="form-control"
                  [class.is-invalid]="invalid('fechaIngreso')"
                  formControlName="fechaIngreso" />
                @if (invalid('fechaIngreso')) {
                  <div class="invalid-feedback">Requerido</div>
                }
              </div>
              <div class="col-md-4">
                <label for="idProveedor" class="form-label">Proveedor</label>
                <select id="idProveedor" class="form-select" formControlName="idProveedor">
                  <option [ngValue]="null">Sin proveedor</option>
                  @for (p of proveedores(); track p.idProveedor) {
                    <option [ngValue]="p.idProveedor">{{ p.nombreEmpresa }}</option>
                  }
                </select>
              </div>
              <div class="col-12">
                <label for="descripcion" class="form-label">Descripci\xF3n</label>
                <textarea id="descripcion" class="form-control" rows="2"
                  formControlName="descripcion"></textarea>
              </div>
              <div class="col-12">
                <label for="cuidados" class="form-label">Cuidados</label>
                <textarea id="cuidados" class="form-control" rows="2"
                  formControlName="cuidados"></textarea>
              </div>
            </div>
          </div>
        </div>

        <div class="card shadow-sm mb-4">
          <div class="card-header bg-white fw-semibold">Precio e inventario</div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-4">
                <label for="precio" class="form-label">Precio <span class="text-danger">*</span></label>
                <div class="input-group">
                  <span class="input-group-text">$</span>
                  <input id="precio" type="number" min="0" step="0.01" class="form-control"
                    [class.is-invalid]="invalid('precio')"
                    formControlName="precio" />
                </div>
                @if (invalid('precio')) {
                  <div class="invalid-feedback d-block">Requerido y mayor a 0</div>
                }
              </div>
              <div class="col-md-4">
                <label for="stock" class="form-label">Stock actual <span class="text-danger">*</span></label>
                <input id="stock" type="number" min="0" class="form-control"
                  [class.is-invalid]="invalid('stock')"
                  formControlName="stock" />
                @if (invalid('stock')) {
                  <div class="invalid-feedback">Requerido</div>
                }
              </div>
              <div class="col-md-4">
                <label for="stockMinimo" class="form-label">Stock m\xEDnimo</label>
                <input id="stockMinimo" type="number" min="0" class="form-control"
                  formControlName="stockMinimo" />
              </div>
            </div>
          </div>
        </div>

        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-success" [disabled]="cargando()">
            @if (cargando()) {
              <span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
            }
            {{ modoEdicion() ? 'Guardar cambios' : 'Crear planta' }}
          </button>
          <a routerLink="/plantas" class="btn btn-outline-secondary">Cancelar</a>
        </div>

      </form>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PlantasFormularioComponent, { className: "PlantasFormularioComponent", filePath: "src/app/features/plantas/pages/formulario/plantas-formulario.component.ts", lineNumber: 135 });
})();
export {
  PlantasFormularioComponent
};
//# sourceMappingURL=chunk-NF7643QB.js.map
