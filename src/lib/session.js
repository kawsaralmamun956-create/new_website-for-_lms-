import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';

export const SESSION_COOKIE = 'eha_session';
const SESSION_DAYS = 7;

function jwtSecret() {
  const s = process.env.JWT_SECRET;
  if (!s || s.length < 16) throw new Error('JWT_SECRET .env ফাইলে সঠিকভাবে সেট করা নেই');
  return new TextEncoder().encode(s);
}

export async function signSession(userId) {
  return new SignJWT({ typ: 'session' })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(jwtSecret());
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_DAYS * 24 * 60 * 60,
    secure: process.env.NODE_ENV === 'production',
  };
}

export async function getCurrentUser() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, jwtSecret());
    if (payload.typ !== 'session' || !payload.sub) return null;
    return await prisma.user.findUnique({
      where: { id: payload.sub },
      include: { enrollments: true, purchases: true },
    });
  } catch {
    return null;
  }
}

// ফ্রন্টএন্ড যে ফরম্যাটে state.user ব্যবহার করে সেই আকারে
export function toUserDto(u) {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    phone: u.phone,
    role: u.role,
    homeworkSubmitted: u.homeworkSubmitted,
    enrolled: (u.enrollments || []).map((e) => e.courseId),
    purchasedPdfs: (u.purchases || []).map((p) => p.pdfId),
  };
}
