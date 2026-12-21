import { prisma } from '@/lib/prisma';
import { ok, fail } from '@/lib/api';
import { STORE_KEYS } from '@/lib/store';

export const dynamic = 'force-dynamic';

// সাইট ও অ্যাডমিন প্যানেল উভয়েই এই এন্ডপয়েন্ট থেকে সর্বশেষ সেভ করা ডেটা পায় (পাবলিক, শুধু পড়া)
export async function GET() {
  try {
    const rows = await prisma.contentItem.findMany({
      where: { kind: 'store', id: { in: STORE_KEYS.map((k) => 'store:' + k) } },
    });
    const values = {};
    for (const r of rows) {
      const key = r.id.slice('store:'.length);
      try { values[key] = JSON.parse(r.data); } catch { /* ignore broken row */ }
    }
    return ok({ values });
  } catch (e) {
    console.error(e);
    return fail('ডেটা লোড করা যায়নি', 500);
  }
}
