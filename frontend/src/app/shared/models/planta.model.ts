export interface Planta {
  idPlanta?: number;
  nombreComun: string;
  nombreCientifico?: string;
  tipo?: string;
  precio: number;
  stock: number;
  stockMinimo: number;
  descripcion?: string;
  cuidados?: string;
  fechaIngreso: string;
  idProveedor?: number;
}
