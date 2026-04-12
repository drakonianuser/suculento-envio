export interface Empleado {
  idEmpleado?: number;
  usuario: string;
  password?: string;
  nombre: string;
  segundoNombre?: string;
  apellido: string;
  segundoApellido?: string;
  idCargo: number;
  idPerfil: number;
  correo?: string;
  telefono: string;
  idDocumento: number;
  numeroDocumento: string;
  fechaContratacion: string;
  estado: string;
  // Solo lectura (viene del JOIN)
  readonly nombreCargo?: string;
  readonly nombrePerfil?: string;
  readonly tipoDocumento?: string;
  readonly abreviaturaDocumento?: string;
}
