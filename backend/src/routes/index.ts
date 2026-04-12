import { Router } from 'express';
import mongoose from 'mongoose';
import { getMySQLPool, getRedisClient } from '../config/database';
import { requireAuth } from '../middleware/auth.middleware';
import { authRouter }        from './auth.routes';
import { dashboardRouter }   from './dashboard.routes';
import { plantasRouter }     from './plantas.routes';
import { clientesRouter }    from './clientes.routes';
import { empleadosRouter }   from './empleados.routes';
import { proveedoresRouter } from './proveedores.routes';
import { ventasRouter }      from './ventas.routes';
import { catalogosRouter }   from './catalogos.routes';

export const router = Router();

// Health check
router.get('/health', async (_req, res) => {
  const status: Record<string, string> = {};

  try {
    const conn = await getMySQLPool().getConnection();
    conn.release();
    status.mysql = 'ok';
  } catch {
    status.mysql = 'error';
  }

  try {
    status.mongodb = mongoose.connection.readyState === 1 ? 'ok' : 'error';
  } catch {
    status.mongodb = 'error';
  }

  try {
    await getRedisClient().ping();
    status.redis = 'ok';
  } catch {
    status.redis = 'error';
  }

  const allOk = Object.values(status).every((s) => s === 'ok');
  res.status(allOk ? 200 : 503).json({ status: allOk ? 'healthy' : 'degraded', services: status });
});

// Autenticación (pública)
router.use('/auth', authRouter);

// Recursos (requieren token válido)
router.use('/dashboard', requireAuth, dashboardRouter);
router.use('/plantas',     requireAuth, plantasRouter);
router.use('/clientes',    requireAuth, clientesRouter);
router.use('/empleados',   requireAuth, empleadosRouter);
router.use('/proveedores', requireAuth, proveedoresRouter);
router.use('/ventas',      requireAuth, ventasRouter);
router.use('/catalogos',   requireAuth, catalogosRouter);
