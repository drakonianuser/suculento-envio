import {
  VentaService
} from "./chunk-3TJAAKME.js";
import {
  ClienteService
} from "./chunk-IRF7HE5L.js";
import {
  DefaultValueAccessor,
  FormArrayName,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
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
  forkJoin,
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate4
} from "./chunk-B7NUSJ44.js";
import "./chunk-VUJOFXKG.js";

// src/app/features/ventas/pages/formulario/ventas-formulario.component.ts
var _forTrack0 = ($index, $item) => $item.idCliente;
var _forTrack1 = ($index, $item) => $item.idPlanta;
function VentasFormularioComponent_Conditional_6_Template(rf, ctx) {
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
function VentasFormularioComponent_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r2 = ctx.$implicit;
    \u0275\u0275property("ngValue", c_r2.idCliente);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate4(" ", c_r2.nombre, " ", c_r2.apellido, " \u2014 ", c_r2.abreviaturaDocumento, " ", c_r2.numeroDocumento, " ");
  }
}
function VentasFormularioComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function VentasFormularioComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function VentasFormularioComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275text(1, "Requerido");
    \u0275\u0275elementEnd();
  }
}
function VentasFormularioComponent_For_72_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = ctx.$implicit;
    \u0275\u0275property("ngValue", p_r5.idPlanta);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", p_r5.nombreComun, " (stock: ", p_r5.stock, ") ");
  }
}
function VentasFormularioComponent_For_72_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function VentasFormularioComponent_For_72_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const \u0275$index_129_r4 = \u0275\u0275nextContext().$index;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.eliminarLinea(\u0275$index_129_r4));
    });
    \u0275\u0275text(1, "\u2715");
    \u0275\u0275elementEnd();
  }
}
function VentasFormularioComponent_For_72_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 40)(1, "td")(2, "select", 48);
    \u0275\u0275listener("change", function VentasFormularioComponent_For_72_Template_select_change_2_listener() {
      const \u0275$index_129_r4 = \u0275\u0275restoreView(_r3).$index;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onPlantaChange(\u0275$index_129_r4));
    });
    \u0275\u0275elementStart(3, "option", 14);
    \u0275\u0275text(4, "Seleccionar planta...");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(5, VentasFormularioComponent_For_72_For_6_Template, 2, 3, "option", 14, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "td")(8, "input", 49);
    \u0275\u0275listener("input", function VentasFormularioComponent_For_72_Template_input_input_8_listener() {
      const \u0275$index_129_r4 = \u0275\u0275restoreView(_r3).$index;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.recalcularSubtotal(\u0275$index_129_r4));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "td")(10, "div", 50)(11, "span", 51);
    \u0275\u0275text(12, "$");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 52);
    \u0275\u0275listener("input", function VentasFormularioComponent_For_72_Template_input_input_13_listener() {
      const \u0275$index_129_r4 = \u0275\u0275restoreView(_r3).$index;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.recalcularSubtotal(\u0275$index_129_r4));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "td", 53);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td");
    \u0275\u0275template(18, VentasFormularioComponent_For_72_Conditional_18_Template, 2, 0, "button", 54);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const \u0275$index_129_r4 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroupName", \u0275$index_129_r4);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("is-invalid", ctx_r0.invalidLinea(\u0275$index_129_r4, "idPlanta"));
    \u0275\u0275advance();
    \u0275\u0275property("ngValue", null);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.plantas());
    \u0275\u0275advance(3);
    \u0275\u0275classProp("is-invalid", ctx_r0.invalidLinea(\u0275$index_129_r4, "cantidad"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" $", \u0275\u0275pipeBind2(16, 8, ctx_r0.subtotalLinea(\u0275$index_129_r4), "1.2-2"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.detalles.length > 1 ? 18 : -1);
  }
}
function VentasFormularioComponent_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 46);
  }
}
var VentasFormularioComponent = class _VentasFormularioComponent {
  fb = inject(FormBuilder);
  ventaService = inject(VentaService);
  clienteService = inject(ClienteService);
  plantaService = inject(PlantaService);
  authService = inject(AuthService);
  router = inject(Router);
  clientes = signal([]);
  plantas = signal([]);
  cargando = signal(false);
  error = signal(null);
  form = this.fb.nonNullable.group({
    idCliente: [null, Validators.required],
    fechaVenta: [(/* @__PURE__ */ new Date()).toISOString().slice(0, 10), Validators.required],
    metodoPago: ["", Validators.required],
    detalles: this.fb.array([this.crearLineaControl()])
  });
  get detalles() {
    return this.form.get("detalles");
  }
  totalVenta = computed(() => {
    return this._lineas().reduce((sum, l) => sum + (l.subtotal ?? 0), 0);
  });
  _lineas = signal([{ subtotal: 0 }]);
  crearLineaControl() {
    return this.fb.nonNullable.group({
      idPlanta: [null, Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      precioUnitario: [0, [Validators.required, Validators.min(0.01)]],
      subtotal: [0]
    });
  }
  ngOnInit() {
    forkJoin({
      clientes: this.clienteService.getAll(),
      plantas: this.plantaService.getAll()
    }).subscribe({
      next: ({ clientes, plantas }) => {
        this.clientes.set(clientes);
        this.plantas.set(plantas);
      }
    });
    this.sincronizarLineas();
  }
  agregarLinea() {
    this.detalles.push(this.crearLineaControl());
    this.sincronizarLineas();
  }
  eliminarLinea(i) {
    this.detalles.removeAt(i);
    this.sincronizarLineas();
  }
  onPlantaChange(i) {
    const grupo = this.detalles.at(i);
    const idPlanta = grupo.get("idPlanta").value;
    if (!idPlanta)
      return;
    const planta = this.plantas().find((p) => p.idPlanta === idPlanta);
    if (planta) {
      grupo.patchValue({ precioUnitario: planta.precio });
      this.recalcularSubtotal(i);
    }
  }
  recalcularSubtotal(i) {
    const grupo = this.detalles.at(i);
    const cantidad = grupo.get("cantidad").value ?? 0;
    const precio = grupo.get("precioUnitario").value ?? 0;
    grupo.patchValue({ subtotal: +(cantidad * precio).toFixed(2) }, { emitEvent: false });
    this.sincronizarLineas();
  }
  subtotalLinea(i) {
    return this.detalles.at(i).get("subtotal").value ?? 0;
  }
  invalid(campo) {
    const c = this.form.get(campo);
    return !!(c?.invalid && c?.touched);
  }
  invalidLinea(i, campo) {
    const c = this.detalles.at(i).get(campo);
    return !!(c?.invalid && c?.touched);
  }
  sincronizarLineas() {
    const lineas = this.detalles.controls.map((g) => ({
      subtotal: g.get("subtotal").value ?? 0
    }));
    this._lineas.set(lineas);
  }
  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.cargando.set(true);
    this.error.set(null);
    const val = this.form.getRawValue();
    const payload = {
      idCliente: val.idCliente,
      idEmpleado: this.authService.currentUser().sub,
      fechaVenta: val.fechaVenta,
      metodoPago: val.metodoPago,
      estado: "PENDIENTE",
      total: this.totalVenta(),
      detalles: val.detalles.map((d) => ({
        idPlanta: d.idPlanta,
        cantidad: d.cantidad,
        precioUnitario: d.precioUnitario,
        subtotal: d.subtotal
      }))
    };
    this.ventaService.create(payload).subscribe({
      next: () => this.router.navigate(["/ventas"]),
      error: (err) => {
        this.error.set(err?.error?.message ?? "Error al registrar la venta.");
        this.cargando.set(false);
      }
    });
  }
  static \u0275fac = function VentasFormularioComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VentasFormularioComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VentasFormularioComponent, selectors: [["app-ventas-formulario"]], decls: 85, vars: 18, consts: [[1, "container-fluid", "py-4", 2, "max-width", "900px"], [1, "d-flex", "align-items-center", "gap-3", "mb-4"], ["routerLink", "/ventas", 1, "btn", "btn-outline-secondary", "btn-sm"], [1, "h3", "mb-0"], ["role", "alert", 1, "alert", "alert-danger"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "card", "shadow-sm", "mb-3"], [1, "card-header", "bg-white", "fw-semibold"], [1, "card-body"], [1, "row", "g-3"], [1, "col-md-5"], ["for", "idCliente", 1, "form-label"], [1, "text-danger"], ["id", "idCliente", "formControlName", "idCliente", 1, "form-select"], [3, "ngValue"], [1, "invalid-feedback"], [1, "col-md-4"], ["for", "fechaVenta", 1, "form-label"], ["id", "fechaVenta", "type", "date", "formControlName", "fechaVenta", 1, "form-control"], [1, "col-md-3"], ["for", "metodoPago", 1, "form-label"], ["id", "metodoPago", "formControlName", "metodoPago", 1, "form-select"], ["value", ""], ["value", "EFECTIVO"], ["value", "TARJETA"], ["value", "TRANSFERENCIA"], ["value", "NEQUI"], ["value", "DAVIPLATA"], [1, "card-header", "bg-white", "d-flex", "justify-content-between", "align-items-center"], [1, "fw-semibold"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-success", 3, "click"], [1, "card-body", "p-0"], [1, "table-responsive"], [1, "table", "align-middle", "mb-0"], [1, "table-light"], ["scope", "col"], ["scope", "col", 2, "width", "100px"], ["scope", "col", 2, "width", "130px"], ["scope", "col", 2, "width", "50px"], ["formArrayName", "detalles"], [3, "formGroupName"], [1, "card-footer", "bg-white", "text-end"], [1, "text-muted", "me-3"], [1, "h5", "fw-bold", "text-success"], [1, "d-flex", "gap-2"], ["type", "submit", 1, "btn", "btn-success", 3, "disabled"], ["aria-hidden", "true", 1, "spinner-border", "spinner-border-sm", "me-1"], ["routerLink", "/ventas", 1, "btn", "btn-outline-secondary"], ["formControlName", "idPlanta", 1, "form-select", "form-select-sm", 3, "change"], ["type", "number", "min", "1", "formControlName", "cantidad", 1, "form-control", "form-control-sm", 3, "input"], [1, "input-group", "input-group-sm"], [1, "input-group-text"], ["type", "number", "min", "0", "step", "0.01", "formControlName", "precioUnitario", 1, "form-control", 3, "input"], [1, "fw-semibold", "text-success"], ["type", "button", "aria-label", "Eliminar l\xEDnea", 1, "btn", "btn-sm", "btn-outline-danger"], ["type", "button", "aria-label", "Eliminar l\xEDnea", 1, "btn", "btn-sm", "btn-outline-danger", 3, "click"]], template: function VentasFormularioComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "a", 2);
      \u0275\u0275text(3, "\u2190 Volver");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h1", 3);
      \u0275\u0275text(5, "Nueva venta");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(6, VentasFormularioComponent_Conditional_6_Template, 2, 1, "div", 4);
      \u0275\u0275elementStart(7, "form", 5);
      \u0275\u0275listener("ngSubmit", function VentasFormularioComponent_Template_form_ngSubmit_7_listener() {
        return ctx.guardar();
      });
      \u0275\u0275elementStart(8, "div", 6)(9, "div", 7);
      \u0275\u0275text(10, "Datos de la venta");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 8)(12, "div", 9)(13, "div", 10)(14, "label", 11);
      \u0275\u0275text(15, "Cliente ");
      \u0275\u0275elementStart(16, "span", 12);
      \u0275\u0275text(17, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "select", 13)(19, "option", 14);
      \u0275\u0275text(20, "Seleccionar cliente...");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(21, VentasFormularioComponent_For_22_Template, 2, 5, "option", 14, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275template(23, VentasFormularioComponent_Conditional_23_Template, 2, 0, "div", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 16)(25, "label", 17);
      \u0275\u0275text(26, "Fecha ");
      \u0275\u0275elementStart(27, "span", 12);
      \u0275\u0275text(28, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(29, "input", 18);
      \u0275\u0275template(30, VentasFormularioComponent_Conditional_30_Template, 2, 0, "div", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "div", 19)(32, "label", 20);
      \u0275\u0275text(33, "M\xE9todo de pago ");
      \u0275\u0275elementStart(34, "span", 12);
      \u0275\u0275text(35, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(36, "select", 21)(37, "option", 22);
      \u0275\u0275text(38, "Seleccionar...");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "option", 23);
      \u0275\u0275text(40, "Efectivo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "option", 24);
      \u0275\u0275text(42, "Tarjeta");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "option", 25);
      \u0275\u0275text(44, "Transferencia");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "option", 26);
      \u0275\u0275text(46, "Nequi");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "option", 27);
      \u0275\u0275text(48, "Daviplata");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(49, VentasFormularioComponent_Conditional_49_Template, 2, 0, "div", 15);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(50, "div", 6)(51, "div", 28)(52, "span", 29);
      \u0275\u0275text(53, "Productos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "button", 30);
      \u0275\u0275listener("click", function VentasFormularioComponent_Template_button_click_54_listener() {
        return ctx.agregarLinea();
      });
      \u0275\u0275text(55, " + Agregar producto ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "div", 31)(57, "div", 32)(58, "table", 33)(59, "thead", 34)(60, "tr")(61, "th", 35);
      \u0275\u0275text(62, "Planta");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "th", 36);
      \u0275\u0275text(64, "Cantidad");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(65, "th", 37);
      \u0275\u0275text(66, "Precio unit.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "th", 37);
      \u0275\u0275text(68, "Subtotal");
      \u0275\u0275elementEnd();
      \u0275\u0275element(69, "th", 38);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(70, "tbody", 39);
      \u0275\u0275repeaterCreate(71, VentasFormularioComponent_For_72_Template, 19, 11, "tr", 40, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(73, "div", 41)(74, "span", 42);
      \u0275\u0275text(75, "Total:");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "span", 43);
      \u0275\u0275text(77);
      \u0275\u0275pipe(78, "number");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(79, "div", 44)(80, "button", 45);
      \u0275\u0275template(81, VentasFormularioComponent_Conditional_81_Template, 1, 0, "span", 46);
      \u0275\u0275text(82, " Registrar venta ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(83, "a", 47);
      \u0275\u0275text(84, "Cancelar");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.error() ? 6 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.form);
      \u0275\u0275advance(11);
      \u0275\u0275classProp("is-invalid", ctx.invalid("idCliente"));
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.clientes());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.invalid("idCliente") ? 23 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275classProp("is-invalid", ctx.invalid("fechaVenta"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.invalid("fechaVenta") ? 30 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275classProp("is-invalid", ctx.invalid("metodoPago"));
      \u0275\u0275advance(13);
      \u0275\u0275conditional(ctx.invalid("metodoPago") ? 49 : -1);
      \u0275\u0275advance(22);
      \u0275\u0275repeater(ctx.detalles.controls);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1("$", \u0275\u0275pipeBind2(78, 15, ctx.totalVenta(), "1.2-2"), "");
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", ctx.cargando());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cargando() ? 81 : -1);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, FormGroupName, FormArrayName, RouterLink, DecimalPipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VentasFormularioComponent, [{
    type: Component,
    args: [{
      selector: "app-ventas-formulario",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [ReactiveFormsModule, RouterLink, DecimalPipe],
      template: `
    <div class="container-fluid py-4" style="max-width: 900px;">
      <div class="d-flex align-items-center gap-3 mb-4">
        <a routerLink="/ventas" class="btn btn-outline-secondary btn-sm">\u2190 Volver</a>
        <h1 class="h3 mb-0">Nueva venta</h1>
      </div>

      @if (error()) {
        <div class="alert alert-danger" role="alert">{{ error() }}</div>
      }

      <form [formGroup]="form" (ngSubmit)="guardar()" novalidate>

        <!-- Cabecera de venta -->
        <div class="card shadow-sm mb-3">
          <div class="card-header bg-white fw-semibold">Datos de la venta</div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-5">
                <label for="idCliente" class="form-label">Cliente <span class="text-danger">*</span></label>
                <select id="idCliente" class="form-select"
                  [class.is-invalid]="invalid('idCliente')" formControlName="idCliente">
                  <option [ngValue]="null">Seleccionar cliente...</option>
                  @for (c of clientes(); track c.idCliente) {
                    <option [ngValue]="c.idCliente">
                      {{ c.nombre }} {{ c.apellido }} \u2014 {{ c.abreviaturaDocumento }} {{ c.numeroDocumento }}
                    </option>
                  }
                </select>
                @if (invalid('idCliente')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-4">
                <label for="fechaVenta" class="form-label">Fecha <span class="text-danger">*</span></label>
                <input id="fechaVenta" type="date" class="form-control"
                  [class.is-invalid]="invalid('fechaVenta')" formControlName="fechaVenta" />
                @if (invalid('fechaVenta')) { <div class="invalid-feedback">Requerido</div> }
              </div>
              <div class="col-md-3">
                <label for="metodoPago" class="form-label">M\xE9todo de pago <span class="text-danger">*</span></label>
                <select id="metodoPago" class="form-select"
                  [class.is-invalid]="invalid('metodoPago')" formControlName="metodoPago">
                  <option value="">Seleccionar...</option>
                  <option value="EFECTIVO">Efectivo</option>
                  <option value="TARJETA">Tarjeta</option>
                  <option value="TRANSFERENCIA">Transferencia</option>
                  <option value="NEQUI">Nequi</option>
                  <option value="DAVIPLATA">Daviplata</option>
                </select>
                @if (invalid('metodoPago')) { <div class="invalid-feedback">Requerido</div> }
              </div>
            </div>
          </div>
        </div>

        <!-- L\xEDneas de detalle -->
        <div class="card shadow-sm mb-3">
          <div class="card-header bg-white d-flex justify-content-between align-items-center">
            <span class="fw-semibold">Productos</span>
            <button type="button" class="btn btn-sm btn-outline-success" (click)="agregarLinea()">
              + Agregar producto
            </button>
          </div>
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th scope="col">Planta</th>
                    <th scope="col" style="width:100px">Cantidad</th>
                    <th scope="col" style="width:130px">Precio unit.</th>
                    <th scope="col" style="width:130px">Subtotal</th>
                    <th scope="col" style="width:50px"></th>
                  </tr>
                </thead>
                <tbody formArrayName="detalles">
                  @for (linea of detalles.controls; track $index; let i = $index) {
                    <tr [formGroupName]="i">
                      <td>
                        <select class="form-select form-select-sm"
                          [class.is-invalid]="invalidLinea(i, 'idPlanta')"
                          formControlName="idPlanta"
                          (change)="onPlantaChange(i)"
                        >
                          <option [ngValue]="null">Seleccionar planta...</option>
                          @for (p of plantas(); track p.idPlanta) {
                            <option [ngValue]="p.idPlanta">
                              {{ p.nombreComun }} (stock: {{ p.stock }})
                            </option>
                          }
                        </select>
                      </td>
                      <td>
                        <input type="number" min="1" class="form-control form-control-sm"
                          [class.is-invalid]="invalidLinea(i, 'cantidad')"
                          formControlName="cantidad"
                          (input)="recalcularSubtotal(i)" />
                      </td>
                      <td>
                        <div class="input-group input-group-sm">
                          <span class="input-group-text">$</span>
                          <input type="number" min="0" step="0.01" class="form-control"
                            formControlName="precioUnitario"
                            (input)="recalcularSubtotal(i)" />
                        </div>
                      </td>
                      <td class="fw-semibold text-success">
                        \${{ subtotalLinea(i) | number:'1.2-2' }}
                      </td>
                      <td>
                        @if (detalles.length > 1) {
                          <button type="button" class="btn btn-sm btn-outline-danger"
                            (click)="eliminarLinea(i)"
                            aria-label="Eliminar l\xEDnea"
                          >\u2715</button>
                        }
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
          <div class="card-footer bg-white text-end">
            <span class="text-muted me-3">Total:</span>
            <span class="h5 fw-bold text-success">\${{ totalVenta() | number:'1.2-2' }}</span>
          </div>
        </div>

        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-success" [disabled]="cargando()">
            @if (cargando()) {
              <span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
            }
            Registrar venta
          </button>
          <a routerLink="/ventas" class="btn btn-outline-secondary">Cancelar</a>
        </div>

      </form>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VentasFormularioComponent, { className: "VentasFormularioComponent", filePath: "src/app/features/ventas/pages/formulario/ventas-formulario.component.ts", lineNumber: 166 });
})();
export {
  VentasFormularioComponent
};
//# sourceMappingURL=chunk-TQ2D3PAE.js.map
