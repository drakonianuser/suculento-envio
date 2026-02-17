import express from 'express';
import cors from 'cors';
import { connectMySQL, connectMongoDB, connectRedis } from './config/database';
import { router } from './routes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api', router);

async function start() {
  await connectMySQL();
  await connectMongoDB();
  await connectRedis();

  app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
