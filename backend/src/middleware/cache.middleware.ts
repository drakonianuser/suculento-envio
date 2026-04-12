import { Request, Response, NextFunction } from 'express';
import { getRedisClient } from '../config/database';

/**
 * Middleware de caché GET con Redis.
 * Sirve la respuesta desde caché si existe; si no, ejecuta la ruta
 * y guarda el resultado con el TTL indicado.
 *
 * @param key   Clave Redis (puede incluir params con función)
 * @param ttl   Tiempo de vida en segundos
 */
export function cacheGet(
  key: string | ((req: Request) => string),
  ttl: number,
) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const cacheKey = typeof key === 'function' ? key(req) : key;

    try {
      const cached = await getRedisClient().get(cacheKey);
      if (cached) {
        res.setHeader('X-Cache', 'HIT');
        res.json(JSON.parse(cached));
        return;
      }
    } catch {
      // Si Redis falla, seguimos sin caché
    }

    // Interceptar res.json para guardar en Redis
    const originalJson = res.json.bind(res);
    res.json = (body: unknown) => {
      // Solo cachear respuestas 2xx
      if (res.statusCode >= 200 && res.statusCode < 300) {
        getRedisClient()
          .set(cacheKey, JSON.stringify(body), 'EX', ttl)
          .catch(() => {});
      }
      res.setHeader('X-Cache', 'MISS');
      return originalJson(body);
    };

    next();
  };
}

/**
 * Middleware de invalidación de caché.
 * Elimina todas las claves que coincidan con los patrones dados.
 * Se usa después de mutaciones (POST, PUT, PATCH, DELETE).
 *
 * @param patterns  Patrones glob de claves a borrar (ej: 'plantas:*')
 */
export function cacheInvalidate(...patterns: string[]) {
  return async (_req: Request, _res: Response, next: NextFunction) => {
    const redis = getRedisClient();

    for (const pattern of patterns) {
      try {
        // SCAN es no-bloqueante, a diferencia de KEYS
        let cursor = '0';
        do {
          const [nextCursor, keys] = await redis.scan(cursor, 'MATCH', pattern, 'COUNT', 100);
          cursor = nextCursor;
          if (keys.length > 0) {
            await redis.del(...keys);
          }
        } while (cursor !== '0');
      } catch {
        // No bloqueamos la request si Redis falla
      }
    }

    next();
  };
}
