import { PrismaClient } from '@prisma/client';
import { isProd } from './env.js';

const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.__prisma ??
  new PrismaClient({ log: isProd ? ['error'] : ['warn', 'error'] });

if (!isProd) globalForPrisma.__prisma = prisma;

export async function connectDb() {
  await prisma.$connect();
  console.log('Database connected');
}
