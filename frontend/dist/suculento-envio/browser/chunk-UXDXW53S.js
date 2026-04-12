import {
  environment
} from "./chunk-Z3DSTD3Y.js";
import {
  HttpClient,
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-B7NUSJ44.js";

// src/app/core/services/catalogo.service.ts
var CatalogoService = class _CatalogoService {
  http = inject(HttpClient);
  url = `${environment.apiUrl}/catalogos`;
  getTiposDocumento() {
    return this.http.get(`${this.url}/documentos`);
  }
  getCargos() {
    return this.http.get(`${this.url}/cargos`);
  }
  getPerfiles() {
    return this.http.get(`${this.url}/perfiles`);
  }
  static \u0275fac = function CatalogoService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CatalogoService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CatalogoService, factory: _CatalogoService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CatalogoService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  CatalogoService
};
//# sourceMappingURL=chunk-UXDXW53S.js.map
