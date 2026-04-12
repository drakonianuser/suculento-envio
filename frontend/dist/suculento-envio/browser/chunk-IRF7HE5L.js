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

// src/app/core/services/cliente.service.ts
var ClienteService = class _ClienteService {
  http = inject(HttpClient);
  url = `${environment.apiUrl}/clientes`;
  getAll() {
    return this.http.get(this.url);
  }
  getById(id) {
    return this.http.get(`${this.url}/${id}`);
  }
  create(cliente) {
    return this.http.post(this.url, cliente);
  }
  update(id, cliente) {
    return this.http.put(`${this.url}/${id}`, cliente);
  }
  static \u0275fac = function ClienteService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClienteService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ClienteService, factory: _ClienteService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ClienteService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  ClienteService
};
//# sourceMappingURL=chunk-IRF7HE5L.js.map
