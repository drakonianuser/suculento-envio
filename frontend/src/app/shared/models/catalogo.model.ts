export interface TipoDocumento {
  readonly idDocumentoIdentidad: number;
  readonly nombre: string;
  readonly abreviatura: string;
}

export interface Cargo {
  readonly idCargo: number;
  readonly nombreCargo: string;
}

export interface Perfil {
  readonly idPerfil: number;
  readonly nombrePerfil: string;
  readonly descripcion?: string;
  readonly estado: string;
}
