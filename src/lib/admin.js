import { getCurrentUser } from '@/lib/session';

export async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') return null;
  return user;
}
