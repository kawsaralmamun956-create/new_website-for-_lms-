export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const pdfs = await prisma.pdfProduct.findMany({
    where: { isPublished: true },
    select: {
      id: true, slug: true, title: true, category: true, edition: true,
      fileType: true, fileSize: true, previewPages: true, description: true,
      price: true, coverUrl: true,
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ pdfs });
}
