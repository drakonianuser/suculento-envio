import { Router } from 'express';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { getMySQLPool } from '../config/database';
import { requirePermission } from '../middleware/auth.middleware';
import { cacheGet, cacheInvalidate } from '../middleware/cache.middleware';
import { audit } from '../middleware/audit.middleware';

const TTL_LISTA = 2 * 60; // 2 min
const TTL_ITEM  = 5 * 60; // 5 min
const KEY_LISTA = 'proveedores:lista';
const KEY_ITEM  = (id: string) => `proveedores:item:${id}`;

export const proveedoresRouter = Router();

interface ProveedorBody {
  nombreEmpresa: string;
  nombreContacto?: string | null;
  direccion?: string | null;
  telefono: string;
  correo?: string | null;
  idDocumento: number;
  numeroDocumento: string;
}

const SELECT_PROVEEDOR = `
  SELECT
    p.ID_PROVEEDOR           AS idProveedor,
    p.NOMBRE_EMPRESA         AS nombreEmpresa,
    p.NOMBRE_CONTACTO        AS nombreContacto,
    p.DIRECCION              AS direccion,
    p.TELEFONO               AS telefono,
    p.CORREO                 AS correo,
    p.ID_DOCUMENTO           AS idDocumento,
    p.NUMERO_DOCUMENTO       AS numeroDocumento,
    p.ESTADO                 AS estado,
    d.NOMBRE                 AS tipoDocumento,
    d.ABREVIATURA            AS abreviaturaDocumento
  FROM MAESTRO_PROVEEDOR p
  JOIN TIPO_DOCUMENTO_IDENTIDAD d ON d.ID_DOCUMENTO_IDENTIDAD = p.ID_DOCUMENTO
`;

// GET /api/proveedores
proveedoresRouter.get('/', requirePermission('/proveedores', 'leer'), cacheGet(KEY_LISTA, TTL_LISTA), async (_req, res) => {
  try {
    const [rows] = await getMySQLPool().execute<RowDataPacket[]>(
      `${SELECT_PROVEEDOR} ORDER BY p.NOMBRE_EMPRESA`,
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener proveedores', error });
  }
});

// GET /api/proveedores/:id
proveedoresRouter.get('/:id', requirePermission('/proveedores', 'leer'), cacheGet((req) => KEY_ITEM(req.params['id'] as string), TTL_ITEM), async (req, res) => {
  try {
    const [rows] = await getMySQLPool().execute<RowDataPacket[]>(
      `${SELECT_PROVEEDOR} WHERE p.ID_PROVEEDOR = ?`,
      [req.params['id']],
    );
    if (rows.length === 0) {
      res.status(404).json({ message: 'Proveedor no encontrado' });
      return;
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener proveedor', error });
  }
});

// POST /api/proveedores
proveedoresRouter.post('/', requirePermission('/proveedores/nuevo', 'crear'), cacheInvalidate('proveedores:*'), audit('MAESTRO_PROVEEDOR', 'CREAR'), async (req, res) => {
  const body = req.body as Partial<ProveedorBody>;

  if (!body.nombreEmpresa || !body.telefono || !body.idDocumento || !body.numeroDocumento) {
    res.status(400).json({ message: 'nombreEmpresa, telefono, idDocumento y numeroDocumento son requeridos' });
    return;
  }

  try {
    const [result] = await getMySQLPool().execute<ResultSetHeader>(
      "INSERT INTO MAESTRO_PROVEEDOR (NOMBRE_EMPRESA, NOMBRE_CONTACTO, DIRECCION, TELEFONO, CORREO, ID_DOCUMENTO, NUMERO_DOCUMENTO, ESTADO) VALUES (?, ?, ?, ?, ?, ?, ?, 'ACTIVO')",
      [body.nombreEmpresa, body.nombreContacto ?? null, body.direccion ?? null, body.telefono, body.correo ?? null, body.idDocumento, body.numeroDocumento],
    );
    res.status(201).json({ idProveedor: result.insertId, message: 'Proveedor creado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear proveedor', error });
  }
});

// PUT /api/proveedores/:id
proveedoresRouter.put('/:id', requirePermission('/proveedores/nuevo', 'actualizar'), cacheInvalidate('proveedores:*'), audit('MAESTRO_PROVEEDOR', 'ACTUALIZAR'), async (req, res) => {
  const body = req.body as Partial<ProveedorBody>;

  if (!body.nombreEmpresa || !body.telefono || !body.idDocumento || !body.numeroDocumento) {
    res.status(400).json({ message: 'nombreEmpresa, telefono, idDocumento y numeroDocumento son requeridos' });
    return;
  }

  try {
    const [result] = await getMySQLPool().execute<ResultSetHeader>(
      'UPDATE MAESTRO_PROVEEDOR SET NOMBRE_EMPRESA = ?, NOMBRE_CONTACTO = ?, DIRECCION = ?, TELEFONO = ?, CORREO = ?, ID_DOCUMENTO = ?, NUMERO_DOCUMENTO = ? WHERE ID_PROVEEDOR = ?',
      [body.nombreEmpresa, body.nombreContacto ?? null, body.direccion ?? null, body.telefono, body.correo ?? null, body.idDocumento, body.numeroDocumento, req.params['id']],
    );
    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'Proveedor no encontrado' });
      return;
    }
    res.json({ message: 'Proveedor actualizado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar proveedor', error });
  }
});

// PATCH /api/proveedores/:id/estado
proveedoresRouter.patch('/:id/estado', requirePermission('/proveedores/nuevo', 'actualizar'), cacheInvalidate('proveedores:*'), async (req, res) => {
  const { estado } = req.body as { estado?: string };

  if (!estado || !['ACTIVO', 'INACTIVO'].includes(estado)) {
    res.status(400).json({ message: 'estado debe ser ACTIVO o INACTIVO' });
    return;
  }

  try {
    const [result] = await getMySQLPool().execute<ResultSetHeader>(
      'UPDATE MAESTRO_PROVEEDOR SET ESTADO = ? WHERE ID_PROVEEDOR = ?',
      [estado, req.params['id']],
    );
    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'Proveedor no encontrado' });
      return;
    }
    res.json({ message: 'Estado actualizado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar estado', error });
  }
});
