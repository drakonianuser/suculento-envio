import {
  AuthService
} from "./chunk-IP5QFNTY.js";
import "./chunk-Z3DSTD3Y.js";
import {
  APP_INITIALIZER,
  Component,
  Router,
  RouterOutlet,
  bootstrapApplication,
  catchError,
  inject,
  provideHttpClient,
  provideRouter,
  setClassMetadata,
  throwError,
  withInterceptors,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement
} from "./chunk-B7NUSJ44.js";
import "./chunk-VUJOFXKG.js";

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 1, vars: 0, template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "router-outlet");
    }
  }, dependencies: [RouterOutlet], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", imports: [RouterOutlet], template: "<router-outlet />\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 9 });
})();

// src/app/core/guards/auth.guard.ts
var authGuard = async () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isLoggedIn())
    return true;
  await authService.restoreSession();
  if (authService.isLoggedIn())
    return true;
  return router.createUrlTree(["/login"]);
};

// src/app/core/guards/rbac.guard.ts
var rbacGuard = (_route) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const ruta = _route.data["ruta"];
  if (!ruta)
    return true;
  if (authService.canRead(ruta))
    return true;
  return router.createUrlTree(["/403"]);
};

// src/app/app.routes.ts
var routes = [
  // Pública
  {
    path: "login",
    loadComponent: () => import("./chunk-RUUV3HXV.js").then((m) => m.LoginComponent)
  },
  // Autenticadas (con layout shell)
  {
    path: "",
    canActivate: [authGuard],
    loadComponent: () => import("./chunk-PV3CRLTL.js").then((m) => m.ShellComponent),
    children: [
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
      {
        path: "dashboard",
        loadComponent: () => import("./chunk-CRSVGOAB.js").then((m) => m.DashboardComponent)
      },
      {
        path: "empleados",
        canActivate: [rbacGuard],
        data: { ruta: "/empleados" },
        loadChildren: () => import("./chunk-WNPRU77V.js").then((m) => m.empleadosRoutes)
      },
      {
        path: "plantas",
        canActivate: [rbacGuard],
        data: { ruta: "/inventario/plantas" },
        loadChildren: () => import("./chunk-Y5HOEJ2L.js").then((m) => m.plantasRoutes)
      },
      {
        path: "clientes",
        canActivate: [rbacGuard],
        data: { ruta: "/clientes" },
        loadChildren: () => import("./chunk-VLYZNQBY.js").then((m) => m.clientesRoutes)
      },
      {
        path: "proveedores",
        canActivate: [rbacGuard],
        data: { ruta: "/proveedores" },
        loadChildren: () => import("./chunk-YRF5QKJ3.js").then((m) => m.proveedoresRoutes)
      },
      {
        path: "ventas",
        canActivate: [rbacGuard],
        data: { ruta: "/ventas" },
        loadChildren: () => import("./chunk-UBLVW3BP.js").then((m) => m.ventasRoutes)
      }
    ]
  },
  // Acceso denegado
  {
    path: "403",
    loadComponent: () => import("./chunk-QFXFLNAA.js").then((m) => m.ForbiddenComponent)
  },
  // 404
  {
    path: "**",
    loadComponent: () => import("./chunk-F33G6OOK.js").then((m) => m.NotFoundComponent)
  }
];

// src/app/core/interceptors/credentials.interceptor.ts
var credentialsInterceptor = (req, next) => {
  const authService = inject(AuthService);
  const authReq = req.clone({ withCredentials: true });
  return next(authReq).pipe(catchError((error) => {
    if (error.status === 401 && !req.url.includes("/auth/")) {
      authService.logout();
    }
    return throwError(() => error);
  }));
};

// src/app/app.config.ts
function initAuth(authService) {
  return () => authService.restoreSession();
}
var appConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([credentialsInterceptor])),
    {
      provide: APP_INITIALIZER,
      useFactory: initAuth,
      deps: [AuthService],
      multi: true
    }
  ]
};

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
//# sourceMappingURL=main.js.map
