import "./chunk-VUJOFXKG.js";

// src/app/features/plantas/plantas.routes.ts
var plantasRoutes = [
  {
    path: "",
    loadComponent: () => import("./chunk-KPBVA4LD.js").then((m) => m.PlantasListaComponent)
  },
  {
    path: "nuevo",
    loadComponent: () => import("./chunk-NF7643QB.js").then((m) => m.PlantasFormularioComponent)
  },
  {
    path: ":id/editar",
    loadComponent: () => import("./chunk-NF7643QB.js").then((m) => m.PlantasFormularioComponent)
  }
];
export {
  plantasRoutes
};
//# sourceMappingURL=chunk-Y5HOEJ2L.js.map
