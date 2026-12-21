import { ok } from '@/lib/api';
import { getCurrentUser, toUserDto } from '@/lib/session';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getCurrentUser();
  return ok({ user: user ? toUserDto(user) : null });
}
