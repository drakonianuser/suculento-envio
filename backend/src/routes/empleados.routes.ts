import { Router } from 'express';
import bcrypt from 'bcryptjs';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { getMySQLPool } from '../config/database';
import { requirePermission } from '../middleware/auth.middleware';
import { cacheInvalidate } from '../middleware/cache.middleware';
import { audit } from '../middleware/audit.middleware';

export const empleadosRouter = Router();

interface EmpleadoBody {
  usuario: string;
  password: string;
  nombre: string;
  segundoNombre?: string | null;
  apellido: string;
  segundoApellido?: string | null;
  idCargo: number;
  idPerfil: number;
  correo?: string | null;
  telefono: string;
  idDocumento: number;
  numeroDocumento: string;
  fechaContratacion: string;
}

const SELECT_EMPLEADO = `
  SELECT
    e.ID_EMPLEADO            AS idEmpleado,
    e.USUARIO                AS usuario,
    e.NOMBRE                 AS nombre,
    e.SEGUNDO_NOMBRE         AS segundoNombre,
    e.APELLIDO               AS apellido,
    e.SEGUNDO_APELLIDO       AS segundoApellido,
    e.ID_CARGO               AS idCargo,
    e.ID_PERFIL              AS idPerfil,
    e.CORREO                 AS correo,
    e.TELEFONO               AS telefono,
    e.ID_DOCUMENTO           AS idDocumento,
    e.NUMERO_DOCUMENTO       AS numeroDocumento,
    DATE_FORMAT(e.FECHA_CONTRATACION, '%Y-%m-%d') AS fechaContratacion,
    e.ESTADO                 AS estado,
    c.NOMBRE_CARGO           AS nombreCargo,
    p.NOMBRE_PERFIL          AS nombrePerfil,
    d.NOMBRE                 AS tipoDocumento,
    d.ABREVIATURA            AS abreviaturaDocumento
  FROM MAESTRO_EMPLEADO e
  JOIN CARGO c               ON c.ID_CARGO = e.ID_CARGO
  JOIN PERFIL p              ON p.ID_PERFIL = e.ID_PERFIL
  JOIN TIPO_DOCUMENTO_IDENTIDAD d ON d.ID_DOCUMENTO_IDENTIDAD = e.ID_DOCUMENTO
`;

// GET /api/empleados
empleadosRouter.get('/', requirePermission('/empleados', 'leer'), async (_req, res) => {
  try {
    const [rows] = await getMySQLPool().execute<RowDataPacket[]>(
      `${SELECT_EMPLEADO} ORDER BY e.APELLIDO, e.NOMBRE`,
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener empleados', error });
  }
});

// GET /api/empleados/:id
empleadosRouter.get('/:id', requirePermission('/empleados', 'leer'), async (req, res) => {
  try {
    const [rows] = await getMySQLPool().execute<RowDataPacket[]>(
      `${SELECT_EMPLEADO} WHERE e.ID_EMPLEADO = ?`,
      [req.params['id']],
    );
    if (rows.length === 0) {
      res.status(404).json({ message: 'Empleado no encontrado' });
      return;
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener empleado', error });
  }
});

// POST /api/empleados
empleadosRouter.post('/', requirePermission('/empleados/nuevo', 'crear'), cacheInvalidate('catalogos:perfiles'), audit('MAESTRO_EMPLEADO', 'CREAR'), async (req, res) => {
  const body = req.body as Partial<EmpleadoBody>;

  if (!body.usuario || !body.password || !body.nombre || !body.apellido || !body.idCargo || !body.idPerfil || !body.telefono || !body.idDocumento || !body.numeroDocumento || !body.fechaContratacion) {
    res.status(400).json({ message: 'usuario, password, nombre, apellido, idCargo, idPerfil, telefono, idDocumento, numeroDocumento y fechaContratacion son requeridos' });
    return;
  }

  try {
    const hashedPassword = await bcrypt.hash(body.password, 10);
    const [result] = await getMySQLPool().execute<ResultSetHeader>(
      "INSERT INTO MAESTRO_EMPLEADO (USUARIO, PASSWORD, NOMBRE, SEGUNDO_NOMBRE, APELLIDO, SEGUNDO_APELLIDO, ID_CARGO, ID_PERFIL, CORREO, TELEFONO, ID_DOCUMENTO, NUMERO_DOCUMENTO, FECHA_CONTRATACION, ESTADO) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ACTIVO')",
      [body.usuario, hashedPassword, body.nombre, body.segundoNombre ?? null, body.apellido, body.segundoApellido ?? null, body.idCargo, body.idPerfil, body.correo ?? null, body.telefono, body.idDocumento, body.numeroDocumento, body.fechaContratacion],
    );
    res.status(201).json({ idEmpleado: result.insertId, message: 'Empleado creado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear empleado', error });
  }
});

// PUT /api/empleados/:id
empleadosRouter.put('/:id', requirePermission('/empleados/nuevo', 'actualizar'), audit('MAESTRO_EMPLEADO', 'ACTUALIZAR'), async (req, res) => {
  const body = req.body as Partial<Omit<EmpleadoBody, 'usuario' | 'password'>>;

  if (!body.nombre || !body.apellido || !body.idCargo || !body.idPerfil || !body.telefono || !body.idDocumento || !body.numeroDocumento || !body.fechaContratacion) {
    res.status(400).json({ message: 'nombre, apellido, idCargo, idPerfil, telefono, idDocumento, numeroDocumento y fechaContratacion son requeridos' });
    return;
  }

  try {
    const [result] = await getMySQLPool().execute<ResultSetHeader>(
      'UPDATE MAESTRO_EMPLEADO SET NOMBRE = ?, SEGUNDO_NOMBRE = ?, APELLIDO = ?, SEGUNDO_APELLIDO = ?, ID_CARGO = ?, ID_PERFIL = ?, CORREO = ?, TELEFONO = ?, ID_DOCUMENTO = ?, NUMERO_DOCUMENTO = ?, FECHA_CONTRATACION = ? WHERE ID_EMPLEADO = ?',
      [body.nombre, body.segundoNombre ?? null, body.apellido, body.segundoApellido ?? null, body.idCargo, body.idPerfil, body.correo ?? null, body.telefono, body.idDocumento, body.numeroDocumento, body.fechaContratacion, req.params['id']],
    );
    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'Empleado no encontrado' });
      return;
    }
    res.json({ message: 'Empleado actualizado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar empleado', error });
  }
});

// PATCH /api/empleados/:id/estado
empleadosRouter.patch('/:id/estado', requirePermission('/empleados/nuevo', 'actualizar'), async (req, res) => {
  const { estado } = req.body as { estado?: string };

  if (!estado || !['ACTIVO', 'INACTIVO'].includes(estado)) {
    res.status(400).json({ message: 'estado debe ser ACTIVO o INACTIVO' });
    return;
  }

  try {
    const [result] = await getMySQLPool().execute<ResultSetHeader>(
      'UPDATE MAESTRO_EMPLEADO SET ESTADO = ? WHERE ID_EMPLEADO = ?',
      [estado, req.params['id']],
    );
    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'Empleado no encontrado' });
      return;
    }
    res.json({ message: 'Estado actualizado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar estado', error });
  }
});
