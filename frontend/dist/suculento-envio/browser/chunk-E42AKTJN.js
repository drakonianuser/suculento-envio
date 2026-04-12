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

// src/app/core/services/planta.service.ts
var PlantaService = class _PlantaService {
  http = inject(HttpClient);
  url = `${environment.apiUrl}/plantas`;
  getAll() {
    return this.http.get(this.url);
  }
  getById(id) {
    return this.http.get(`${this.url}/${id}`);
  }
  create(planta) {
    return this.http.post(this.url, planta);
  }
  update(id, planta) {
    return this.http.put(`${this.url}/${id}`, planta);
  }
  delete(id) {
    return this.http.delete(`${this.url}/${id}`);
  }
  static \u0275fac = function PlantaService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PlantaService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PlantaService, factory: _PlantaService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PlantaService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  PlantaService
};
//# sourceMappingURL=chunk-E42AKTJN.js.map
