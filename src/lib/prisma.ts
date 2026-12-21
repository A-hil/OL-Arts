import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from 'pg';
import dns from 'node:dns';
dns.setDefaultResultOrder('ipv4first');

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  pool?: Pool;
};



const connectionString = process.env.DATABASE_URL;
if (!connectionString ) {
  throw new Error('DATABASE_URL не задана');
}

const databaseHost = new URL(connectionString).hostname.toLowerCase()
const isLocalDatabase = ['localhost', '127.0.0.1', 'olarts-db'].includes(databaseHost)

const pool =
  globalForPrisma.pool ??
  new Pool({
    connectionString,
    ssl: isLocalDatabase ? false : { rejectUnauthorized: false },
    idleTimeoutMillis: 10000, 
    connectionTimeoutMillis: 10000, 
  });

const adapter = new PrismaPg(pool);

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
  globalForPrisma.pool = pool;
}