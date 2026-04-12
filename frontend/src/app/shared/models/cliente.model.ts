export interface Cliente {
  idCliente?: number;
  nombre: string;
  segundoNombre?: string;
  apellido: string;
  segundoApellido?: string;
  idDocumento: number;
  numeroDocumento: string;
  direccion: string;
  telefonoContacto: string;
  correo?: string;
  // Solo lectura (viene del JOIN)
  readonly tipoDocumento?: string;
  readonly abreviaturaDocumento?: string;
}
