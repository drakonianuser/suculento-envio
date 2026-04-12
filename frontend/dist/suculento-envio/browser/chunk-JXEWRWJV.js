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

// src/app/core/services/empleado.service.ts
var EmpleadoService = class _EmpleadoService {
  http = inject(HttpClient);
  url = `${environment.apiUrl}/empleados`;
  getAll() {
    return this.http.get(this.url);
  }
  getById(id) {
    return this.http.get(`${this.url}/${id}`);
  }
  create(empleado) {
    return this.http.post(this.url, empleado);
  }
  update(id, empleado) {
    return this.http.put(`${this.url}/${id}`, empleado);
  }
  cambiarEstado(id, estado) {
    return this.http.patch(`${this.url}/${id}/estado`, { estado });
  }
  static \u0275fac = function EmpleadoService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EmpleadoService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _EmpleadoService, factory: _EmpleadoService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EmpleadoService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  EmpleadoService
};
//# sourceMappingURL=chunk-JXEWRWJV.js.map
