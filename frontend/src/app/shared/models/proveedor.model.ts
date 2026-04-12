export interface Proveedor {
  idProveedor?: number;
  nombreEmpresa: string;
  nombreContacto?: string;
  direccion?: string;
  telefono: string;
  correo?: string;
  idDocumento: number;
  numeroDocumento: string;
  estado: string;
  // Solo lectura (viene del JOIN)
  readonly tipoDocumento?: string;
  readonly abreviaturaDocumento?: string;
}
