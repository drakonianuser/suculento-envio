export interface PermisoRuta {
  readonly idFuncionalidad: number;
  readonly ruta: string;
  readonly puedeCrear: boolean;
  readonly puedeLeer: boolean;
  readonly puedeActualizar: boolean;
  readonly puedeEliminar: boolean;
}

export interface AuthUser {
  readonly sub: number;
  readonly usuario: string;
  readonly nombre: string;
  readonly apellido: string;
  readonly idPerfil: number;
  readonly nombrePerfil: string;
  readonly permisos: PermisoRuta[];
}

export interface LoginRequest {
  usuario: string;
  password: string;
}
