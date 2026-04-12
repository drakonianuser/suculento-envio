import {
  ProveedorService
} from "./chunk-7S54UNEN.js";
import {
  CatalogoService
} from "./chunk-UXDXW53S.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-LWS4H5CN.js";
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
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-B7NUSJ44.js";
import "./chunk-VUJOFXKG.js";

// src/app/features/proveedores/pages/formulario/proveedores-formulario.component.ts
var _forTrack0 = ($index, $item) => $item.idDocumentoIdentidad;
function ProveedoresFormularioComponent_Conditional_6_Template(rf, ctx) {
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
function ProveedoresFormularioComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function ProveedoresFormularioComponent_For_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r2 = ctx.$implicit;
    \u0275\u0275property("ngValue", d_r2.idDocumentoIdentidad);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", d_r2.nombre, " (", d_r2.abreviatura, ")");
  }
}
function ProveedoresFormularioComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function ProveedoresFormularioComponent_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function ProveedoresFormularioComponent_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function ProveedoresFormularioComponent_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Correo inv\xE1lido");
    \u0275\u0275elementEnd();
  }
}
function ProveedoresFormularioComponent_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 34);
  }
}
var ProveedoresFormularioComponent = class _ProveedoresFormularioComponent {
  fb = inject(FormBuilder);
  service = inject(ProveedorService);
  catalogoService = inject(CatalogoService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  modoEdicion = signal(false);
  cargando = signal(false);
  error = signal(null);
  documentos = signal([]);
  proveedorId = null;
  form = this.fb.nonNullable.group({
    nombreEmpresa: ["", Validators.required],
    nombreContacto: [""],
    idDocumento: [null, Validators.required],
    numeroDocumento: ["", Validators.required],
    telefono: ["", Validators.required],
    correo: ["", Validators.email],
    direccion: [""]
  });
  ngOnInit() {
    this.catalogoService.getTiposDocumento().subscribe({
      next: (data) => this.documentos.set(data)
    });
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.modoEdicion.set(true);
      this.proveedorId = Number(id);
      this.cargando.set(true);
      this.service.getById(this.proveedorId).subscribe({
        next: (p) => {
          this.form.patchValue({
            nombreEmpresa: p.nombreEmpresa,
            nombreContacto: p.nombreContacto ?? "",
            idDocumento: p.idDocumento,
            numeroDocumento: p.numeroDocumento,
            telefono: p.telefono,
            correo: p.correo ?? "",
            direccion: p.direccion ?? ""
          });
          this.cargando.set(false);
        },
        error: () => {
          this.error.set("No se pudo cargar el proveedor.");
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
      nombreEmpresa: val.nombreEmpresa,
      nombreContacto: val.nombreContacto || void 0,
      idDocumento: val.idDocumento,
      numeroDocumento: val.numeroDocumento,
      telefono: val.telefono,
      correo: val.correo || void 0,
      direccion: val.direccion || void 0
    };
    const op = this.modoEdicion() ? this.service.update(this.proveedorId, body) : this.service.create(body);
    op.subscribe({
      next: () => this.router.navigate(["/proveedores"]),
      error: (err) => {
        this.error.set(err?.error?.message ?? "Error al guardar el proveedor.");
        this.cargando.set(false);
      }
    });
  }
  static \u0275fac = function ProveedoresFormularioComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProveedoresFormularioComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProveedoresFormularioComponent, selectors: [["app-proveedores-formulario"]], decls: 69, vars: 22, consts: [[1, "container-fluid", "py-4", 2, "max-width", "720px"], [1, "d-flex", "align-items-center", "gap-3", "mb-4"], ["routerLink", "/proveedores", 1, "btn", "btn-outline-secondary", "btn-sm"], [1, "h3", "mb-0"], ["role", "alert", 1, "alert", "alert-danger"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "card", "shadow-sm", "mb-3"], [1, "card-header", "bg-white", "fw-semibold"], [1, "card-body"], [1, "row", "g-3"], [1, "col-md-6"], ["for", "nombreEmpresa", 1, "form-label"], [1, "text-danger"], ["id", "nombreEmpresa", "type", "text", "formControlName", "nombreEmpresa", 1, "form-control"], [1, "invalid-feedback"], ["for", "nombreContacto", 1, "form-label"], ["id", "nombreContacto", "type", "text", "formControlName", "nombreContacto", 1, "form-control"], [1, "col-md-4"], ["for", "idDocumento", 1, "form-label"], ["id", "idDocumento", "formControlName", "idDocumento", 1, "form-select"], [3, "ngValue"], [1, "col-md-8"], ["for", "numeroDocumento", 1, "form-label"], ["id", "numeroDocumento", "type", "text", "formControlName", "numeroDocumento", 1, "form-control"], [1, "card", "shadow-sm", "mb-4"], ["for", "telefono", 1, "form-label"], ["id", "telefono", "type", "tel", "formControlName", "telefono", 1, "form-control"], ["for", "correo", 1, "form-label"], ["id", "correo", "type", "email", "formControlName", "correo", 1, "form-control"], [1, "col-12"], ["for", "direccion", 1, "form-label"], ["id", "direccion", "type", "text", "formControlName", "direccion", 1, "form-control"], [1, "d-flex", "gap-2"], ["type", "submit", 1, "btn", "btn-success", 3, "disabled"], ["aria-hidden", "true", 1, "spinner-border", "spinner-border-sm", "me-1"], ["routerLink", "/proveedores", 1, "btn", "btn-outline-secondary"]], template: function ProveedoresFormularioComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "a", 2);
      \u0275\u0275text(3, "\u2190 Volver");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h1", 3);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(6, ProveedoresFormularioComponent_Conditional_6_Template, 2, 1, "div", 4);
      \u0275\u0275elementStart(7, "form", 5);
      \u0275\u0275listener("ngSubmit", function ProveedoresFormularioComponent_Template_form_ngSubmit_7_listener() {
        return ctx.guardar();
      });
      \u0275\u0275elementStart(8, "div", 6)(9, "div", 7);
      \u0275\u0275text(10, "Datos de la empresa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 8)(12, "div", 9)(13, "div", 10)(14, "label", 11);
      \u0275\u0275text(15, "Nombre de empresa ");
      \u0275\u0275elementStart(16, "span", 12);
      \u0275\u0275text(17, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(18, "input", 13);
      \u0275\u0275template(19, ProveedoresFormularioComponent_Conditional_19_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "div", 10)(21, "label", 15);
      \u0275\u0275text(22, "Persona de contacto");
      \u0275\u0275elementEnd();
      \u0275\u0275element(23, "input", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 17)(25, "label", 18);
      \u0275\u0275text(26, "Tipo de documento ");
      \u0275\u0275elementStart(27, "span", 12);
      \u0275\u0275text(28, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "select", 19)(30, "option", 20);
      \u0275\u0275text(31, "Seleccionar...");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(32, ProveedoresFormularioComponent_For_33_Template, 2, 3, "option", 20, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275template(34, ProveedoresFormularioComponent_Conditional_34_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "div", 21)(36, "label", 22);
      \u0275\u0275text(37, "N\xFAmero de documento ");
      \u0275\u0275elementStart(38, "span", 12);
      \u0275\u0275text(39, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(40, "input", 23);
      \u0275\u0275template(41, ProveedoresFormularioComponent_Conditional_41_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(42, "div", 24)(43, "div", 7);
      \u0275\u0275text(44, "Contacto");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "div", 8)(46, "div", 9)(47, "div", 10)(48, "label", 25);
      \u0275\u0275text(49, "Tel\xE9fono ");
      \u0275\u0275elementStart(50, "span", 12);
      \u0275\u0275text(51, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(52, "input", 26);
      \u0275\u0275template(53, ProveedoresFormularioComponent_Conditional_53_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "div", 10)(55, "label", 27);
      \u0275\u0275text(56, "Correo");
      \u0275\u0275elementEnd();
      \u0275\u0275element(57, "input", 28);
      \u0275\u0275template(58, ProveedoresFormularioComponent_Conditional_58_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "div", 29)(60, "label", 30);
      \u0275\u0275text(61, "Direcci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275element(62, "input", 31);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(63, "div", 32)(64, "button", 33);
      \u0275\u0275template(65, ProveedoresFormularioComponent_Conditional_65_Template, 1, 0, "span", 34);
      \u0275\u0275text(66);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "a", 35);
      \u0275\u0275text(68, "Cancelar");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.modoEdicion() ? "Editar proveedor" : "Nuevo proveedor");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 6 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.form);
      \u0275\u0275advance(11);
      \u0275\u0275classProp("is-invalid", ctx.invalid("nombreEmpresa"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("nombreEmpresa") ? 19 : -1);
      \u0275\u0275advance(10);
      \u0275\u0275classProp("is-invalid", ctx.invalid("idDocumento"));
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.documentos());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.invalid("idDocumento") ? 34 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275classProp("is-invalid", ctx.invalid("numeroDocumento"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("numeroDocumento") ? 41 : -1);
      \u0275\u0275advance(11);
      \u0275\u0275classProp("is-invalid", ctx.invalid("telefono"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("telefono") ? 53 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275classProp("is-invalid", ctx.invalid("correo"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("correo") ? 58 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275property("disabled", ctx.cargando());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cargando() ? 65 : -1);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.modoEdicion() ? "Guardar cambios" : "Crear proveedor", " ");
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProveedoresFormularioComponent, [{
    type: Component,
    args: [{
      selector: "app-proveedores-formulario",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [ReactiveFormsModule, RouterLink],
      template: `
    <div class="container-fluid py-4" style="max-width: 720px;">
      <div class="d-flex align-items-center gap-3 mb-4">
        <a routerLink="/proveedores" class="btn btn-outline-secondary btn-sm">\u2190 Volver</a>
        <h1 class="h3 mb-0">{{ modoEdicion() ? 'Editar proveedor' : 'Nuevo proveedor' }}</h1>
      </div>

      @if (error()) {
        <div class="alert alert-danger" role="alert">{{ error() }}</div>
      }

      <form [formGroup]="form" (ngSubmit)="guardar()" novalidate>

        <div class="card shadow-sm mb-3">
          <div class="card-header bg-white fw-semibold">Datos de la empresa</div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-6">
                <label for="nombreEmpresa" class="form-label">Nombre de empresa <span class="text-danger">*</span></label>
                <input id="nombreEmpresa" type="text" class="form-control"
                  [class.is-invalid]="invalid('nombreEmpresa')" formControlName="nombreEmpresa" />
                @if (invalid('nombreEmpresa')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-6">
                <label for="nombreContacto" class="form-label">Persona de contacto</label>
                <input id="nombreContacto" type="text" class="form-control" formControlName="nombreContacto" />
              </div>
              <div class="col-md-4">
                <label for="idDocumento" class="form-label">Tipo de documento <span class="text-danger">*</span></label>
                <select id="idDocumento" class="form-select"
                  [class.is-invalid]="invalid('idDocumento')" formControlName="idDocumento">
                  <option [ngValue]="null">Seleccionar...</option>
                  @for (d of documentos(); track d.idDocumentoIdentidad) {
                    <option [ngValue]="d.idDocumentoIdentidad">{{ d.nombre }} ({{ d.abreviatura }})</option>
                  }
                </select>
                @if (invalid('idDocumento')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-8">
                <label for="numeroDocumento" class="form-label">N\xFAmero de documento <span class="text-danger">*</span></label>
                <input id="numeroDocumento" type="text" class="form-control"
                  [class.is-invalid]="invalid('numeroDocumento')" formControlName="numeroDocumento" />
                @if (invalid('numeroDocumento')) { <div class="invalid-feedback">Requerido</div> }
              </div>
            </div>
          </div>
        </div>

        <div class="card shadow-sm mb-4">
          <div class="card-header bg-white fw-semibold">Contacto</div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-6">
                <label for="telefono" class="form-label">Tel\xE9fono <span class="text-danger">*</span></label>
                <input id="telefono" type="tel" class="form-control"
                  [class.is-invalid]="invalid('telefono')" formControlName="telefono" />
                @if (invalid('telefono')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-6">
                <label for="correo" class="form-label">Correo</label>
                <input id="correo" type="email" class="form-control"
                  [class.is-invalid]="invalid('correo')" formControlName="correo" />
                @if (invalid('correo')) { <div class="invalid-feedback">Correo inv\xE1lido</div> }
              </div>
              <div class="col-12">
                <label for="direccion" class="form-label">Direcci\xF3n</label>
                <input id="direccion" type="text" class="form-control" formControlName="direccion" />
              </div>
            </div>
          </div>
        </div>

        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-success" [disabled]="cargando()">
            @if (cargando()) {
              <span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
            }
            {{ modoEdicion() ? 'Guardar cambios' : 'Crear proveedor' }}
          </button>
          <a routerLink="/proveedores" class="btn btn-outline-secondary">Cancelar</a>
        </div>

      </form>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProveedoresFormularioComponent, { className: "ProveedoresFormularioComponent", filePath: "src/app/features/proveedores/pages/formulario/proveedores-formulario.component.ts", lineNumber: 104 });
})();
export {
  ProveedoresFormularioComponent
};
//# sourceMappingURL=chunk-2W4O35FE.js.map
