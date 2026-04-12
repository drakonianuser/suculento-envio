import {
  AuthService
} from "./chunk-IP5QFNTY.js";
import "./chunk-Z3DSTD3Y.js";
import {
  ChangeDetectionStrategy,
  Component,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  computed,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMapInterpolate1,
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

// src/app/layout/sidebar/sidebar.component.ts
var _forTrack0 = ($index, $item) => $item.route;
function SidebarComponent_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 4)(1, "a", 5);
    \u0275\u0275element(2, "i", 6);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", item_r1.route);
    \u0275\u0275attribute("aria-label", item_r1.label);
    \u0275\u0275advance();
    \u0275\u0275classMapInterpolate1("bi ", item_r1.icon, "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r1.label, " ");
  }
}
var NAV_ITEMS = [
  { label: "Dashboard", icon: "bi-speedometer2", route: "/dashboard", ruta: null },
  { label: "Inventario", icon: "bi-flower1", route: "/plantas", ruta: "/inventario/plantas" },
  { label: "Ventas", icon: "bi-cart3", route: "/ventas", ruta: "/ventas" },
  { label: "Clientes", icon: "bi-people", route: "/clientes", ruta: "/clientes" },
  { label: "Proveedores", icon: "bi-truck", route: "/proveedores", ruta: "/proveedores" },
  { label: "Empleados", icon: "bi-person-badge", route: "/empleados", ruta: "/empleados" }
];
var SidebarComponent = class _SidebarComponent {
  authService = inject(AuthService);
  navItems = computed(() => NAV_ITEMS.filter((item) => item.ruta === null || this.authService.canRead(item.ruta)));
  static \u0275fac = function SidebarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SidebarComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SidebarComponent, selectors: [["app-sidebar"]], decls: 7, vars: 0, consts: [["aria-label", "Navegaci\xF3n principal", 1, "d-flex", "flex-column", "bg-success", "text-white", 2, "width", "220px", "min-width", "220px"], [1, "px-3", "py-4", "border-bottom", "border-success-subtle"], [1, "fw-bold", "fs-5"], [1, "nav", "flex-column", "px-2", "py-3", "flex-grow-1"], [1, "nav-item", "mb-1"], ["routerLinkActive", "active bg-white text-success rounded", 1, "nav-link", "text-white", "d-flex", "align-items-center", "gap-2", "px-3", "py-2", "rounded", 3, "routerLink"], ["aria-hidden", "true"]], template: function SidebarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "nav", 0)(1, "div", 1)(2, "span", 2);
      \u0275\u0275text(3, "\u{1F33F} Suculento");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(4, "ul", 3);
      \u0275\u0275repeaterCreate(5, SidebarComponent_For_6_Template, 4, 6, "li", 4, _forTrack0);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275repeater(ctx.navItems());
    }
  }, dependencies: [RouterLink, RouterLinkActive], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SidebarComponent, [{
    type: Component,
    args: [{
      selector: "app-sidebar",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [RouterLink, RouterLinkActive],
      template: `
    <nav
      class="d-flex flex-column bg-success text-white"
      style="width: 220px; min-width: 220px;"
      aria-label="Navegaci\xF3n principal"
    >
      <div class="px-3 py-4 border-bottom border-success-subtle">
        <span class="fw-bold fs-5">\u{1F33F} Suculento</span>
      </div>

      <ul class="nav flex-column px-2 py-3 flex-grow-1">
        @for (item of navItems(); track item.route) {
          <li class="nav-item mb-1">
            <a
              [routerLink]="item.route"
              routerLinkActive="active bg-white text-success rounded"
              class="nav-link text-white d-flex align-items-center gap-2 px-3 py-2 rounded"
              [attr.aria-label]="item.label"
            >
              <i class="bi {{ item.icon }}" aria-hidden="true"></i>
              {{ item.label }}
            </a>
          </li>
        }
      </ul>
    </nav>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SidebarComponent, { className: "SidebarComponent", filePath: "src/app/layout/sidebar/sidebar.component.ts", lineNumber: 53 });
})();

// src/app/layout/topbar/topbar.component.ts
function TopbarComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 1);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 4);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r0.user().nombre, " ", ctx_r0.user().apellido, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.user().nombrePerfil);
  }
}
var TopbarComponent = class _TopbarComponent {
  authService = inject(AuthService);
  user = this.authService.currentUser;
  logout() {
    this.authService.logout();
  }
  static \u0275fac = function TopbarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TopbarComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TopbarComponent, selectors: [["app-topbar"]], decls: 7, vars: 1, consts: [[1, "bg-white", "border-bottom", "px-4", "py-2", "d-flex", "align-items-center", "justify-content-between"], [1, "text-muted", "small"], [1, "d-flex", "align-items-center", "gap-3"], ["type", "button", 1, "btn", "btn-outline-secondary", "btn-sm", 3, "click"], [1, "badge", "bg-success-subtle", "text-success", "ms-1"]], template: function TopbarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 0)(1, "span", 1);
      \u0275\u0275text(2, "Sistema de Gesti\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 2);
      \u0275\u0275template(4, TopbarComponent_Conditional_4_Template, 4, 3, "span", 1);
      \u0275\u0275elementStart(5, "button", 3);
      \u0275\u0275listener("click", function TopbarComponent_Template_button_click_5_listener() {
        return ctx.logout();
      });
      \u0275\u0275text(6, " Cerrar sesi\xF3n ");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.user() ? 4 : -1);
    }
  }, encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TopbarComponent, [{
    type: Component,
    args: [{
      selector: "app-topbar",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
    <header class="bg-white border-bottom px-4 py-2 d-flex align-items-center justify-content-between">
      <span class="text-muted small">Sistema de Gesti\xF3n</span>

      <div class="d-flex align-items-center gap-3">
        @if (user()) {
          <span class="text-muted small">
            {{ user()!.nombre }} {{ user()!.apellido }}
            <span class="badge bg-success-subtle text-success ms-1">{{ user()!.nombrePerfil }}</span>
          </span>
        }
        <button
          class="btn btn-outline-secondary btn-sm"
          (click)="logout()"
          type="button"
        >
          Cerrar sesi\xF3n
        </button>
      </div>
    </header>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TopbarComponent, { className: "TopbarComponent", filePath: "src/app/layout/topbar/topbar.component.ts", lineNumber: 29 });
})();

// src/app/layout/shell/shell.component.ts
var ShellComponent = class _ShellComponent {
  static \u0275fac = function ShellComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ShellComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShellComponent, selectors: [["app-shell"]], decls: 6, vars: 0, consts: [[1, "d-flex", 2, "min-height", "100vh"], [1, "d-flex", "flex-column", "flex-grow-1", "overflow-hidden"], [1, "flex-grow-1", "p-4", "bg-light", "overflow-auto"]], template: function ShellComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-sidebar");
      \u0275\u0275elementStart(2, "div", 1);
      \u0275\u0275element(3, "app-topbar");
      \u0275\u0275elementStart(4, "main", 2);
      \u0275\u0275element(5, "router-outlet");
      \u0275\u0275elementEnd()()();
    }
  }, dependencies: [RouterOutlet, SidebarComponent, TopbarComponent], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShellComponent, [{
    type: Component,
    args: [{
      selector: "app-shell",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [RouterOutlet, SidebarComponent, TopbarComponent],
      template: `
    <div class="d-flex" style="min-height: 100vh;">
      <app-sidebar />
      <div class="d-flex flex-column flex-grow-1 overflow-hidden">
        <app-topbar />
        <main class="flex-grow-1 p-4 bg-light overflow-auto">
          <router-outlet />
        </main>
      </div>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShellComponent, { className: "ShellComponent", filePath: "src/app/layout/shell/shell.component.ts", lineNumber: 22 });
})();
export {
  ShellComponent
};
//# sourceMappingURL=chunk-PV3CRLTL.js.map
