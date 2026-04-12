import { Router } from 'express';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';
import { getMySQLPool } from '../config/database';
import { requirePermission } from '../middleware/auth.middleware';
import { cacheGet, cacheInvalidate } from '../middleware/cache.middleware';
import { audit } from '../middleware/audit.middleware';

const TTL_LISTA = 30;       // 30 s — las ventas cambian frecuentemente
const TTL_ITEM  = 2 * 60;   // 2 min
const KEY_LISTA = 'ventas:lista';
const KEY_ITEM  = (id: string) => `ventas:item:${id}`;

export const ventasRouter = Router();

interface DetalleBody {
  idPlanta: number;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

interface VentaBody {
  idCliente: number;
  idEmpleado: number;
  fechaVenta: string;
  total: number;
  metodoPago: string;
  estado: string;
  detalles: DetalleBody[];
}

// GET /api/ventas
ventasRouter.get('/', requirePermission('/ventas', 'leer'), cacheGet(KEY_LISTA, TTL_LISTA), async (_req, res) => {
  try {
    const [rows] = await getMySQLPool().execute<RowDataPacket[]>(`
      SELECT
        v.ID_VENTA                                   AS idVenta,
        v.ID_CLIENTE                                 AS idCliente,
        v.ID_EMPLEADO                                AS idEmpleado,
        DATE_FORMAT(v.FECHA_VENTA, '%Y-%m-%d')       AS fechaVenta,
        v.TOTAL                                      AS total,
        v.METODO_PAGO                                AS metodoPago,
        v.ESTADO                                     AS estado,
        CONCAT(c.NOMBRE, ' ', c.APELLIDO)            AS nombreCliente,
        CONCAT(e.NOMBRE, ' ', e.APELLIDO)            AS nombreEmpleado
      FROM MAESTRO_VENTA v
      JOIN MAESTRO_CLIENTE  c ON c.ID_CLIENTE  = v.ID_CLIENTE
      JOIN MAESTRO_EMPLEADO e ON e.ID_EMPLEADO = v.ID_EMPLEADO
      ORDER BY v.FECHA_VENTA DESC, v.ID_VENTA DESC
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener ventas', error });
  }
});

// GET /api/ventas/:id  (incluye detalles)
ventasRouter.get('/:id', requirePermission('/ventas', 'leer'), cacheGet((req) => KEY_ITEM(req.params['id'] as string), TTL_ITEM), async (req, res) => {
  try {
    const pool = getMySQLPool();

    const [ventaRows] = await pool.execute<RowDataPacket[]>(`
      SELECT
        v.ID_VENTA                                   AS idVenta,
        v.ID_CLIENTE                                 AS idCliente,
        v.ID_EMPLEADO                                AS idEmpleado,
        DATE_FORMAT(v.FECHA_VENTA, '%Y-%m-%d')       AS fechaVenta,
        v.TOTAL                                      AS total,
        v.METODO_PAGO                                AS metodoPago,
        v.ESTADO                                     AS estado,
        CONCAT(c.NOMBRE, ' ', c.APELLIDO)            AS nombreCliente,
        CONCAT(e.NOMBRE, ' ', e.APELLIDO)            AS nombreEmpleado
      FROM MAESTRO_VENTA v
      JOIN MAESTRO_CLIENTE  c ON c.ID_CLIENTE  = v.ID_CLIENTE
      JOIN MAESTRO_EMPLEADO e ON e.ID_EMPLEADO = v.ID_EMPLEADO
      WHERE v.ID_VENTA = ?
    `, [req.params['id']]);

    if (ventaRows.length === 0) {
      res.status(404).json({ message: 'Venta no encontrada' });
      return;
    }

    const [detalleRows] = await pool.execute<RowDataPacket[]>(`
      SELECT
        d.ID_DETALLE_VENTA    AS idDetalleVenta,
        d.ID_VENTA            AS idVenta,
        d.ID_PLANTA           AS idPlanta,
        d.CANTIDAD            AS cantidad,
        d.PRECIO_UNITARIO     AS precioUnitario,
        d.SUBTOTAL            AS subtotal,
        p.NOMBRE_COMUN        AS nombrePlanta
      FROM DETALLE_VENTA d
      JOIN INVENTARIO_PLANTAS p ON p.ID_PLANTA = d.ID_PLANTA
      WHERE d.ID_VENTA = ?
    `, [req.params['id']]);

    res.json({ ...ventaRows[0], detalles: detalleRows });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener venta', error });
  }
});

// POST /api/ventas  (crea venta + detalles en transacción)
// Invalida también plantas:* porque la venta descuenta stock
ventasRouter.post('/', requirePermission('/ventas/nuevo', 'crear'), cacheInvalidate('ventas:*', 'plantas:*'), audit('MAESTRO_VENTA', 'CREAR'), async (req, res) => {
  const body = req.body as Partial<VentaBody>;

  if (!body.idCliente || !body.idEmpleado || !body.fechaVenta || body.total === undefined || !body.metodoPago || !body.estado || !Array.isArray(body.detalles) || body.detalles.length === 0) {
    res.status(400).json({ message: 'idCliente, idEmpleado, fechaVenta, total, metodoPago, estado y al menos un detalle son requeridos' });
    return;
  }

  const pool = getMySQLPool();
  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    const [ventaResult] = await conn.execute<ResultSetHeader>(
      'INSERT INTO MAESTRO_VENTA (ID_CLIENTE, ID_EMPLEADO, FECHA_VENTA, TOTAL, METODO_PAGO, ESTADO) VALUES (?, ?, ?, ?, ?, ?)',
      [body.idCliente, body.idEmpleado, body.fechaVenta, body.total, body.metodoPago, body.estado],
    );
    const idVenta = ventaResult.insertId;

    for (const d of body.detalles) {
      await conn.execute<ResultSetHeader>(
        'INSERT INTO DETALLE_VENTA (ID_VENTA, ID_PLANTA, CANTIDAD, PRECIO_UNITARIO, SUBTOTAL) VALUES (?, ?, ?, ?, ?)',
        [idVenta, d.idPlanta, d.cantidad, d.precioUnitario, d.subtotal],
      );
      await conn.execute<ResultSetHeader>(
        'UPDATE INVENTARIO_PLANTAS SET STOCK = STOCK - ? WHERE ID_PLANTA = ?',
        [d.cantidad, d.idPlanta],
      );
    }

    await conn.commit();
    res.status(201).json({ idVenta, message: 'Venta registrada' });
  } catch (error) {
    await conn.rollback();
    res.status(500).json({ message: 'Error al registrar venta', error });
  } finally {
    conn.release();
  }
});

// PATCH /api/ventas/:id/estado
ventasRouter.patch('/:id/estado', requirePermission('/ventas/nuevo', 'actualizar'), cacheInvalidate('ventas:*'), async (req, res) => {
  const { estado } = req.body as { estado?: string };

  if (!estado) {
    res.status(400).json({ message: 'estado es requerido' });
    return;
  }

  try {
    const [result] = await getMySQLPool().execute<ResultSetHeader>(
      'UPDATE MAESTRO_VENTA SET ESTADO = ? WHERE ID_VENTA = ?',
      [estado, req.params['id']],
    );
    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'Venta no encontrada' });
      return;
    }
    res.json({ message: 'Estado actualizado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar estado', error });
  }
});
