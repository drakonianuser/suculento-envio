import { Request, Response, NextFunction } from 'express';
import { AuditLog } from '../models/audit-log.model';

type Accion = 'CREAR' | 'ACTUALIZAR' | 'ELIMINAR' | 'LOGIN' | 'LOGOUT';

/**
 * Middleware de auditoría. Registra la operación en MongoDB después
 * de que la respuesta es enviada (no bloquea la request).
 *
 * @param tabla   Nombre de la tabla afectada (ej: 'INVENTARIO_PLANTAS')
 * @param accion  Tipo de operación
 */
export function audit(tabla: string, accion: Accion) {
  return (req: Request, res: Response, next: NextFunction) => {
    res.on('finish', () => {
      // Solo auditar operaciones exitosas
      if (res.statusCode < 200 || res.statusCode >= 300) return;
      if (!req.user) return;

      // Intentar extraer el id del registro desde body o params
      const idRegistro: number | undefined =
        res.locals['insertId'] ??
        (req.params['id'] ? Number(req.params['id']) : undefined);

      AuditLog.create({
        idEmpleado:    req.user.sub,
        usuario:       req.user.usuario,
        accion,
        tablaAfectada: tabla,
        idRegistro,
        detalle:       accion !== 'ELIMINAR' ? req.body : undefined,
        ipOrigen:      req.ip,
      }).catch((err) => {
        // No bloquear el flujo si MongoDB falla
        console.error('[Audit] Error al guardar log:', err);
      });
    });

    next();
  };
}
