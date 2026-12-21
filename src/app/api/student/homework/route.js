import { prisma } from '@/lib/prisma';
import { ok, fail } from '@/lib/api';
import { getCurrentUser, toUserDto } from '@/lib/session';

export const dynamic = 'force-dynamic';

export async function POST() {
  const me = await getCurrentUser();
  if (!me) return fail('প্রথমে লগইন করুন', 401);
  const user = await prisma.user.update({
    where: { id: me.id },
    data: { homeworkSubmitted: true },
    include: { enrollments: true, purchases: true },
  });
  return ok({ user: toUserDto(user) });
}
