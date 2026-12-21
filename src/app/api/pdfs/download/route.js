import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ok, fail, readJson, str } from '@/lib/api';
import { getCurrentUser } from '@/lib/session';
import { signPdfToken, verifyPdfToken } from '@/lib/pdf-token';
import { readPdfFile, pdfResponseHeaders } from '@/lib/storage';

export const dynamic = 'force-dynamic';

// ১) লগইন করা ও কেনা শিক্ষার্থী নিরাপদ ৫-মিনিটের ডাউনলোড টোকেন পায়
export async function POST(request) {
  const me = await getCurrentUser();
  if (!me) return fail('PDF ডাউনলোড করতে প্রথমে লগইন করুন', 401);

  const body = await readJson(request);
  const pdfId = str(body?.pdfId, 100);
  const pdf = await prisma.paidPdf.findUnique({ where: { id: pdfId } });
  if (!pdf) return fail('PDF-টি পাওয়া যায়নি', 404);

  const owned = await prisma.pdfPurchase.findUnique({
    where: { userId_pdfId: { userId: me.id, pdfId } },
  });
  if (!owned && me.role !== 'admin') return fail('এই PDF-টি আপনার কেনা নয়', 403);

  const token = await signPdfToken({ userId: me.id, pdfId });
  return ok({ url: `/api/pdfs/download?token=${encodeURIComponent(token)}` });
}

// ২) টোকেন যাচাই করে ফাইল স্ট্রিম করা (পাবলিক URL নয়)
export async function GET(request) {
  const token = new URL(request.url).searchParams.get('token') || '';
  let payload;
  try {
    payload = await verifyPdfToken(token);
  } catch {
    return fail('ডাউনলোড লিংকের মেয়াদ শেষ বা সঠিক নয়। ড্যাশবোর্ড থেকে আবার চেষ্টা করুন।', 401);
  }

  const pdf = await prisma.paidPdf.findUnique({ where: { id: String(payload.pdf) } });
  if (!pdf) return fail('PDF-টি পাওয়া যায়নি', 404);

  const owned = await prisma.pdfPurchase.findUnique({
    where: { userId_pdfId: { userId: String(payload.uid), pdfId: pdf.id } },
  });
  if (!owned && !(await prisma.user.findFirst({ where: { id: String(payload.uid), role: 'admin' } }))) {
    return fail('এই PDF-টি আপনার কেনা নয়', 403);
  }

  const buf = await readPdfFile(pdf.fileName);
  if (!buf) return fail('ফাইলটি এখনো যুক্ত করা হয়নি। অ্যাডমিনের সাথে যোগাযোগ করুন।', 404);
  return new NextResponse(new Uint8Array(buf), { status: 200, headers: pdfResponseHeaders(pdf.fileName) });
}
