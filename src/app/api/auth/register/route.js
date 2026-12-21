import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { ok, fail, readJson, str } from '@/lib/api';
import { normalizePhone, isValidBdPhone, isValidEmail } from '@/lib/phone';
import { signSession, sessionCookieOptions, SESSION_COOKIE, toUserDto } from '@/lib/session';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  const body = await readJson(request);
  if (!body) return fail('অনুরোধটি সঠিক নয়');

  const name = str(body.name, 100);
  const email = str(body.email, 150).toLowerCase();
  const phone = normalizePhone(body.phone);
  const password = String(body.password || '');

  if (name.length < 2) return fail('পূর্ণ নাম লিখুন');
  if (!isValidBdPhone(phone)) return fail('সঠিক মোবাইল নম্বর লিখুন (যেমন: 01XXXXXXXXX)');
  if (!isValidEmail(email)) return fail('সঠিক ইমেইল ঠিকানা লিখুন');
  if (password.length < 8) return fail('পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে');

  const existing = await prisma.user.findFirst({ where: { OR: [{ email }, { phone }] } });
  if (existing) return fail('এই ইমেইল বা মোবাইল নম্বর দিয়ে আগেই অ্যাকাউন্ট আছে');

  const user = await prisma.user.create({
    data: { name, email, phone, passwordHash: await bcrypt.hash(password, 10) },
    include: { enrollments: true, purchases: true },
  });

  const token = await signSession(user.id);
  const res = ok({ user: toUserDto(user) }, { status: 201 });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
  return res;
}
