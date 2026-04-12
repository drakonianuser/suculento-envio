import { Router } from 'express';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { getMySQLPool } from '../config/database';
import { requirePermission } from '../middleware/auth.middleware';
import { cacheGet, cacheInvalidate } from '../middleware/cache.middleware';
import { audit } from '../middleware/audit.middleware';

const TTL_LISTA  = 60;      // 1 min — lista completa
const TTL_ITEM   = 5 * 60;  // 5 min — detalle individual
const KEY_LISTA  = 'plantas:lista';
const KEY_ITEM   = (id: string) => `plantas:item:${id}`;

export const plantasRouter = Router();

interface PlantaBody {
  nombreComun: string;
  nombreCientifico?: string | null;
  tipo?: string | null;
  precio: number;
  stock: number;
  stockMinimo?: number;
  descripcion?: string | null;
  cuidados?: string | null;
  fechaIngreso: string;
  idProveedor?: number | null;
}

const SELECT_PLANTA = `
  SELECT
    ID_PLANTA               AS idPlanta,
    NOMBRE_COMUN            AS nombreComun,
    NOMBRE_CIENTIFICO       AS nombreCientifico,
    TIPO                    AS tipo,
    PRECIO                  AS precio,
    STOCK                   AS stock,
    STOCK_MINIMO            AS stockMinimo,
    DESCRIPCION             AS descripcion,
    CUIDADOS                AS cuidados,
    DATE_FORMAT(FECHA_INGRESO, '%Y-%m-%d') AS fechaIngreso,
    ID_PROVEEDOR            AS idProveedor
  FROM INVENTARIO_PLANTAS
`;

// GET /api/plantas
plantasRouter.get('/', requirePermission('/inventario/plantas', 'leer'), cacheGet(KEY_LISTA, TTL_LISTA), async (_req, res) => {
  try {
    const [rows] = await getMySQLPool().execute<RowDataPacket[]>(
      `${SELECT_PLANTA} ORDER BY NOMBRE_COMUN`,
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener plantas', error });
  }
});

// GET /api/plantas/:id
plantasRouter.get('/:id', requirePermission('/inventario/plantas', 'leer'), cacheGet((req) => KEY_ITEM(req.params['id'] as string), TTL_ITEM), async (req, res) => {
  try {
    const [rows] = await getMySQLPool().execute<RowDataPacket[]>(
      `${SELECT_PLANTA} WHERE ID_PLANTA = ?`,
      [req.params['id']],
    );
    if (rows.length === 0) {
      res.status(404).json({ message: 'Planta no encontrada' });
      return;
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener planta', error });
  }
});

// POST /api/plantas
plantasRouter.post('/', requirePermission('/inventario/plantas/nuevo', 'crear'), cacheInvalidate('plantas:*'), audit('INVENTARIO_PLANTAS', 'CREAR'), async (req, res) => {
  const body = req.body as Partial<PlantaBody>;

  if (!body.nombreComun || body.precio === undefined || body.stock === undefined || !body.fechaIngreso) {
    res.status(400).json({ message: 'nombreComun, precio, stock y fechaIngreso son requeridos' });
    return;
  }

  try {
    const [result] = await getMySQLPool().execute<ResultSetHeader>(
      'INSERT INTO INVENTARIO_PLANTAS (NOMBRE_COMUN, NOMBRE_CIENTIFICO, TIPO, PRECIO, STOCK, STOCK_MINIMO, DESCRIPCION, CUIDADOS, FECHA_INGRESO, ID_PROVEEDOR) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [body.nombreComun, body.nombreCientifico ?? null, body.tipo ?? null, body.precio, body.stock, body.stockMinimo ?? 0, body.descripcion ?? null, body.cuidados ?? null, body.fechaIngreso, body.idProveedor ?? null],
    );
    res.status(201).json({ idPlanta: result.insertId, message: 'Planta creada' });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear planta', error });
  }
});

// PUT /api/plantas/:id
plantasRouter.put('/:id', requirePermission('/inventario/plantas/nuevo', 'actualizar'), cacheInvalidate('plantas:*'), audit('INVENTARIO_PLANTAS', 'ACTUALIZAR'), async (req, res) => {
  const body = req.body as Partial<PlantaBody>;

  if (!body.nombreComun || body.precio === undefined || body.stock === undefined || !body.fechaIngreso) {
    res.status(400).json({ message: 'nombreComun, precio, stock y fechaIngreso son requeridos' });
    return;
  }

  try {
    const [result] = await getMySQLPool().execute<ResultSetHeader>(
      'UPDATE INVENTARIO_PLANTAS SET NOMBRE_COMUN = ?, NOMBRE_CIENTIFICO = ?, TIPO = ?, PRECIO = ?, STOCK = ?, STOCK_MINIMO = ?, DESCRIPCION = ?, CUIDADOS = ?, FECHA_INGRESO = ?, ID_PROVEEDOR = ? WHERE ID_PLANTA = ?',
      [body.nombreComun, body.nombreCientifico ?? null, body.tipo ?? null, body.precio, body.stock, body.stockMinimo ?? 0, body.descripcion ?? null, body.cuidados ?? null, body.fechaIngreso, body.idProveedor ?? null, req.params['id']],
    );
    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'Planta no encontrada' });
      return;
    }
    res.json({ message: 'Planta actualizada' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar planta', error });
  }
});

// DELETE /api/plantas/:id
plantasRouter.delete('/:id', requirePermission('/inventario/plantas/nuevo', 'eliminar'), cacheInvalidate('plantas:*'), audit('INVENTARIO_PLANTAS', 'ELIMINAR'), async (req, res) => {
  try {
    const [result] = await getMySQLPool().execute<ResultSetHeader>(
      'DELETE FROM INVENTARIO_PLANTAS WHERE ID_PLANTA = ?',
      [req.params['id']],
    );
    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'Planta no encontrada' });
      return;
    }
    res.json({ message: 'Planta eliminada' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar planta', error });
  }
});
