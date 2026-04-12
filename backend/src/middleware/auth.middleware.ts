import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { getRedisClient } from '../config/database';

export interface JwtPayload {
  sub: number;
  usuario: string;
  nombre: string;
  apellido: string;
  idPerfil: number;
  nombrePerfil: string;
  permisos: PermisoRuta[];
  jti: string;
  iat?: number;
  exp?: number;
}

export interface PermisoRuta {
  idFuncionalidad: number;
  ruta: string;
  puedeCrear: boolean;
  puedeLeer: boolean;
  puedeActualizar: boolean;
  puedeEliminar: boolean;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

const JWT_SECRET = process.env.JWT_SECRET || 'suculento_secret_dev';

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.token;
  if (!token) {
    res.status(401).json({ message: 'No autenticado' });
    return;
  }

  let decoded: JwtPayload;
  try {
    decoded = jwt.verify(token, JWT_SECRET) as unknown as JwtPayload;
  } catch {
    res.status(401).json({ message: 'Token inválido o expirado' });
    return;
  }

  getRedisClient()
    .get(`blacklist:${decoded.jti}`)
    .then((blacklisted) => {
      if (blacklisted) {
        res.status(401).json({ message: 'Sesión cerrada' });
        return;
      }
      req.user = decoded;
      next();
    })
    .catch(() => {
      // Si Redis falla, aceptamos el token (no bloqueamos el servicio)
      req.user = decoded;
      next();
    });
}

type Accion = 'crear' | 'leer' | 'actualizar' | 'eliminar';

export function requirePermission(ruta: string, accion: Accion) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: 'No autenticado' });
      return;
    }

    const permiso = user.permisos.find((p) => p.ruta === ruta);
    if (!permiso) {
      res.status(403).json({ message: 'Sin acceso a este módulo' });
      return;
    }

    const tiene =
      accion === 'crear'      ? permiso.puedeCrear :
      accion === 'leer'       ? permiso.puedeLeer :
      accion === 'actualizar' ? permiso.puedeActualizar :
                                permiso.puedeEliminar;

    if (!tiene) {
      res.status(403).json({ message: `Sin permiso para ${accion}` });
      return;
    }

    next();
  };
}

export { JWT_SECRET };
