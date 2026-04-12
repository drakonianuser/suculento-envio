import { Router } from 'express';
import type { RowDataPacket } from 'mysql2';
import { getMySQLPool } from '../config/database';
import { cacheGet } from '../middleware/cache.middleware';

export const dashboardRouter = Router();

// GET /api/dashboard/stats
dashboardRouter.get('/stats', cacheGet('dashboard:stats', 30), async (_req, res) => {
  const pool = getMySQLPool();

  try {
    const [[plantas], [plantasStockBajo], [clientes], [proveedores], [ventasMes]] =
      await Promise.all([
        pool.execute<RowDataPacket[]>('SELECT COUNT(*) AS total FROM INVENTARIO_PLANTAS'),
        pool.execute<RowDataPacket[]>(
          'SELECT COUNT(*) AS total FROM INVENTARIO_PLANTAS WHERE STOCK <= STOCK_MINIMO',
        ),
        pool.execute<RowDataPacket[]>('SELECT COUNT(*) AS total FROM MAESTRO_CLIENTE'),
        pool.execute<RowDataPacket[]>(
          "SELECT COUNT(*) AS total FROM MAESTRO_PROVEEDOR WHERE ESTADO = 'ACTIVO'",
        ),
        pool.execute<RowDataPacket[]>(`
          SELECT
            COUNT(*)                      AS totalVentas,
            COALESCE(SUM(TOTAL), 0)       AS montoTotal
          FROM MAESTRO_VENTA
          WHERE YEAR(FECHA_VENTA)  = YEAR(CURDATE())
            AND MONTH(FECHA_VENTA) = MONTH(CURDATE())
        `),
      ]);

    res.json({
      totalPlantas:      Number(plantas[0]['total']),
      plantasStockBajo:  Number(plantasStockBajo[0]['total']),
      totalClientes:     Number(clientes[0]['total']),
      totalProveedores:  Number(proveedores[0]['total']),
      ventasMes:         Number(ventasMes[0]['totalVentas']),
      montoVentasMes:    Number(ventasMes[0]['montoTotal']),
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener estadísticas', error });
  }
});
