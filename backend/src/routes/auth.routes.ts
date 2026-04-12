import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { getMySQLPool, getRedisClient } from '../config/database';
import { requireAuth, JWT_SECRET, JwtPayload, PermisoRuta } from '../middleware/auth.middleware';
import { AuditLog } from '../models/audit-log.model';

export const authRouter = Router();

// POST /api/auth/login
authRouter.post('/login', async (req: Request, res: Response) => {
  const { usuario, password } = req.body as { usuario?: string; password?: string };

  if (!usuario || !password) {
    res.status(400).json({ message: 'Usuario y contraseña requeridos' });
    return;
  }

  const pool = getMySQLPool();

  try {
    // Obtener empleado con sus permisos via JOIN
    const [rows] = await pool.query<any[]>(
      `SELECT
         e.ID_EMPLEADO, e.USUARIO, e.PASSWORD, e.NOMBRE, e.APELLIDO,
         e.ID_PERFIL, e.ESTADO,
         p.NOMBRE_PERFIL,
         f.ID_FUNCIONALIDAD, f.RUTA,
         pf.PUEDE_CREAR, pf.PUEDE_LEER, pf.PUEDE_ACTUALIZAR, pf.PUEDE_ELIMINAR
       FROM MAESTRO_EMPLEADO e
       JOIN PERFIL p ON e.ID_PERFIL = p.ID_PERFIL
       LEFT JOIN PERFIL_FUNCIONALIDAD pf ON p.ID_PERFIL = pf.ID_PERFIL
       LEFT JOIN FUNCIONALIDAD f ON pf.ID_FUNCIONALIDAD = f.ID_FUNCIONALIDAD
         AND f.ESTADO = 'ACTIVO'
       WHERE e.USUARIO = ?`,
      [usuario]
    );

    if (!rows.length) {
      res.status(401).json({ message: 'Credenciales incorrectas' });
      return;
    }

    const empleado = rows[0];

    if (empleado.ESTADO !== 'ACTIVO') {
      res.status(403).json({ message: 'Cuenta inactiva' });
      return;
    }

    // Verificar contraseña (con migración transparente desde plain text)
    const storedPassword: string = empleado.PASSWORD;
    let passwordValida = false;

    if (storedPassword.startsWith('$2b$') || storedPassword.startsWith('$2a$')) {
      passwordValida = await bcrypt.compare(password, storedPassword);
    } else {
      // Contraseña en texto plano (legacy) — comparar y migrar
      passwordValida = storedPassword === password;
      if (passwordValida) {
        const hash = await bcrypt.hash(password, 10);
        await pool.query('UPDATE MAESTRO_EMPLEADO SET PASSWORD = ? WHERE ID_EMPLEADO = ?', [
          hash,
          empleado.ID_EMPLEADO,
        ]);
      }
    }

    if (!passwordValida) {
      res.status(401).json({ message: 'Credenciales incorrectas' });
      return;
    }

    // Construir mapa de permisos
    const permisosMap = new Map<number, PermisoRuta>();
    for (const row of rows) {
      if (row.ID_FUNCIONALIDAD && row.RUTA) {
        permisosMap.set(row.ID_FUNCIONALIDAD, {
          idFuncionalidad: row.ID_FUNCIONALIDAD,
          ruta: row.RUTA,
          puedeCrear:      Boolean(row.PUEDE_CREAR),
          puedeLeer:       Boolean(row.PUEDE_LEER),
          puedeActualizar: Boolean(row.PUEDE_ACTUALIZAR),
          puedeEliminar:   Boolean(row.PUEDE_ELIMINAR),
        });
      }
    }

    const permisos: PermisoRuta[] = Array.from(permisosMap.values());

    const payload: Omit<JwtPayload, 'iat' | 'exp'> = {
      sub:          empleado.ID_EMPLEADO,
      usuario:      empleado.USUARIO,
      nombre:       empleado.NOMBRE,
      apellido:     empleado.APELLIDO,
      idPerfil:     empleado.ID_PERFIL,
      nombrePerfil: empleado.NOMBRE_PERFIL,
      permisos,
      jti:          uuidv4(),
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '8h' });

    const isProduction = process.env.NODE_ENV === 'production';
    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'strict',
      secure:   isProduction,
      maxAge:   8 * 60 * 60 * 1000, // 8 horas en ms
    });

    res.json({
      usuario:      payload.usuario,
      nombre:       payload.nombre,
      apellido:     payload.apellido,
      idPerfil:     payload.idPerfil,
      nombrePerfil: payload.nombrePerfil,
      permisos,
    });

    // Audit login (asíncrono, no bloquea la respuesta)
    AuditLog.create({
      idEmpleado:    payload.sub,
      usuario:       payload.usuario,
      accion:        'LOGIN',
      tablaAfectada: 'MAESTRO_EMPLEADO',
      ipOrigen:      req.ip,
    }).catch(() => {});

  } catch (err) {
    console.error('Error en login:', err);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
});

// POST /api/auth/logout
authRouter.post('/logout', requireAuth, async (req: Request, res: Response) => {
  const user = req.user!;
  const token = req.cookies?.token;

  if (token && user.jti) {
    try {
      // Calcular TTL restante del token para que expire en Redis al mismo tiempo
      const now = Math.floor(Date.now() / 1000);
      const ttl = user.exp ? user.exp - now : 8 * 60 * 60;

      if (ttl > 0) {
        await getRedisClient().set(`blacklist:${user.jti}`, '1', 'EX', ttl);
      }
    } catch (err) {
      console.error('Error al invalidar token en Redis:', err);
    }
  }

  AuditLog.create({
    idEmpleado:    user.sub,
    usuario:       user.usuario,
    accion:        'LOGOUT',
    tablaAfectada: 'MAESTRO_EMPLEADO',
    ipOrigen:      req.ip,
  }).catch(() => {});

  res.clearCookie('token', { httpOnly: true, sameSite: 'strict' });
  res.json({ message: 'Sesión cerrada' });
});

// GET /api/auth/me
authRouter.get('/me', requireAuth, (req: Request, res: Response) => {
  const { sub, usuario, nombre, apellido, idPerfil, nombrePerfil, permisos } = req.user!;
  res.json({ sub, usuario, nombre, apellido, idPerfil, nombrePerfil, permisos });
});
