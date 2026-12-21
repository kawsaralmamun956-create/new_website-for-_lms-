import { prisma } from '@/lib/prisma';
import { ok, fail, readJson, str } from '@/lib/api';
import { normalizePhone, isValidBdPhone } from '@/lib/phone';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  const body = await readJson(request);
  if (!body) return fail('অনুরোধটি সঠিক নয়');

  const name = str(body.name, 100);
  const phone = normalizePhone(body.phone);
  const subject = str(body.subject, 100) || 'অন্যান্য';
  const message = str(body.message, 2000);

  if (name.length < 2) return fail('আপনার নাম লিখুন');
  if (!isValidBdPhone(phone)) return fail('সঠিক মোবাইল নম্বর লিখুন');
  if (message.length < 5) return fail('বার্তাটি একটু বিস্তারিত লিখুন');

  await prisma.contactMessage.create({ data: { name, phone, subject, message } });
  return ok({ ok: true }, { status: 201 });
}
