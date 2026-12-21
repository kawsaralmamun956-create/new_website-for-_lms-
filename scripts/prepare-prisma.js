const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'prisma');
const url = process.env.DATABASE_URL || '';
const isVercel = Boolean(process.env.VERCEL);
const isProd = process.env.NODE_ENV === 'production';
const usePostgres = /^postgres(ql)?:\/\//.test(url) || isVercel || isProd;

const pgSchema = path.join(dir, 'schema.postgres.prisma');
const sqliteSchema = path.join(dir, 'schema.sqlite.prisma');
const target = path.join(dir, 'schema.prisma');

if (usePostgres) {
  if (fs.existsSync(pgSchema)) {
    fs.copyFileSync(pgSchema, target);
    console.log('[prisma] using PostgreSQL schema (from schema.postgres.prisma)');
  } else if (fs.existsSync(target)) {
    console.log('[prisma] using existing schema.prisma (expected PostgreSQL)');
  } else {
    throw new Error('[prisma] Missing PostgreSQL schema file');
  }
} else if (fs.existsSync(sqliteSchema)) {
  fs.copyFileSync(sqliteSchema, target);
  console.log('[prisma] using SQLite schema');
} else {
  console.log('[prisma] keeping existing schema.prisma');
}