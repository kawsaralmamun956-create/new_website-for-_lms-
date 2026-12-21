import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { ok, fail, readJson, str } from '@/lib/api';
import { normalizePhone } from '@/lib/phone';
import { signSession, sessionCookieOptions, SESSION_COOKIE, toUserDto } from '@/lib/session';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  const body = await readJson(request);
  if (!body) return fail('অনুরোধটি সঠিক নয়');

  const identifier = str(body.identifier, 150);
  const password = String(body.password || '');
  if (!identifier || !password) return fail('ইমেইল/মোবাইল ও পাসওয়ার্ড দিন');

  const where = identifier.includes('@')
    ? { email: identifier.toLowerCase() }
    : { phone: normalizePhone(identifier) };

  const user = await prisma.user.findUnique({
    where,
    include: { enrollments: true, purchases: true },
  });
  const valid = user && (await bcrypt.compare(password, user.passwordHash));
  if (!valid) return fail('ইমেইল/মোবাইল বা পাসওয়ার্ড সঠিক নয়', 401);

  const token = await signSession(user.id);
  const res = ok({ user: toUserDto(user) });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
  return res;
}
