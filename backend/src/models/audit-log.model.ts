import mongoose, { Schema, Document } from 'mongoose';

export interface IAuditLog extends Document {
  idEmpleado: number;
  usuario: string;
  accion: 'CREAR' | 'ACTUALIZAR' | 'ELIMINAR' | 'LOGIN' | 'LOGOUT';
  tablaAfectada: string;
  idRegistro?: number;
  detalle?: Record<string, unknown>;
  fecha: Date;
  ipOrigen?: string;
}

const AuditLogSchema = new Schema<IAuditLog>(
  {
    idEmpleado:    { type: Number, required: true, index: true },
    usuario:       { type: String, required: true },
    accion:        { type: String, required: true, enum: ['CREAR', 'ACTUALIZAR', 'ELIMINAR', 'LOGIN', 'LOGOUT'] },
    tablaAfectada: { type: String, required: true },
    idRegistro:    { type: Number },
    detalle:       { type: Schema.Types.Mixed },
    fecha:         { type: Date, default: Date.now, index: true },
    ipOrigen:      { type: String },
  },
  {
    collection: 'audit_logs',
    timestamps: false,
  },
);

export const AuditLog = mongoose.model<IAuditLog>('AuditLog', AuditLogSchema);
