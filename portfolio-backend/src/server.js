import app from './app.js';
import { env } from './config/env.js';
import { connectDb, prisma } from './config/db.js';

async function main() {
  await connectDb();
  const server = app.listen(env.PORT, () =>
    console.log(`API running on http://localhost:${env.PORT}`)
  );

  const shutdown = async () => {
    server.close();
    await prisma.$disconnect();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((e) => {
  console.error('Failed to start server:', e.message);
  process.exit(1);
});
