import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { fail } from '@/lib/api';
import { readPdfFile, pdfResponseHeaders } from '@/lib/storage';

export const dynamic = 'force-dynamic';

// বিনামূল্যের রিসোর্স: লগইন ছাড়াই ডাউনলোড
export async function GET(_request, { params }) {
  const res = await prisma.freeResource.findUnique({ where: { id: String(params.id) } });
  if (!res) return fail('রিসোর্সটি পাওয়া যায়নি', 404);

  const buf = await readPdfFile(res.fileName);
  if (!buf) return fail('ফাইলটি এখনো যুক্ত করা হয়নি।', 404);
  return new NextResponse(new Uint8Array(buf), { status: 200, headers: pdfResponseHeaders(res.fileName) });
}
