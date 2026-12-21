// DATABASE_URL দেখে সঠিক Prisma স্কিমা বেছে নেয়:
//  - postgres://... হলে (Vercel/প্রোডাকশন)  -> schema.postgres.prisma
//  - file:...         হলে (লোকাল Windows)   -> schema.sqlite.prisma (এখানে schema.prisma-ই SQLite)
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'prisma');
const url = process.env.DATABASE_URL || '';
const usePostgres = /^postgres(ql)?:\/\//.test(url);
const source = path.join(dir, usePostgres ? 'schema.postgres.prisma' : 'schema.sqlite.prisma');
const target = path.join(dir, 'schema.prisma');

if (!fs.existsSync(path.join(dir, 'schema.sqlite.prisma'))) {
  fs.copyFileSync(target, path.join(dir, 'schema.sqlite.prisma'));
}
fs.copyFileSync(source, target);
console.log('[prisma] using ' + (usePostgres ? 'PostgreSQL' : 'SQLite') + ' schema');
