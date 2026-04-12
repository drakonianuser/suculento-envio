import { Router } from 'express';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { getMySQLPool } from '../config/database';
import { requirePermission } from '../middleware/auth.middleware';
import { cacheGet, cacheInvalidate } from '../middleware/cache.middleware';
import { audit } from '../middleware/audit.middleware';

const TTL_LISTA = 2 * 60;
const TTL_ITEM  = 5 * 60;
const KEY_LISTA = 'clientes:lista';
const KEY_ITEM  = (id: string) => `clientes:item:${id}`;

export const clientesRouter = Router();

interface ClienteBody {
  nombre: string;
  segundoNombre?: string | null;
  apellido: string;
  segundoApellido?: string | null;
  idDocumento: number;
  numeroDocumento: string;
  direccion: string;
  telefonoContacto: string;
  correo?: string | null;
}

const SELECT_CLIENTE = `
  SELECT
    c.ID_CLIENTE             AS idCliente,
    c.NOMBRE                 AS nombre,
    c.SEGUNDO_NOMBRE         AS segundoNombre,
    c.APELLIDO               AS apellido,
    c.SEGUNDO_APELLIDO       AS segundoApellido,
    c.ID_DOCUMENTO           AS idDocumento,
    c.NUMERO_DOCUMENTO       AS numeroDocumento,
    c.DIRECCION              AS direccion,
    c.TELEFONO_CONTACTO      AS telefonoContacto,
    c.CORREO                 AS correo,
    d.NOMBRE                 AS tipoDocumento,
    d.ABREVIATURA            AS abreviaturaDocumento
  FROM MAESTRO_CLIENTE c
  JOIN TIPO_DOCUMENTO_IDENTIDAD d ON d.ID_DOCUMENTO_IDENTIDAD = c.ID_DOCUMENTO
`;

// GET /api/clientes
clientesRouter.get('/', requirePermission('/clientes', 'leer'), cacheGet(KEY_LISTA, TTL_LISTA), async (_req, res) => {
  try {
    const [rows] = await getMySQLPool().execute<RowDataPacket[]>(
      `${SELECT_CLIENTE} ORDER BY c.APELLIDO, c.NOMBRE`,
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener clientes', error });
  }
});

// GET /api/clientes/:id
clientesRouter.get('/:id', requirePermission('/clientes', 'leer'), cacheGet((req) => KEY_ITEM(req.params['id'] as string), TTL_ITEM), async (req, res) => {
  try {
    const [rows] = await getMySQLPool().execute<RowDataPacket[]>(
      `${SELECT_CLIENTE} WHERE c.ID_CLIENTE = ?`,
      [req.params['id']],
    );
    if (rows.length === 0) {
      res.status(404).json({ message: 'Cliente no encontrado' });
      return;
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener cliente', error });
  }
});

// POST /api/clientes
clientesRouter.post('/', requirePermission('/clientes/nuevo', 'crear'), cacheInvalidate('clientes:*'), audit('MAESTRO_CLIENTE', 'CREAR'), async (req, res) => {
  const body = req.body as Partial<ClienteBody>;

  if (!body.nombre || !body.apellido || !body.idDocumento || !body.numeroDocumento || !body.direccion || !body.telefonoContacto) {
    res.status(400).json({ message: 'nombre, apellido, idDocumento, numeroDocumento, direccion y telefonoContacto son requeridos' });
    return;
  }

  try {
    const [result] = await getMySQLPool().execute<ResultSetHeader>(
      'INSERT INTO MAESTRO_CLIENTE (NOMBRE, SEGUNDO_NOMBRE, APELLIDO, SEGUNDO_APELLIDO, ID_DOCUMENTO, NUMERO_DOCUMENTO, DIRECCION, TELEFONO_CONTACTO, CORREO) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [body.nombre, body.segundoNombre ?? null, body.apellido, body.segundoApellido ?? null, body.idDocumento, body.numeroDocumento, body.direccion, body.telefonoContacto, body.correo ?? null],
    );
    res.status(201).json({ idCliente: result.insertId, message: 'Cliente creado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear cliente', error });
  }
});

// PUT /api/clientes/:id
clientesRouter.put('/:id', requirePermission('/clientes/nuevo', 'actualizar'), cacheInvalidate('clientes:*'), audit('MAESTRO_CLIENTE', 'ACTUALIZAR'), async (req, res) => {
  const body = req.body as Partial<ClienteBody>;

  if (!body.nombre || !body.apellido || !body.idDocumento || !body.numeroDocumento || !body.direccion || !body.telefonoContacto) {
    res.status(400).json({ message: 'nombre, apellido, idDocumento, numeroDocumento, direccion y telefonoContacto son requeridos' });
    return;
  }

  try {
    const [result] = await getMySQLPool().execute<ResultSetHeader>(
      'UPDATE MAESTRO_CLIENTE SET NOMBRE = ?, SEGUNDO_NOMBRE = ?, APELLIDO = ?, SEGUNDO_APELLIDO = ?, ID_DOCUMENTO = ?, NUMERO_DOCUMENTO = ?, DIRECCION = ?, TELEFONO_CONTACTO = ?, CORREO = ? WHERE ID_CLIENTE = ?',
      [body.nombre, body.segundoNombre ?? null, body.apellido, body.segundoApellido ?? null, body.idDocumento, body.numeroDocumento, body.direccion, body.telefonoContacto, body.correo ?? null, req.params['id']],
    );
    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'Cliente no encontrado' });
      return;
    }
    res.json({ message: 'Cliente actualizado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar cliente', error });
  }
});
