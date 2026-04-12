import {
  ChangeDetectionStrategy,
  Component,
  RouterLink,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-B7NUSJ44.js";
import "./chunk-VUJOFXKG.js";

// src/app/shared/components/forbidden/forbidden.component.ts
var ForbiddenComponent = class _ForbiddenComponent {
  static \u0275fac = function ForbiddenComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ForbiddenComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ForbiddenComponent, selectors: [["app-forbidden"]], decls: 8, vars: 0, consts: [[1, "min-vh-100", "d-flex", "align-items-center", "justify-content-center"], [1, "text-center"], [1, "display-1", "fw-bold", "text-danger"], [1, "h5", "text-muted", "mb-4"], ["routerLink", "/dashboard", 1, "btn", "btn-success"]], template: function ForbiddenComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h1", 2);
      \u0275\u0275text(3, "403");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p", 3);
      \u0275\u0275text(5, "No tienes permiso para acceder a esta secci\xF3n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "a", 4);
      \u0275\u0275text(7, "Volver al inicio");
      \u0275\u0275elementEnd()()();
    }
  }, dependencies: [RouterLink], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ForbiddenComponent, [{
    type: Component,
    args: [{
      selector: "app-forbidden",
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [RouterLink],
      template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center">
      <div class="text-center">
        <h1 class="display-1 fw-bold text-danger">403</h1>
        <p class="h5 text-muted mb-4">No tienes permiso para acceder a esta secci\xF3n</p>
        <a routerLink="/dashboard" class="btn btn-success">Volver al inicio</a>
      </div>
    </div>
  `
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ForbiddenComponent, { className: "ForbiddenComponent", filePath: "src/app/shared/components/forbidden/forbidden.component.ts", lineNumber: 18 });
})();
export {
  ForbiddenComponent
};
//# sourceMappingURL=chunk-QFXFLNAA.js.map
