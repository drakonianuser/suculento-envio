import "./chunk-VUJOFXKG.js";

// src/app/features/empleados/empleados.routes.ts
var empleadosRoutes = [
  {
    path: "",
    loadComponent: () => import("./chunk-AWOMMNVC.js").then((m) => m.EmpleadosListaComponent)
  },
  {
    path: "nuevo",
    loadComponent: () => import("./chunk-J35HTQFD.js").then((m) => m.EmpleadosFormularioComponent)
  },
  {
    path: ":id/editar",
    loadComponent: () => import("./chunk-J35HTQFD.js").then((m) => m.EmpleadosFormularioComponent)
  }
];
export {
  empleadosRoutes
};
//# sourceMappingURL=chunk-WNPRU77V.js.map
