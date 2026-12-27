import { NextResponse } from "next/server";
import { Pool } from "pg";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const CONNECTION_STRING =
  process.env.STORAGE_DATABASE_URL ||
  process.env.STORAGE_POSTGRES_URL ||
  process.env.DATABASE_URL ||
  process.env.DATABASE_URL_POOLED ||
  process.env.POSTGRES_URL ||
  process.env.NEON_DATABASE_URL ||
  process.env.DATABASE_URL_UNPOOLED ||
  "";

let pool;
let tableReady = false;

function getPool() {
  if (!CONNECTION_STRING) {
    throw new Error("Missing database connection string in environment variables.");
  }
  if (!pool) {
    pool = new Pool({
      connectionString: CONNECTION_STRING,
      ssl: { rejectUnauthorized: false },
      max: 3,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 10000,
    });
  }
  return pool;
}

async function ensureTable(client) {
  if (tableReady) return;
  await client.query(`
    CREATE TABLE IF NOT EXISTS "eha_cms_store" (
      "key" TEXT PRIMARY KEY,
      "value" JSONB NOT NULL,
      "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  tableReady = true;
}

export async function GET() {
  try {
    const client = await getPool().connect();
    try {
      await ensureTable(client);
      const res = await client.query(
        `SELECT "key", "value", "updated_at" FROM "eha_cms_store"`
      );

      const cms = {};
      let latest = null;
      for (const r of res.rows || []) {
        cms[r.key] = r.value;
        if (r.updated_at && (!latest || new Date(r.updated_at) > new Date(latest))) {
          latest = r.updated_at;
        }
      }

      return NextResponse.json({
        ok: true,
        persisted: true,
        cms,
        updatedAt: latest ? new Date(latest).toISOString() : new Date().toISOString(),
      });
    } finally {
      client.release();
    }
  } catch (err) {
    console.error("[GET /api/cms] DB error:", err);
    return NextResponse.json(
      { ok: false, persisted: false, error: err?.message || "Database error" },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const entries =
      body && typeof body === "object" && body.cms && typeof body.cms === "object"
        ? Object.entries(body.cms)
        : body && typeof body === "object" && body.key !== undefined
        ? [[String(body.key), body.value]]
        : [];

    const client = await getPool().connect();
    try {
      await ensureTable(client);

      for (const [key, value] of entries) {
        await client.query(
          `
          INSERT INTO "eha_cms_store" ("key", "value", "updated_at")
          VALUES ($1, $2::jsonb, NOW())
          ON CONFLICT ("key")
          DO UPDATE SET "value" = EXCLUDED."value", "updated_at" = NOW()
          `,
          [key, JSON.stringify(value ?? null)]
        );
      }

      const res = await client.query(
        `SELECT "key", "value", "updated_at" FROM "eha_cms_store"`
      );
      const cms = {};
      let latest = null;
      for (const r of res.rows || []) {
        cms[r.key] = r.value;
        if (r.updated_at && (!latest || new Date(r.updated_at) > new Date(latest))) {
          latest = r.updated_at;
        }
      }

      return NextResponse.json({
        ok: true,
        persisted: true,
        cms,
        updatedAt: latest ? new Date(latest).toISOString() : new Date().toISOString(),
      });
    } finally {
      client.release();
    }
  } catch (err) {
    console.error("[POST /api/cms] DB error:", err);
    return NextResponse.json(
      { ok: false, persisted: false, error: err?.message || "Database error" },
      { status: 500 }
    );
  }
}
