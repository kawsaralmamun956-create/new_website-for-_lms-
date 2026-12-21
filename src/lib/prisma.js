import { PrismaClient } from '@prisma/client';

// Next.js dev সার্ভারে বারবার নতুন কানেকশন না খোলার জন্য একটি শেয়ার্ড ইন্সট্যান্স
const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.__ehaPrisma || new PrismaClient({ log: ['error'] });

if (process.env.NODE_ENV !== 'production') globalForPrisma.__ehaPrisma = prisma;
