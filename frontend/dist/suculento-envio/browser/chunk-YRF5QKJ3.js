import "./chunk-VUJOFXKG.js";

// src/app/features/proveedores/proveedores.routes.ts
var proveedoresRoutes = [
  {
    path: "",
    loadComponent: () => import("./chunk-7YLR773E.js").then((m) => m.ProveedoresListaComponent)
  },
  {
    path: "nuevo",
    loadComponent: () => import("./chunk-2W4O35FE.js").then((m) => m.ProveedoresFormularioComponent)
  },
  {
    path: ":id/editar",
    loadComponent: () => import("./chunk-2W4O35FE.js").then((m) => m.ProveedoresFormularioComponent)
  }
];
export {
  proveedoresRoutes
};
//# sourceMappingURL=chunk-YRF5QKJ3.js.map
