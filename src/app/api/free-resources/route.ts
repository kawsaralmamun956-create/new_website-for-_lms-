export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const resources = await prisma.freeResource.findMany({ where: { isPublished: true }, orderBy: { createdAt: "desc" } });
  return NextResponse.json({ resources });
}
