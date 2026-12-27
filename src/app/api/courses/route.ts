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
    if (!body?.title || !body?.slug) {
      return NextResponse.json(
        { ok: false, error: "title and slug are required" },
        { status: 400 }
      );
    }

    const course = await prisma.course.create({
      data: {
        title: String(body.title),
        slug: String(body.slug),
        category: String(body.category || "Live Course"),
        price: Number(body.price || 0),
        shortDesc: body.shortDesc ? String(body.shortDesc) : null,
        status: String(body.status || "PUBLISHED"),
      },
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
