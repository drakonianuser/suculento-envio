import { Router } from 'express';
import type { RowDataPacket } from 'mysql2';
import { getMySQLPool } from '../config/database';
import { cacheGet } from '../middleware/cache.middleware';

export const catalogosRouter = Router();

const TTL_CATALOGOS = 60 * 60; // 1 hora — datos que casi nunca cambian

// GET /api/catalogos/documentos
catalogosRouter.get('/documentos', cacheGet('catalogos:documentos', TTL_CATALOGOS), async (_req, res) => {
  try {
    const [rows] = await getMySQLPool().execute<RowDataPacket[]>(`
      SELECT
        ID_DOCUMENTO_IDENTIDAD AS idDocumentoIdentidad,
        NOMBRE                 AS nombre,
        ABREVIATURA            AS abreviatura
      FROM TIPO_DOCUMENTO_IDENTIDAD
      ORDER BY NOMBRE
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener tipos de documento', error });
  }
});

// GET /api/catalogos/cargos
catalogosRouter.get('/cargos', cacheGet('catalogos:cargos', TTL_CATALOGOS), async (_req, res) => {
  try {
    const [rows] = await getMySQLPool().execute<RowDataPacket[]>(`
      SELECT
        ID_CARGO     AS idCargo,
        NOMBRE_CARGO AS nombreCargo
      FROM CARGO
      ORDER BY NOMBRE_CARGO
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener cargos', error });
  }
});

// GET /api/catalogos/perfiles
catalogosRouter.get('/perfiles', cacheGet('catalogos:perfiles', TTL_CATALOGOS), async (_req, res) => {
  try {
    const [rows] = await getMySQLPool().execute<RowDataPacket[]>(`
      SELECT
        ID_PERFIL      AS idPerfil,
        NOMBRE_PERFIL  AS nombrePerfil,
        DESCRIPCION    AS descripcion,
        ESTADO         AS estado
      FROM PERFIL
      WHERE ESTADO = 'ACTIVO'
      ORDER BY NOMBRE_PERFIL
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener perfiles', error });
  }
});
