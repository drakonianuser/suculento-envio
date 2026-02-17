import { Router } from 'express';
import { getMySQLPool, getRedisClient } from '../config/database';
import mongoose from 'mongoose';

export const router = Router();

router.get('/health', async (_req, res) => {
  const status: Record<string, string> = {};

  try {
    const pool = getMySQLPool();
    const conn = await pool.getConnection();
    conn.release();
    status.mysql = 'ok';
  } catch {
    status.mysql = 'error';
  }

  try {
    const state = mongoose.connection.readyState;
    status.mongodb = state === 1 ? 'ok' : 'error';
  } catch {
    status.mongodb = 'error';
  }

  try {
    const redis = getRedisClient();
    await redis.ping();
    status.redis = 'ok';
  } catch {
    status.redis = 'error';
  }

  const allOk = Object.values(status).every((s) => s === 'ok');
  res.status(allOk ? 200 : 503).json({ status: allOk ? 'healthy' : 'degraded', services: status });
});
