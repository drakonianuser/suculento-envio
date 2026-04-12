import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-LWS4H5CN.js";
import {
  AuthService
} from "./chunk-IP5QFNTY.js";
import "./chunk-Z3DSTD3Y.js";
import {
  ChangeDetectionStrategy,
  Component,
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
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-B7NUSJ44.js";
import "./chunk-VUJOFXKG.js";

// src/app/features/auth/login.component.ts
function LoginComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.error(), " ");
  }
}
function LoginComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1, "El usuario es requerido");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1, "La contrase\xF1a es requerida");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 16);
    \u0275\u0275elementStart(1, "span", 17);
    \u0275\u0275text(2, "Iniciando sesi\xF3n...");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Ingresando... ");
  }
}
function LoginComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Ingresar ");
  }
}
var LoginComponent = class _LoginComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  cargando = signal(false);
  error = signal(null);
  form = this.fb.nonNullable.group({
    usuario: ["", Validators.required],
    password: ["", Validators.required]
  });
  campoInvalido(campo) {
    const control = this.form.get(campo);
    return !!(control?.invalid && control?.touched);
  }
  async submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.cargando.set(true);
    this.error.set(null);
    try {
      await this.authService.login(this.form.getRawValue());
    } catch (err) {
      const msg = err?.error?.message ?? "Error al iniciar sesi\xF3n";
      this.error.set(msg);
    } finally {
      this.cargando.set(false);
    }
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 23, vars: 10, consts: [[1, "min-vh-100", "d-flex", "align-items-center", "justify-content-center", "bg-light"], [1, "card", "shadow-sm", 2, "width", "100%", "max-width", "400px"], [1, "card-body", "p-4"], [1, "text-center", "mb-4"], [1, "h4", "fw-bold", "text-success", "mb-1"], [1, "text-muted", "small", "mb-0"], ["role", "alert", 1, "alert", "alert-danger", "py-2"], ["novalidate", "", 3, "ngSubmit", "formGroup"], [1, "mb-3"], ["for", "usuario", 1, "form-label", "fw-semibold"], ["id", "usuario", "type", "text", "formControlName", "usuario", "autocomplete", "username", "placeholder", "Tu usuario", 1, "form-control"], [1, "invalid-feedback"], [1, "mb-4"], ["for", "password", 1, "form-label", "fw-semibold"], ["id", "password", "type", "password", "formControlName", "password", "autocomplete", "current-password", "placeholder", "Tu contrase\xF1a", 1, "form-control"], ["type", "submit", 1, "btn", "btn-success", "w-100", 3, "disabled"], ["aria-hidden", "true", 1, "spinner-border", "spinner-border-sm", "me-2"], [1, "visually-hidden"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "h1", 4);
      \u0275\u0275text(5, "Suculento Envio");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 5);
      \u0275\u0275text(7, "Ingresa tus credenciales");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(8, LoginComponent_Conditional_8_Template, 2, 1, "div", 6);
      \u0275\u0275elementStart(9, "form", 7);
      \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_9_listener() {
        return ctx.submit();
      });
      \u0275\u0275elementStart(10, "div", 8)(11, "label", 9);
      \u0275\u0275text(12, "Usuario");
      \u0275\u0275elementEnd();
      \u0275\u0275element(13, "input", 10);
      \u0275\u0275template(14, LoginComponent_Conditional_14_Template, 2, 0, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 12)(16, "label", 13);
      \u0275\u0275text(17, "Contrase\xF1a");
      \u0275\u0275elementEnd();
      \u0275\u0275element(18, "input", 14);
      \u0275\u0275template(19, LoginComponent_Conditional_19_Template, 2, 0, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "button", 15);
      \u0275\u0275template(21, LoginComponent_Conditional_21_Template, 4, 0)(22, LoginComponent_Conditional_22_Template, 1, 0);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(8);
      \u0275\u0275conditional(ctx.error() ? 8 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.form);
      \u0275\u0275advance(4);
      \u0275\u0275classProp("is-invalid", ctx.campoInvalido("usuario"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.campoInvalido("usuario") ? 14 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275classProp("is-invalid", ctx.campoInvalido("password"));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.campoInvalido("password") ? 19 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.cargando());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cargando() ? 21 : 22);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{
      selector: "app-login",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [ReactiveFormsModule],
      template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div class="card shadow-sm" style="width: 100%; max-width: 400px;">
        <div class="card-body p-4">

          <div class="text-center mb-4">
            <h1 class="h4 fw-bold text-success mb-1">Suculento Envio</h1>
            <p class="text-muted small mb-0">Ingresa tus credenciales</p>
          </div>

          @if (error()) {
            <div class="alert alert-danger py-2" role="alert">
              {{ error() }}
            </div>
          }

          <form [formGroup]="form" (ngSubmit)="submit()" novalidate>

            <div class="mb-3">
              <label for="usuario" class="form-label fw-semibold">Usuario</label>
              <input
                id="usuario"
                type="text"
                class="form-control"
                [class.is-invalid]="campoInvalido('usuario')"
                formControlName="usuario"
                autocomplete="username"
                placeholder="Tu usuario"
              />
              @if (campoInvalido('usuario')) {
                <div class="invalid-feedback">El usuario es requerido</div>
              }
            </div>

            <div class="mb-4">
              <label for="password" class="form-label fw-semibold">Contrase\xF1a</label>
              <input
                id="password"
                type="password"
                class="form-control"
                [class.is-invalid]="campoInvalido('password')"
                formControlName="password"
                autocomplete="current-password"
                placeholder="Tu contrase\xF1a"
              />
              @if (campoInvalido('password')) {
                <div class="invalid-feedback">La contrase\xF1a es requerida</div>
              }
            </div>

            <button
              type="submit"
              class="btn btn-success w-100"
              [disabled]="cargando()"
            >
              @if (cargando()) {
                <span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                <span class="visually-hidden">Iniciando sesi\xF3n...</span>
                Ingresando...
              } @else {
                Ingresar
              }
            </button>

          </form>
        </div>
      </div>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/features/auth/login.component.ts", lineNumber: 88 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-RUUV3HXV.js.map
