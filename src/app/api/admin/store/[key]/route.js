import { prisma } from '@/lib/prisma';
import { ok, fail, readJson } from '@/lib/api';
import { requireAdmin } from '@/lib/admin';
import { isStoreKey } from '@/lib/store';

export const dynamic = 'force-dynamic';

// অ্যাডমিন সেভ: শুধু অ্যাডমিন লগইন থাকলে লেখা যাবে
export async function PUT(request, { params }) {
  if (!(await requireAdmin())) return fail('অ্যাডমিন অনুমতি প্রয়োজন', 403);

  const key = String(params.key);
  if (!isStoreKey(key)) return fail('অননুমোদিত ডেটা কী', 400);

  const body = await readJson(request);
  if (!body || !('value' in body)) return fail('ডেটা পাওয়া যায়নি', 400);

  const data = JSON.stringify(body.value);
  await prisma.contentItem.upsert({
    where: { id: 'store:' + key },
    create: { id: 'store:' + key, kind: 'store', sortOrder: 0, data },
    update: { data },
  });
  return ok({ ok: true });
}
