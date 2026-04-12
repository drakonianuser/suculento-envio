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
import {
  EmpleadoService
} from "./chunk-JXEWRWJV.js";
import "./chunk-Z3DSTD3Y.js";
import {
  ActivatedRoute,
  ChangeDetectionStrategy,
  Component,
  Router,
  RouterLink,
  computed,
  forkJoin,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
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

// src/app/features/empleados/pages/formulario/empleados-formulario.component.ts
var _forTrack0 = ($index, $item) => $item.idDocumentoIdentidad;
var _forTrack1 = ($index, $item) => $item.idCargo;
var _forTrack2 = ($index, $item) => $item.idPerfil;
function EmpleadosFormularioComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function EmpleadosFormularioComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 8)(2, "span", 9);
    \u0275\u0275text(3, "Cargando...");
    \u0275\u0275elementEnd()()();
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1, "El nombre es requerido.");
    \u0275\u0275elementEnd();
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1, "El apellido es requerido.");
    \u0275\u0275elementEnd();
  }
}
function EmpleadosFormularioComponent_Conditional_11_For_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tipo_r3 = ctx.$implicit;
    \u0275\u0275property("value", tipo_r3.idDocumentoIdentidad);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", tipo_r3.nombre, " (", tipo_r3.abreviatura, ") ");
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1, "Selecciona un tipo de documento.");
    \u0275\u0275elementEnd();
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1, "El n\xFAmero de documento es requerido.");
    \u0275\u0275elementEnd();
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1, "El tel\xE9fono es requerido.");
    \u0275\u0275elementEnd();
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1, "Ingresa un correo v\xE1lido.");
    \u0275\u0275elementEnd();
  }
}
function EmpleadosFormularioComponent_Conditional_11_For_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cargo_r4 = ctx.$implicit;
    \u0275\u0275property("value", cargo_r4.idCargo);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cargo_r4.nombreCargo);
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1, "Selecciona un cargo.");
    \u0275\u0275elementEnd();
  }
}
function EmpleadosFormularioComponent_Conditional_11_For_93_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const perfil_r5 = ctx.$implicit;
    \u0275\u0275property("value", perfil_r5.idPerfil);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(perfil_r5.nombrePerfil);
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_94_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1, "Selecciona un perfil.");
    \u0275\u0275elementEnd();
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_101_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1, "La fecha de contrataci\xF3n es requerida.");
    \u0275\u0275elementEnd();
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_113_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275text(1, "El usuario no puede modificarse.");
    \u0275\u0275elementEnd();
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_114_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1, "El usuario es requerido (m\xEDnimo 4 caracteres).");
    \u0275\u0275elementEnd();
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_118_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_120_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275text(1, "D\xE9jala vac\xEDa para no cambiarla.");
    \u0275\u0275elementEnd();
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_121_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.modoEdicion() ? "M\xEDnimo 6 caracteres." : "La contrase\xF1a es requerida (m\xEDnimo 6 caracteres).", " ");
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_126_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 51);
    \u0275\u0275text(1, " Guardando... ");
  }
}
function EmpleadosFormularioComponent_Conditional_11_Conditional_127_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.modoEdicion() ? "Actualizar empleado" : "Crear empleado", " ");
  }
}
function EmpleadosFormularioComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 10);
    \u0275\u0275listener("ngSubmit", function EmpleadosFormularioComponent_Conditional_11_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.guardar());
    });
    \u0275\u0275elementStart(1, "div", 11)(2, "div", 12);
    \u0275\u0275text(3, "Datos personales");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 13)(5, "div", 14)(6, "div", 15)(7, "label", 16);
    \u0275\u0275text(8, " Nombre ");
    \u0275\u0275elementStart(9, "span", 17);
    \u0275\u0275text(10, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(11, "input", 18);
    \u0275\u0275template(12, EmpleadosFormularioComponent_Conditional_11_Conditional_12_Template, 2, 0, "div", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 15)(14, "label", 20);
    \u0275\u0275text(15, "Segundo nombre");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "input", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 15)(18, "label", 22);
    \u0275\u0275text(19, " Apellido ");
    \u0275\u0275elementStart(20, "span", 17);
    \u0275\u0275text(21, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(22, "input", 23);
    \u0275\u0275template(23, EmpleadosFormularioComponent_Conditional_11_Conditional_23_Template, 2, 0, "div", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 15)(25, "label", 24);
    \u0275\u0275text(26, "Segundo apellido");
    \u0275\u0275elementEnd();
    \u0275\u0275element(27, "input", 25);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(28, "div", 11)(29, "div", 12);
    \u0275\u0275text(30, "Documento de identidad");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 13)(32, "div", 14)(33, "div", 15)(34, "label", 26);
    \u0275\u0275text(35, " Tipo de documento ");
    \u0275\u0275elementStart(36, "span", 17);
    \u0275\u0275text(37, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "select", 27)(39, "option", 28);
    \u0275\u0275text(40, "Seleccionar tipo...");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(41, EmpleadosFormularioComponent_Conditional_11_For_42_Template, 2, 3, "option", 29, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275template(43, EmpleadosFormularioComponent_Conditional_11_Conditional_43_Template, 2, 0, "div", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 15)(45, "label", 30);
    \u0275\u0275text(46, " N\xFAmero de documento ");
    \u0275\u0275elementStart(47, "span", 17);
    \u0275\u0275text(48, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(49, "input", 31);
    \u0275\u0275template(50, EmpleadosFormularioComponent_Conditional_11_Conditional_50_Template, 2, 0, "div", 19);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(51, "div", 11)(52, "div", 12);
    \u0275\u0275text(53, "Contacto");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "div", 13)(55, "div", 14)(56, "div", 15)(57, "label", 32);
    \u0275\u0275text(58, " Tel\xE9fono ");
    \u0275\u0275elementStart(59, "span", 17);
    \u0275\u0275text(60, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(61, "input", 33);
    \u0275\u0275template(62, EmpleadosFormularioComponent_Conditional_11_Conditional_62_Template, 2, 0, "div", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "div", 15)(64, "label", 34);
    \u0275\u0275text(65, "Correo electr\xF3nico");
    \u0275\u0275elementEnd();
    \u0275\u0275element(66, "input", 35);
    \u0275\u0275template(67, EmpleadosFormularioComponent_Conditional_11_Conditional_67_Template, 2, 0, "div", 19);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(68, "div", 11)(69, "div", 12);
    \u0275\u0275text(70, "Rol en la empresa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "div", 13)(72, "div", 14)(73, "div", 36)(74, "label", 37);
    \u0275\u0275text(75, " Cargo ");
    \u0275\u0275elementStart(76, "span", 17);
    \u0275\u0275text(77, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(78, "select", 38)(79, "option", 28);
    \u0275\u0275text(80, "Seleccionar cargo...");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(81, EmpleadosFormularioComponent_Conditional_11_For_82_Template, 2, 2, "option", 29, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(83, EmpleadosFormularioComponent_Conditional_11_Conditional_83_Template, 2, 0, "div", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "div", 36)(85, "label", 39);
    \u0275\u0275text(86, " Perfil de acceso ");
    \u0275\u0275elementStart(87, "span", 17);
    \u0275\u0275text(88, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(89, "select", 40)(90, "option", 28);
    \u0275\u0275text(91, "Seleccionar perfil...");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(92, EmpleadosFormularioComponent_Conditional_11_For_93_Template, 2, 2, "option", 29, _forTrack2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(94, EmpleadosFormularioComponent_Conditional_11_Conditional_94_Template, 2, 0, "div", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(95, "div", 36)(96, "label", 41);
    \u0275\u0275text(97, " Fecha de contrataci\xF3n ");
    \u0275\u0275elementStart(98, "span", 17);
    \u0275\u0275text(99, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(100, "input", 42);
    \u0275\u0275template(101, EmpleadosFormularioComponent_Conditional_11_Conditional_101_Template, 2, 0, "div", 19);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(102, "div", 11)(103, "div", 12);
    \u0275\u0275text(104, "Cuenta de acceso");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(105, "div", 13)(106, "div", 14)(107, "div", 15)(108, "label", 43);
    \u0275\u0275text(109, " Usuario ");
    \u0275\u0275elementStart(110, "span", 17);
    \u0275\u0275text(111, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(112, "input", 44);
    \u0275\u0275template(113, EmpleadosFormularioComponent_Conditional_11_Conditional_113_Template, 2, 0, "div", 45)(114, EmpleadosFormularioComponent_Conditional_11_Conditional_114_Template, 2, 0, "div", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(115, "div", 15)(116, "label", 46);
    \u0275\u0275text(117, " Contrase\xF1a ");
    \u0275\u0275template(118, EmpleadosFormularioComponent_Conditional_11_Conditional_118_Template, 2, 0, "span", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275element(119, "input", 47);
    \u0275\u0275template(120, EmpleadosFormularioComponent_Conditional_11_Conditional_120_Template, 2, 0, "div", 45)(121, EmpleadosFormularioComponent_Conditional_11_Conditional_121_Template, 2, 1, "div", 19);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(122, "div", 48)(123, "a", 49);
    \u0275\u0275text(124, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(125, "button", 50);
    \u0275\u0275template(126, EmpleadosFormularioComponent_Conditional_11_Conditional_126_Template, 2, 0)(127, EmpleadosFormularioComponent_Conditional_11_Conditional_127_Template, 1, 1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r0.form);
    \u0275\u0275advance(11);
    \u0275\u0275classProp("is-invalid", ctx_r0.campoInvalido("nombre"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.campoInvalido("nombre") ? 12 : -1);
    \u0275\u0275advance(10);
    \u0275\u0275classProp("is-invalid", ctx_r0.campoInvalido("apellido"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.campoInvalido("apellido") ? 23 : -1);
    \u0275\u0275advance(15);
    \u0275\u0275classProp("is-invalid", ctx_r0.campoInvalido("idDocumento"));
    \u0275\u0275advance();
    \u0275\u0275property("value", 0);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.tiposDocumento());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.campoInvalido("idDocumento") ? 43 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ctx_r0.campoInvalido("numeroDocumento"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.campoInvalido("numeroDocumento") ? 50 : -1);
    \u0275\u0275advance(11);
    \u0275\u0275classProp("is-invalid", ctx_r0.campoInvalido("telefono"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.campoInvalido("telefono") ? 62 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx_r0.campoInvalido("correo"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.campoInvalido("correo") ? 67 : -1);
    \u0275\u0275advance(11);
    \u0275\u0275classProp("is-invalid", ctx_r0.campoInvalido("idCargo"));
    \u0275\u0275advance();
    \u0275\u0275property("value", 0);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.cargos());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.campoInvalido("idCargo") ? 83 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ctx_r0.campoInvalido("idPerfil"));
    \u0275\u0275advance();
    \u0275\u0275property("value", 0);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.perfiles());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.campoInvalido("idPerfil") ? 94 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ctx_r0.campoInvalido("fechaContratacion"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.campoInvalido("fechaContratacion") ? 101 : -1);
    \u0275\u0275advance(11);
    \u0275\u0275classProp("is-invalid", ctx_r0.campoInvalido("usuario"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.modoEdicion() ? 113 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.campoInvalido("usuario") ? 114 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(!ctx_r0.modoEdicion() ? 118 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("is-invalid", ctx_r0.campoInvalido("password"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.modoEdicion() ? 120 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.campoInvalido("password") ? 121 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.guardando());
    \u0275\u0275attribute("aria-busy", ctx_r0.guardando());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.guardando() ? 126 : 127);
  }
}
var EmpleadosFormularioComponent = class _EmpleadosFormularioComponent {
  route = inject(ActivatedRoute);
  router = inject(Router);
  fb = inject(FormBuilder);
  empleadoService = inject(EmpleadoService);
  catalogoService = inject(CatalogoService);
  idEmpleado = signal(null);
  modoEdicion = computed(() => this.idEmpleado() !== null);
  cargando = signal(true);
  guardando = signal(false);
  error = signal(null);
  tiposDocumento = signal([]);
  cargos = signal([]);
  perfiles = signal([]);
  form = this.fb.nonNullable.group({
    nombre: ["", [Validators.required, Validators.maxLength(100)]],
    segundoNombre: ["", Validators.maxLength(100)],
    apellido: ["", [Validators.required, Validators.maxLength(100)]],
    segundoApellido: ["", Validators.maxLength(100)],
    usuario: ["", [Validators.required, Validators.minLength(4), Validators.maxLength(50)]],
    password: ["", [Validators.minLength(6), Validators.maxLength(100)]],
    idCargo: [0, [Validators.required, Validators.min(1)]],
    idPerfil: [0, [Validators.required, Validators.min(1)]],
    correo: ["", Validators.email],
    telefono: ["", [Validators.required, Validators.maxLength(20)]],
    idDocumento: [0, [Validators.required, Validators.min(1)]],
    numeroDocumento: ["", [Validators.required, Validators.maxLength(20)]],
    fechaContratacion: ["", Validators.required]
  });
  ngOnInit() {
    const rawId = this.route.snapshot.paramMap.get("id");
    if (rawId) {
      this.idEmpleado.set(Number(rawId));
      this.form.controls.usuario.disable();
    } else {
      this.form.controls.password.addValidators(Validators.required);
      this.form.controls.password.updateValueAndValidity();
    }
    this.cargarCatalogos();
  }
  campoInvalido(campo) {
    const ctrl = this.form.controls[campo];
    return ctrl.invalid && ctrl.touched;
  }
  cargarCatalogos() {
    forkJoin({
      tiposDocumento: this.catalogoService.getTiposDocumento(),
      cargos: this.catalogoService.getCargos(),
      perfiles: this.catalogoService.getPerfiles()
    }).subscribe({
      next: ({ tiposDocumento, cargos, perfiles }) => {
        this.tiposDocumento.set(tiposDocumento);
        this.cargos.set(cargos);
        this.perfiles.set(perfiles);
        if (this.modoEdicion()) {
          this.cargarEmpleado();
        } else {
          this.cargando.set(false);
        }
      },
      error: () => {
        this.error.set("Error al cargar los datos del formulario.");
        this.cargando.set(false);
      }
    });
  }
  cargarEmpleado() {
    this.empleadoService.getById(this.idEmpleado()).subscribe({
      next: (emp) => {
        this.form.patchValue({
          nombre: emp.nombre,
          segundoNombre: emp.segundoNombre ?? "",
          apellido: emp.apellido,
          segundoApellido: emp.segundoApellido ?? "",
          usuario: emp.usuario,
          idCargo: emp.idCargo,
          idPerfil: emp.idPerfil,
          correo: emp.correo ?? "",
          telefono: emp.telefono,
          idDocumento: emp.idDocumento,
          numeroDocumento: emp.numeroDocumento,
          fechaContratacion: emp.fechaContratacion
        });
        this.cargando.set(false);
      },
      error: () => {
        this.error.set("No se encontr\xF3 el empleado.");
        this.cargando.set(false);
      }
    });
  }
  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.guardando.set(true);
    this.error.set(null);
    const val = this.form.getRawValue();
    if (this.modoEdicion()) {
      const payload = {
        usuario: val.usuario,
        nombre: val.nombre,
        segundoNombre: val.segundoNombre || void 0,
        apellido: val.apellido,
        segundoApellido: val.segundoApellido || void 0,
        idCargo: Number(val.idCargo),
        idPerfil: Number(val.idPerfil),
        correo: val.correo || void 0,
        telefono: val.telefono,
        idDocumento: Number(val.idDocumento),
        numeroDocumento: val.numeroDocumento,
        fechaContratacion: val.fechaContratacion
      };
      this.empleadoService.update(this.idEmpleado(), payload).subscribe({
        next: () => this.router.navigate(["/empleados"]),
        error: () => {
          this.error.set("Error al actualizar el empleado.");
          this.guardando.set(false);
        }
      });
    } else {
      const payload = {
        usuario: val.usuario,
        password: val.password,
        nombre: val.nombre,
        segundoNombre: val.segundoNombre || void 0,
        apellido: val.apellido,
        segundoApellido: val.segundoApellido || void 0,
        idCargo: Number(val.idCargo),
        idPerfil: Number(val.idPerfil),
        correo: val.correo || void 0,
        telefono: val.telefono,
        idDocumento: Number(val.idDocumento),
        numeroDocumento: val.numeroDocumento,
        fechaContratacion: val.fechaContratacion
      };
      this.empleadoService.create(payload).subscribe({
        next: () => this.router.navigate(["/empleados"]),
        error: () => {
          this.error.set("Error al crear el empleado.");
          this.guardando.set(false);
        }
      });
    }
  }
  static \u0275fac = function EmpleadosFormularioComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EmpleadosFormularioComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EmpleadosFormularioComponent, selectors: [["app-empleados-formulario"]], decls: 12, vars: 4, consts: [[1, "container", "py-4", 2, "max-width", "860px"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-4"], [1, "h3", "mb-0"], [1, "text-muted", "small", "mb-0"], ["routerLink", "/empleados", 1, "btn", "btn-outline-secondary", "btn-sm"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "status", "aria-live", "polite", 1, "d-flex", "justify-content-center", "py-5"], ["novalidate", "", 3, "formGroup"], [1, "spinner-border", "text-primary"], [1, "visually-hidden"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "card", "shadow-sm", "mb-4"], [1, "card-header", "bg-white", "fw-semibold"], [1, "card-body"], [1, "row", "g-3"], [1, "col-md-6"], ["for", "nombre", 1, "form-label"], ["aria-hidden", "true", 1, "text-danger"], ["id", "nombre", "type", "text", "formControlName", "nombre", "autocomplete", "given-name", 1, "form-control"], [1, "invalid-feedback"], ["for", "segundoNombre", 1, "form-label"], ["id", "segundoNombre", "type", "text", "formControlName", "segundoNombre", "autocomplete", "additional-name", 1, "form-control"], ["for", "apellido", 1, "form-label"], ["id", "apellido", "type", "text", "formControlName", "apellido", "autocomplete", "family-name", 1, "form-control"], ["for", "segundoApellido", 1, "form-label"], ["id", "segundoApellido", "type", "text", "formControlName", "segundoApellido", "autocomplete", "family-name", 1, "form-control"], ["for", "idDocumento", 1, "form-label"], ["id", "idDocumento", "formControlName", "idDocumento", 1, "form-select"], ["disabled", "", 3, "value"], [3, "value"], ["for", "numeroDocumento", 1, "form-label"], ["id", "numeroDocumento", "type", "text", "formControlName", "numeroDocumento", 1, "form-control"], ["for", "telefono", 1, "form-label"], ["id", "telefono", "type", "tel", "formControlName", "telefono", "autocomplete", "tel", 1, "form-control"], ["for", "correo", 1, "form-label"], ["id", "correo", "type", "email", "formControlName", "correo", "autocomplete", "email", 1, "form-control"], [1, "col-md-4"], ["for", "idCargo", 1, "form-label"], ["id", "idCargo", "formControlName", "idCargo", 1, "form-select"], ["for", "idPerfil", 1, "form-label"], ["id", "idPerfil", "formControlName", "idPerfil", 1, "form-select"], ["for", "fechaContratacion", 1, "form-label"], ["id", "fechaContratacion", "type", "date", "formControlName", "fechaContratacion", 1, "form-control"], ["for", "usuario", 1, "form-label"], ["id", "usuario", "type", "text", "formControlName", "usuario", "autocomplete", "username", 1, "form-control"], [1, "form-text"], ["for", "password", 1, "form-label"], ["id", "password", "type", "password", "formControlName", "password", "autocomplete", "new-password", 1, "form-control"], [1, "d-flex", "gap-2", "justify-content-end"], ["routerLink", "/empleados", 1, "btn", "btn-outline-secondary"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], ["aria-hidden", "true", 1, "spinner-border", "spinner-border-sm", "me-1"]], template: function EmpleadosFormularioComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "a", 4);
      \u0275\u0275text(8, " \u2190 Volver ");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(9, EmpleadosFormularioComponent_Conditional_9_Template, 2, 1, "div", 5)(10, EmpleadosFormularioComponent_Conditional_10_Template, 4, 0, "div", 6)(11, EmpleadosFormularioComponent_Conditional_11_Template, 128, 43, "form", 7);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", ctx.modoEdicion() ? "Editar empleado" : "Nuevo empleado", " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.modoEdicion() ? "Actualiza los datos del empleado" : "Completa los campos para registrar un nuevo empleado", " ");
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.error() ? 9 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cargando() ? 10 : 11);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmpleadosFormularioComponent, [{
    type: Component,
    args: [{
      selector: "app-empleados-formulario",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [ReactiveFormsModule, RouterLink],
      template: `
    <div class="container py-4" style="max-width: 860px;">

      <!-- Encabezado -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="h3 mb-0">
            {{ modoEdicion() ? 'Editar empleado' : 'Nuevo empleado' }}
          </h1>
          <p class="text-muted small mb-0">
            {{ modoEdicion() ? 'Actualiza los datos del empleado' : 'Completa los campos para registrar un nuevo empleado' }}
          </p>
        </div>
        <a routerLink="/empleados" class="btn btn-outline-secondary btn-sm">
          &larr; Volver
        </a>
      </div>

      <!-- Error general -->
      @if (error()) {
        <div class="alert alert-danger" role="alert">{{ error() }}</div>
      }

      <!-- Spinner de carga -->
      @if (cargando()) {
        <div class="d-flex justify-content-center py-5" role="status" aria-live="polite">
          <div class="spinner-border text-primary">
            <span class="visually-hidden">Cargando...</span>
          </div>
        </div>
      } @else {
        <form [formGroup]="form" (ngSubmit)="guardar()" novalidate>

          <!-- Datos personales -->
          <div class="card shadow-sm mb-4">
            <div class="card-header bg-white fw-semibold">Datos personales</div>
            <div class="card-body">
              <div class="row g-3">

                <div class="col-md-6">
                  <label for="nombre" class="form-label">
                    Nombre <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    id="nombre"
                    type="text"
                    class="form-control"
                    formControlName="nombre"
                    [class.is-invalid]="campoInvalido('nombre')"
                    autocomplete="given-name"
                  />
                  @if (campoInvalido('nombre')) {
                    <div class="invalid-feedback">El nombre es requerido.</div>
                  }
                </div>

                <div class="col-md-6">
                  <label for="segundoNombre" class="form-label">Segundo nombre</label>
                  <input
                    id="segundoNombre"
                    type="text"
                    class="form-control"
                    formControlName="segundoNombre"
                    autocomplete="additional-name"
                  />
                </div>

                <div class="col-md-6">
                  <label for="apellido" class="form-label">
                    Apellido <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    id="apellido"
                    type="text"
                    class="form-control"
                    formControlName="apellido"
                    [class.is-invalid]="campoInvalido('apellido')"
                    autocomplete="family-name"
                  />
                  @if (campoInvalido('apellido')) {
                    <div class="invalid-feedback">El apellido es requerido.</div>
                  }
                </div>

                <div class="col-md-6">
                  <label for="segundoApellido" class="form-label">Segundo apellido</label>
                  <input
                    id="segundoApellido"
                    type="text"
                    class="form-control"
                    formControlName="segundoApellido"
                    autocomplete="family-name"
                  />
                </div>

              </div>
            </div>
          </div>

          <!-- Documento de identidad -->
          <div class="card shadow-sm mb-4">
            <div class="card-header bg-white fw-semibold">Documento de identidad</div>
            <div class="card-body">
              <div class="row g-3">

                <div class="col-md-6">
                  <label for="idDocumento" class="form-label">
                    Tipo de documento <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <select
                    id="idDocumento"
                    class="form-select"
                    formControlName="idDocumento"
                    [class.is-invalid]="campoInvalido('idDocumento')"
                  >
                    <option [value]="0" disabled>Seleccionar tipo...</option>
                    @for (tipo of tiposDocumento(); track tipo.idDocumentoIdentidad) {
                      <option [value]="tipo.idDocumentoIdentidad">
                        {{ tipo.nombre }} ({{ tipo.abreviatura }})
                      </option>
                    }
                  </select>
                  @if (campoInvalido('idDocumento')) {
                    <div class="invalid-feedback">Selecciona un tipo de documento.</div>
                  }
                </div>

                <div class="col-md-6">
                  <label for="numeroDocumento" class="form-label">
                    N\xFAmero de documento <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    id="numeroDocumento"
                    type="text"
                    class="form-control"
                    formControlName="numeroDocumento"
                    [class.is-invalid]="campoInvalido('numeroDocumento')"
                  />
                  @if (campoInvalido('numeroDocumento')) {
                    <div class="invalid-feedback">El n\xFAmero de documento es requerido.</div>
                  }
                </div>

              </div>
            </div>
          </div>

          <!-- Contacto -->
          <div class="card shadow-sm mb-4">
            <div class="card-header bg-white fw-semibold">Contacto</div>
            <div class="card-body">
              <div class="row g-3">

                <div class="col-md-6">
                  <label for="telefono" class="form-label">
                    Tel\xE9fono <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    id="telefono"
                    type="tel"
                    class="form-control"
                    formControlName="telefono"
                    [class.is-invalid]="campoInvalido('telefono')"
                    autocomplete="tel"
                  />
                  @if (campoInvalido('telefono')) {
                    <div class="invalid-feedback">El tel\xE9fono es requerido.</div>
                  }
                </div>

                <div class="col-md-6">
                  <label for="correo" class="form-label">Correo electr\xF3nico</label>
                  <input
                    id="correo"
                    type="email"
                    class="form-control"
                    formControlName="correo"
                    [class.is-invalid]="campoInvalido('correo')"
                    autocomplete="email"
                  />
                  @if (campoInvalido('correo')) {
                    <div class="invalid-feedback">Ingresa un correo v\xE1lido.</div>
                  }
                </div>

              </div>
            </div>
          </div>

          <!-- Cargo y perfil -->
          <div class="card shadow-sm mb-4">
            <div class="card-header bg-white fw-semibold">Rol en la empresa</div>
            <div class="card-body">
              <div class="row g-3">

                <div class="col-md-4">
                  <label for="idCargo" class="form-label">
                    Cargo <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <select
                    id="idCargo"
                    class="form-select"
                    formControlName="idCargo"
                    [class.is-invalid]="campoInvalido('idCargo')"
                  >
                    <option [value]="0" disabled>Seleccionar cargo...</option>
                    @for (cargo of cargos(); track cargo.idCargo) {
                      <option [value]="cargo.idCargo">{{ cargo.nombreCargo }}</option>
                    }
                  </select>
                  @if (campoInvalido('idCargo')) {
                    <div class="invalid-feedback">Selecciona un cargo.</div>
                  }
                </div>

                <div class="col-md-4">
                  <label for="idPerfil" class="form-label">
                    Perfil de acceso <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <select
                    id="idPerfil"
                    class="form-select"
                    formControlName="idPerfil"
                    [class.is-invalid]="campoInvalido('idPerfil')"
                  >
                    <option [value]="0" disabled>Seleccionar perfil...</option>
                    @for (perfil of perfiles(); track perfil.idPerfil) {
                      <option [value]="perfil.idPerfil">{{ perfil.nombrePerfil }}</option>
                    }
                  </select>
                  @if (campoInvalido('idPerfil')) {
                    <div class="invalid-feedback">Selecciona un perfil.</div>
                  }
                </div>

                <div class="col-md-4">
                  <label for="fechaContratacion" class="form-label">
                    Fecha de contrataci\xF3n <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    id="fechaContratacion"
                    type="date"
                    class="form-control"
                    formControlName="fechaContratacion"
                    [class.is-invalid]="campoInvalido('fechaContratacion')"
                  />
                  @if (campoInvalido('fechaContratacion')) {
                    <div class="invalid-feedback">La fecha de contrataci\xF3n es requerida.</div>
                  }
                </div>

              </div>
            </div>
          </div>

          <!-- Cuenta de acceso -->
          <div class="card shadow-sm mb-4">
            <div class="card-header bg-white fw-semibold">Cuenta de acceso</div>
            <div class="card-body">
              <div class="row g-3">

                <div class="col-md-6">
                  <label for="usuario" class="form-label">
                    Usuario <span aria-hidden="true" class="text-danger">*</span>
                  </label>
                  <input
                    id="usuario"
                    type="text"
                    class="form-control"
                    formControlName="usuario"
                    [class.is-invalid]="campoInvalido('usuario')"
                    autocomplete="username"
                  />
                  @if (modoEdicion()) {
                    <div class="form-text">El usuario no puede modificarse.</div>
                  }
                  @if (campoInvalido('usuario')) {
                    <div class="invalid-feedback">El usuario es requerido (m\xEDnimo 4 caracteres).</div>
                  }
                </div>

                <div class="col-md-6">
                  <label for="password" class="form-label">
                    Contrase\xF1a
                    @if (!modoEdicion()) {
                      <span aria-hidden="true" class="text-danger">*</span>
                    }
                  </label>
                  <input
                    id="password"
                    type="password"
                    class="form-control"
                    formControlName="password"
                    [class.is-invalid]="campoInvalido('password')"
                    autocomplete="new-password"
                  />
                  @if (modoEdicion()) {
                    <div class="form-text">D\xE9jala vac\xEDa para no cambiarla.</div>
                  }
                  @if (campoInvalido('password')) {
                    <div class="invalid-feedback">
                      {{ modoEdicion() ? 'M\xEDnimo 6 caracteres.' : 'La contrase\xF1a es requerida (m\xEDnimo 6 caracteres).' }}
                    </div>
                  }
                </div>

              </div>
            </div>
          </div>

          <!-- Botones -->
          <div class="d-flex gap-2 justify-content-end">
            <a routerLink="/empleados" class="btn btn-outline-secondary">Cancelar</a>
            <button
              type="submit"
              class="btn btn-primary"
              [disabled]="guardando()"
              [attr.aria-busy]="guardando()"
            >
              @if (guardando()) {
                <span class="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>
                Guardando...
              } @else {
                {{ modoEdicion() ? 'Actualizar empleado' : 'Crear empleado' }}
              }
            </button>
          </div>

        </form>
      }

    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EmpleadosFormularioComponent, { className: "EmpleadosFormularioComponent", filePath: "src/app/features/empleados/pages/formulario/empleados-formulario.component.ts", lineNumber: 358 });
})();
export {
  EmpleadosFormularioComponent
};
//# sourceMappingURL=chunk-J35HTQFD.js.map
