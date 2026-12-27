import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  try {
    const courses = await prisma.course.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ ok: true, courses });
  } catch (err: any) {
    console.error("[GET /api/courses] error:", err);
    return NextResponse.json(
      { ok: false, courses: [], error: err?.message || "Failed to load courses" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const course = await prisma.course.create({
      data: body as any,
    });

    return NextResponse.json({ ok: true, course }, { status: 201 });
  } catch (err: any) {
    console.error("[POST /api/courses] error:", err);
    return NextResponse.json(
      { ok: false, error: err?.message || "Failed to create course" },
      { status: 500 }
    );
  }
}
