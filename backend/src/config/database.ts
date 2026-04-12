import mysql from 'mysql2/promise';
import mongoose from 'mongoose';
import Redis from 'ioredis';

// MySQL
let mysqlPool: mysql.Pool;

export async function connectMySQL() {
  mysqlPool = mysql.createPool({
    host: process.env.MYSQL_HOST || 'localhost',
    port: Number(process.env.MYSQL_PORT) || 3306,
    user: 'root',
    password: process.env.MYSQL_ROOT_PASSWORD || 'root',
    database: process.env.MYSQL_DATABASE || 'suculento_envio',
    charset: 'utf8mb4',
    waitForConnections: true,
    connectionLimit: 10,
  });

  const connection = await mysqlPool.getConnection();
  console.log('MySQL connected');
  connection.release();
}

export function getMySQLPool() {
  return mysqlPool;
}

// MongoDB
export async function connectMongoDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/suculento_envio';
  await mongoose.connect(uri);
  console.log('MongoDB connected');
}

// Redis
let redisClient: Redis;

export async function connectRedis() {
  redisClient = new Redis({
    host: process.env.REDIS_HOST || 'localhost',
    port: Number(process.env.REDIS_PORT) || 6379,
  });

  await redisClient.ping();
  console.log('Redis connected');
}

export function getRedisClient() {
  return redisClient;
}
