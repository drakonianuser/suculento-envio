export interface DetalleVenta {
  idDetalleVenta?: number;
  idVenta?: number;
  idPlanta: number;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
  // Solo lectura (viene del JOIN)
  readonly nombrePlanta?: string;
}

export interface Venta {
  idVenta?: number;
  idCliente: number;
  idEmpleado: number;
  fechaVenta: string;
  total: number;
  metodoPago: string;
  estado: string;
  detalles?: DetalleVenta[];
  // Solo lectura (viene del JOIN)
  readonly nombreCliente?: string;
  readonly nombreEmpleado?: string;
}

export type NuevaVenta = Omit<Venta, 'idVenta' | 'nombreCliente' | 'nombreEmpleado'> & {
  detalles: DetalleVenta[];
};
