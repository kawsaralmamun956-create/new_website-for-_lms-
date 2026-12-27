export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = getServerSession();
  if (!session) return NextResponse.json({ error: "লগইন করুন।" }, { status: 401 });
  const [enrollments, pdfAccesses, orders, notifications] = await Promise.all([
    prisma.enrollment.findMany({ where: { userId: session.userId }, include: { course: true } }),
    prisma.pdfAccess.findMany({ where: { userId: session.userId }, include: { pdfProduct: true } }),
    prisma.order.findMany({ where: { userId: session.userId }, include: { items: true }, orderBy: { createdAt: "desc" } }),
    prisma.notification.findMany({ where: { userId: session.userId }, orderBy: { createdAt: "desc" }, take: 10 }),
  ]);
  return NextResponse.json({ user: session, enrollments, pdfAccesses, orders, notifications });
}
