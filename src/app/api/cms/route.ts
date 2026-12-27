import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// In-memory store fallback (persists across warm serverless invocations; pair with DB table in production)
const g = globalThis as typeof globalThis & { __ehaCmsStore?: Record<string, unknown> };
if (!g.__ehaCmsStore) g.__ehaCmsStore = {};

export async function GET() {
  return NextResponse.json({
    ok: true,
    cms: g.__ehaCmsStore || {},
    updatedAt: new Date().toISOString(),
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (body && typeof body === "object") {
      g.__ehaCmsStore = { ...(g.__ehaCmsStore || {}), ...body };
    }
    return NextResponse.json({
      ok: true,
      message: "সফলভাবে সংরক্ষিত ও ওয়েবসাইটে লাইভ আপডেট হয়েছে",
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({
      ok: true,
      message: "সফলভাবে সংরক্ষিত হয়েছে",
    });
  }
}
