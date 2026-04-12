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

// src/app/core/services/venta.service.ts
var VentaService = class _VentaService {
  http = inject(HttpClient);
  url = `${environment.apiUrl}/ventas`;
  getAll() {
    return this.http.get(this.url);
  }
  getById(id) {
    return this.http.get(`${this.url}/${id}`);
  }
  create(venta) {
    return this.http.post(this.url, venta);
  }
  cambiarEstado(id, estado) {
    return this.http.patch(`${this.url}/${id}/estado`, { estado });
  }
  static \u0275fac = function VentaService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VentaService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _VentaService, factory: _VentaService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VentaService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  VentaService
};
//# sourceMappingURL=chunk-3TJAAKME.js.map
