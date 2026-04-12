import {
  environment
} from "./chunk-Z3DSTD3Y.js";
import {
  HttpClient,
  Injectable,
  Router,
  computed,
  firstValueFrom,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-B7NUSJ44.js";

// src/app/core/services/auth.service.ts
var AuthService = class _AuthService {
  http = inject(HttpClient);
  router = inject(Router);
  _currentUser = signal(null);
  currentUser = this._currentUser.asReadonly();
  isLoggedIn = computed(() => this._currentUser() !== null);
  permissions = computed(() => {
    const perms = this._currentUser()?.permisos ?? [];
    return new Map(perms.map((p) => [p.ruta, p]));
  });
  canRead(ruta) {
    return this.permissions().get(ruta)?.puedeLeer ?? false;
  }
  canCreate(ruta) {
    return this.permissions().get(ruta)?.puedeCrear ?? false;
  }
  canUpdate(ruta) {
    return this.permissions().get(ruta)?.puedeActualizar ?? false;
  }
  canDelete(ruta) {
    return this.permissions().get(ruta)?.puedeEliminar ?? false;
  }
  async login(credentials) {
    const user = await firstValueFrom(this.http.post(`${environment.apiUrl}/auth/login`, credentials));
    this._currentUser.set(user);
    await this.router.navigate(["/dashboard"]);
  }
  async logout() {
    try {
      await firstValueFrom(this.http.post(`${environment.apiUrl}/auth/logout`, {}));
    } catch {
    }
    this._currentUser.set(null);
    await this.router.navigate(["/login"]);
  }
  async restoreSession() {
    try {
      const user = await firstValueFrom(this.http.get(`${environment.apiUrl}/auth/me`));
      this._currentUser.set(user);
    } catch {
      this._currentUser.set(null);
    }
  }
  static \u0275fac = function AuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  AuthService
};
//# sourceMappingURL=chunk-IP5QFNTY.js.map
