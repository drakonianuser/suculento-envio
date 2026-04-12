import "./chunk-VUJOFXKG.js";

// src/app/features/clientes/clientes.routes.ts
var clientesRoutes = [
  {
    path: "",
    loadComponent: () => import("./chunk-WLCYIYXO.js").then((m) => m.ClientesListaComponent)
  },
  {
    path: "nuevo",
    loadComponent: () => import("./chunk-GAMNVRIY.js").then((m) => m.ClientesFormularioComponent)
  },
  {
    path: ":id/editar",
    loadComponent: () => import("./chunk-GAMNVRIY.js").then((m) => m.ClientesFormularioComponent)
  }
];
export {
  clientesRoutes
};
//# sourceMappingURL=chunk-VLYZNQBY.js.map
