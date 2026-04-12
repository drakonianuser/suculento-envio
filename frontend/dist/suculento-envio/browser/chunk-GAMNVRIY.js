import {
  ClienteService
} from "./chunk-IRF7HE5L.js";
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

// src/app/features/clientes/pages/formulario/clientes-formulario.component.ts
var _forTrack0 = ($index, $item) => $item.idDocumentoIdentidad;
function ClientesFormularioComponent_Conditional_6_Template(rf, ctx) {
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
function ClientesFormularioComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function ClientesFormularioComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function ClientesFormularioComponent_For_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 24);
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
function ClientesFormularioComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function ClientesFormularioComponent_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function ClientesFormularioComponent_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function ClientesFormularioComponent_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Correo inv\xE1lido");
    \u0275\u0275elementEnd();
  }
}
function ClientesFormularioComponent_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function ClientesFormularioComponent_Conditional_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 38);
  }
}
var ClientesFormularioComponent = class _ClientesFormularioComponent {
  fb = inject(FormBuilder);
  service = inject(ClienteService);
  catalogoService = inject(CatalogoService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  modoEdicion = signal(false);
  cargando = signal(false);
  error = signal(null);
  documentos = signal([]);
  clienteId = null;
  form = this.fb.nonNullable.group({
    nombre: ["", Validators.required],
    segundoNombre: [""],
    apellido: ["", Validators.required],
    segundoApellido: [""],
    idDocumento: [null, Validators.required],
    numeroDocumento: ["", Validators.required],
    direccion: ["", Validators.required],
    telefonoContacto: ["", Validators.required],
    correo: ["", Validators.email]
  });
  ngOnInit() {
    this.catalogoService.getTiposDocumento().subscribe({
      next: (data) => this.documentos.set(data)
    });
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.modoEdicion.set(true);
      this.clienteId = Number(id);
      this.cargando.set(true);
      this.service.getById(this.clienteId).subscribe({
        next: (c) => {
          this.form.patchValue({
            nombre: c.nombre,
            segundoNombre: c.segundoNombre ?? "",
            apellido: c.apellido,
            segundoApellido: c.segundoApellido ?? "",
            idDocumento: c.idDocumento,
            numeroDocumento: c.numeroDocumento,
            direccion: c.direccion,
            telefonoContacto: c.telefonoContacto,
            correo: c.correo ?? ""
          });
          this.cargando.set(false);
        },
        error: () => {
          this.error.set("No se pudo cargar el cliente.");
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
      nombre: val.nombre,
      segundoNombre: val.segundoNombre || void 0,
      apellido: val.apellido,
      segundoApellido: val.segundoApellido || void 0,
      idDocumento: val.idDocumento,
      numeroDocumento: val.numeroDocumento,
      direccion: val.direccion,
      telefonoContacto: val.telefonoContacto,
      correo: val.correo || void 0
    };
    const op = this.modoEdicion() ? this.service.update(this.clienteId, body) : this.service.create(body);
    op.subscribe({
      next: () => this.router.navigate(["/clientes"]),
      error: (err) => {
        this.error.set(err?.error?.message ?? "Error al guardar el cliente.");
        this.cargando.set(false);
      }
    });
  }
  static \u0275fac = function ClientesFormularioComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClientesFormularioComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ClientesFormularioComponent, selectors: [["app-clientes-formulario"]], decls: 88, vars: 28, consts: [[1, "container-fluid", "py-4", 2, "max-width", "720px"], [1, "d-flex", "align-items-center", "gap-3", "mb-4"], ["routerLink", "/clientes", 1, "btn", "btn-outline-secondary", "btn-sm"], [1, "h3", "mb-0"], ["role", "alert", 1, "alert", "alert-danger"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "card", "shadow-sm", "mb-3"], [1, "card-header", "bg-white", "fw-semibold"], [1, "card-body"], [1, "row", "g-3"], [1, "col-md-6"], ["for", "nombre", 1, "form-label"], [1, "text-danger"], ["id", "nombre", "type", "text", "formControlName", "nombre", 1, "form-control"], [1, "invalid-feedback"], ["for", "segundoNombre", 1, "form-label"], ["id", "segundoNombre", "type", "text", "formControlName", "segundoNombre", 1, "form-control"], ["for", "apellido", 1, "form-label"], ["id", "apellido", "type", "text", "formControlName", "apellido", 1, "form-control"], ["for", "segundoApellido", 1, "form-label"], ["id", "segundoApellido", "type", "text", "formControlName", "segundoApellido", 1, "form-control"], [1, "col-md-4"], ["for", "idDocumento", 1, "form-label"], ["id", "idDocumento", "formControlName", "idDocumento", 1, "form-select"], [3, "ngValue"], [1, "col-md-8"], ["for", "numeroDocumento", 1, "form-label"], ["id", "numeroDocumento", "type", "text", "formControlName", "numeroDocumento", 1, "form-control"], [1, "card", "shadow-sm", "mb-4"], ["for", "telefonoContacto", 1, "form-label"], ["id", "telefonoContacto", "type", "tel", "formControlName", "telefonoContacto", 1, "form-control"], ["for", "correo", 1, "form-label"], ["id", "correo", "type", "email", "formControlName", "correo", 1, "form-control"], [1, "col-12"], ["for", "direccion", 1, "form-label"], ["id", "direccion", "type", "text", "formControlName", "direccion", 1, "form-control"], [1, "d-flex", "gap-2"], ["type", "submit", 1, "btn", "btn-success", 3, "disabled"], ["aria-hidden", "true", 1, "spinner-border", "spinner-border-sm", "me-1"], ["routerLink", "/clientes", 1, "btn", "btn-outline-secondary"]], template: function ClientesFormularioComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "a", 2);
      \u0275\u0275text(3, "\u2190 Volver");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h1", 3);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(6, ClientesFormularioComponent_Conditional_6_Template, 2, 1, "div", 4);
      \u0275\u0275elementStart(7, "form", 5);
      \u0275\u0275listener("ngSubmit", function ClientesFormularioComponent_Template_form_ngSubmit_7_listener() {
        return ctx.guardar();
      });
      \u0275\u0275elementStart(8, "div", 6)(9, "div", 7);
      \u0275\u0275text(10, "Datos personales");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 8)(12, "div", 9)(13, "div", 10)(14, "label", 11);
      \u0275\u0275text(15, "Primer nombre ");
      \u0275\u0275elementStart(16, "span", 12);
      \u0275\u0275text(17, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(18, "input", 13);
      \u0275\u0275template(19, ClientesFormularioComponent_Conditional_19_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "div", 10)(21, "label", 15);
      \u0275\u0275text(22, "Segundo nombre");
      \u0275\u0275elementEnd();
      \u0275\u0275element(23, "input", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 10)(25, "label", 17);
      \u0275\u0275text(26, "Primer apellido ");
      \u0275\u0275elementStart(27, "span", 12);
      \u0275\u0275text(28, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(29, "input", 18);
      \u0275\u0275template(30, ClientesFormularioComponent_Conditional_30_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "div", 10)(32, "label", 19);
      \u0275\u0275text(33, "Segundo apellido");
      \u0275\u0275elementEnd();
      \u0275\u0275element(34, "input", 20);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(35, "div", 6)(36, "div", 7);
      \u0275\u0275text(37, "Documento e identificaci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "div", 8)(39, "div", 9)(40, "div", 21)(41, "label", 22);
      \u0275\u0275text(42, "Tipo de documento ");
      \u0275\u0275elementStart(43, "span", 12);
      \u0275\u0275text(44, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(45, "select", 23)(46, "option", 24);
      \u0275\u0275text(47, "Seleccionar...");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(48, ClientesFormularioComponent_For_49_Template, 2, 3, "option", 24, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275template(50, ClientesFormularioComponent_Conditional_50_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "div", 25)(52, "label", 26);
      \u0275\u0275text(53, "N\xFAmero de documento ");
      \u0275\u0275elementStart(54, "span", 12);
      \u0275\u0275text(55, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(56, "input", 27);
      \u0275\u0275template(57, ClientesFormularioComponent_Conditional_57_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(58, "div", 28)(59, "div", 7);
      \u0275\u0275text(60, "Contacto");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "div", 8)(62, "div", 9)(63, "div", 10)(64, "label", 29);
      \u0275\u0275text(65, "Tel\xE9fono ");
      \u0275\u0275elementStart(66, "span", 12);
      \u0275\u0275text(67, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(68, "input", 30);
      \u0275\u0275template(69, ClientesFormularioComponent_Conditional_69_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "div", 10)(71, "label", 31);
      \u0275\u0275text(72, "Correo");
      \u0275\u0275elementEnd();
      \u0275\u0275element(73, "input", 32);
      \u0275\u0275template(74, ClientesFormularioComponent_Conditional_74_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "div", 33)(76, "label", 34);
      \u0275\u0275text(77, "Direcci\xF3n ");
      \u0275\u0275elementStart(78, "span", 12);
      \u0275\u0275text(79, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(80, "input", 35);
      \u0275\u0275template(81, ClientesFormularioComponent_Conditional_81_Template, 2, 0, "div", 14);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(82, "div", 36)(83, "button", 37);
      \u0275\u0275template(84, ClientesFormularioComponent_Conditional_84_Template, 1, 0, "span", 38);
      \u0275\u0275text(85);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(86, "a", 39);
      \u0275\u0275text(87, "Cancelar");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.modoEdicion() ? "Editar cliente" : "Nuevo cliente");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 6 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.form);
      \u0275\u0275advance(11);
      \u0275\u0275classProp("is-invalid", ctx.invalid("nombre"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("nombre") ? 19 : -1);
      \u0275\u0275advance(10);
      \u0275\u0275classProp("is-invalid", ctx.invalid("apellido"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("apellido") ? 30 : -1);
      \u0275\u0275advance(15);
      \u0275\u0275classProp("is-invalid", ctx.invalid("idDocumento"));
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.documentos());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.invalid("idDocumento") ? 50 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275classProp("is-invalid", ctx.invalid("numeroDocumento"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("numeroDocumento") ? 57 : -1);
      \u0275\u0275advance(11);
      \u0275\u0275classProp("is-invalid", ctx.invalid("telefonoContacto"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("telefonoContacto") ? 69 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275classProp("is-invalid", ctx.invalid("correo"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("correo") ? 74 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275classProp("is-invalid", ctx.invalid("direccion"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("direccion") ? 81 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.cargando());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cargando() ? 84 : -1);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.modoEdicion() ? "Guardar cambios" : "Crear cliente", " ");
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ClientesFormularioComponent, [{
    type: Component,
    args: [{
      selector: "app-clientes-formulario",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [ReactiveFormsModule, RouterLink],
      template: `
    <div class="container-fluid py-4" style="max-width: 720px;">
      <div class="d-flex align-items-center gap-3 mb-4">
        <a routerLink="/clientes" class="btn btn-outline-secondary btn-sm">\u2190 Volver</a>
        <h1 class="h3 mb-0">{{ modoEdicion() ? 'Editar cliente' : 'Nuevo cliente' }}</h1>
      </div>

      @if (error()) {
        <div class="alert alert-danger" role="alert">{{ error() }}</div>
      }

      <form [formGroup]="form" (ngSubmit)="guardar()" novalidate>

        <div class="card shadow-sm mb-3">
          <div class="card-header bg-white fw-semibold">Datos personales</div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-6">
                <label for="nombre" class="form-label">Primer nombre <span class="text-danger">*</span></label>
                <input id="nombre" type="text" class="form-control"
                  [class.is-invalid]="invalid('nombre')" formControlName="nombre" />
                @if (invalid('nombre')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-6">
                <label for="segundoNombre" class="form-label">Segundo nombre</label>
                <input id="segundoNombre" type="text" class="form-control" formControlName="segundoNombre" />
              </div>
              <div class="col-md-6">
                <label for="apellido" class="form-label">Primer apellido <span class="text-danger">*</span></label>
                <input id="apellido" type="text" class="form-control"
                  [class.is-invalid]="invalid('apellido')" formControlName="apellido" />
                @if (invalid('apellido')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-6">
                <label for="segundoApellido" class="form-label">Segundo apellido</label>
                <input id="segundoApellido" type="text" class="form-control" formControlName="segundoApellido" />
              </div>
            </div>
          </div>
        </div>

        <div class="card shadow-sm mb-3">
          <div class="card-header bg-white fw-semibold">Documento e identificaci\xF3n</div>
          <div class="card-body">
            <div class="row g-3">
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
                <label for="telefonoContacto" class="form-label">Tel\xE9fono <span class="text-danger">*</span></label>
                <input id="telefonoContacto" type="tel" class="form-control"
                  [class.is-invalid]="invalid('telefonoContacto')" formControlName="telefonoContacto" />
                @if (invalid('telefonoContacto')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-6">
                <label for="correo" class="form-label">Correo</label>
                <input id="correo" type="email" class="form-control"
                  [class.is-invalid]="invalid('correo')" formControlName="correo" />
                @if (invalid('correo')) { <div class="invalid-feedback">Correo inv\xE1lido</div> }
              </div>
              <div class="col-12">
                <label for="direccion" class="form-label">Direcci\xF3n <span class="text-danger">*</span></label>
                <input id="direccion" type="text" class="form-control"
                  [class.is-invalid]="invalid('direccion')" formControlName="direccion" />
                @if (invalid('direccion')) { <div class="invalid-feedback">Requerido</div> }
              </div>
            </div>
          </div>
        </div>

        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-success" [disabled]="cargando()">
            @if (cargando()) {
              <span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
            }
            {{ modoEdicion() ? 'Guardar cambios' : 'Crear cliente' }}
          </button>
          <a routerLink="/clientes" class="btn btn-outline-secondary">Cancelar</a>
        </div>

      </form>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ClientesFormularioComponent, { className: "ClientesFormularioComponent", filePath: "src/app/features/clientes/pages/formulario/clientes-formulario.component.ts", lineNumber: 124 });
})();
export {
  ClientesFormularioComponent
};
//# sourceMappingURL=chunk-GAMNVRIY.js.map
