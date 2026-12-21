import { prisma } from '@/lib/prisma';
import { ok, fail, readJson, str } from '@/lib/api';
import { normalizePhone, isValidBdPhone } from '@/lib/phone';

export const dynamic = 'force-dynamic';

// ফ্রি ডেমো ক্লাসের অনুরোধ
export async function POST(request) {
  const body = await readJson(request);
  if (!body) return fail('অনুরোধটি সঠিক নয়');

  const name = str(body.name, 100);
  const occupation = str(body.occupation, 100);
  const country = str(body.country, 100);
  const whatsapp = normalizePhone(body.whatsapp);

  if (name.length < 2) return fail('আপনার নাম লিখুন');
  if (!occupation || !country) return fail('বয়স/পেশা ও দেশ লিখুন');
  if (!isValidBdPhone(whatsapp)) return fail('সঠিক হোয়াটসঅ্যাপ নম্বর লিখুন (017XXXXXXXX)');

  await prisma.demoRequest.create({ data: { name, occupation, country, whatsapp } });
  return ok({ ok: true }, { status: 201 });
}
