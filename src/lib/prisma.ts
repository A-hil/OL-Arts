import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from "@prisma/adapter-pg";

const connectionUrl = process.env.DATABASE_URL;
if (!connectionUrl) {
  throw new Error('DATABASE_URL не задана');
}
const adapter = new PrismaPg({ connectionString: connectionUrl })

export const prisma = new PrismaClient({ adapter });