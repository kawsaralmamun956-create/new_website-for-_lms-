import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// Auto-create table in Neon PostgreSQL so no risky manual migration is needed!
let tableReady = false;
async function ensureTable() {
  if (tableReady) return;
  await prisma.$executeRawUnsafe(`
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
    await ensureTable();
    const rows = await prisma.$queryRawUnsafe(
      `SELECT "key", "value", "updated_at" FROM "eha_cms_store"`
    );
    const cms = {};
    let latest = null;
    for (const r of rows || []) {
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
  } catch (err) {
    console.error("[GET /api/cms] DB error:", err?.message || err);
    return NextResponse.json(
      { ok: false, persisted: false, error: "ডেটাবেজ থেকে তথ্য লোড করা যায়নি", cms: {} },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    await ensureTable();
    const body = await req.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
    }

    const entries = Object.entries(body).filter(([k]) => typeof k === "string" && k.length > 0 && k.length <= 120);
    let savedKeys = 0;

    for (const [key, value] of entries) {
      const jsonStr = JSON.stringify(value === undefined ? null : value);
      await prisma.$executeRawUnsafe(
        `INSERT INTO "eha_cms_store" ("key", "value", "updated_at")
         VALUES ($1, $2::jsonb, NOW())
         ON CONFLICT ("key")
         DO UPDATE SET "value" = EXCLUDED."value", "updated_at" = NOW()`,
        key,
        jsonStr
      );
      savedKeys++;
    }

    return NextResponse.json({
      ok: true,
      persisted: true,
      savedKeys,
      message: "সফলভাবে ডেটাবেজে স্থায়ীভাবে সংরক্ষিত হয়েছে",
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("[POST /api/cms] DB error:", err?.message || err);
    return NextResponse.json(
      { ok: false, persisted: false, error: "ডেটাবেজে সংরক্ষণ করা যায়নি: " + (err?.message || "Unknown error") },
      { status: 500 }
    );
  }
}
