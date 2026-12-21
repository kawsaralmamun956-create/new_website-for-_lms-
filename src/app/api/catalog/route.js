import { getCatalog } from '@/lib/catalog';
import { ok, fail } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return ok(await getCatalog());
  } catch (e) {
    console.error(e);
    return fail('কোর্সের তথ্য লোড করা যায়নি', 500);
  }
}
