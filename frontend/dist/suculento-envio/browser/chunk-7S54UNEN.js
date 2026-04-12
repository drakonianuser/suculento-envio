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

// src/app/core/services/proveedor.service.ts
var ProveedorService = class _ProveedorService {
  http = inject(HttpClient);
  url = `${environment.apiUrl}/proveedores`;
  getAll() {
    return this.http.get(this.url);
  }
  getById(id) {
    return this.http.get(`${this.url}/${id}`);
  }
  create(proveedor) {
    return this.http.post(this.url, proveedor);
  }
  update(id, proveedor) {
    return this.http.put(`${this.url}/${id}`, proveedor);
  }
  cambiarEstado(id, estado) {
    return this.http.patch(`${this.url}/${id}/estado`, { estado });
  }
  static \u0275fac = function ProveedorService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProveedorService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ProveedorService, factory: _ProveedorService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProveedorService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  ProveedorService
};
//# sourceMappingURL=chunk-7S54UNEN.js.map
