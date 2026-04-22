import { PrismaClient } from '../../src/generated/prisma/client.js';

// Reuse Prisma client across hot reloads in development
const globalForPrisma = globalThis;

export const prisma = globalForPrisma.__prisma ?? new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL,
});

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.__prisma = prisma;
}
