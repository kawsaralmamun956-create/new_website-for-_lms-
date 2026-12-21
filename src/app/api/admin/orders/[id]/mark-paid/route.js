import { prisma } from '@/lib/prisma';
import { ok, fail } from '@/lib/api';
import { requireAdmin } from '@/lib/admin';

export const dynamic = 'force-dynamic';

// পেমেন্ট যাচাইয়ের পর অ্যাডমিন অর্ডার "paid" করে; কোর্স/PDF অ্যাক্সেস তখনই যুক্ত হয়
export async function POST(_request, { params }) {
  if (!(await requireAdmin())) return fail('অ্যাডমিন অনুমতি প্রয়োজন', 403);

  const order = await prisma.order.findUnique({ where: { id: String(params.id) }, include: { items: true } });
  if (!order) return fail('অর্ডার পাওয়া যায়নি', 404);
  if (order.status === 'paid') return ok({ ok: true, alreadyPaid: true });

  // অর্ডারের ব্যবহারকারী: লগইন করা থাকলে সেই, না থাকলে ইমেইল/ফোন মিলিয়ে
  let userId = order.userId;
  if (!userId) {
    const user = await prisma.user.findFirst({
      where: { OR: [{ phone: order.phone }, ...(order.email ? [{ email: order.email }] : [])] },
    });
    userId = user?.id || null;
  }

  await prisma.$transaction(async (tx) => {
    await tx.order.update({ where: { id: order.id }, data: { status: 'paid', userId } });
    if (!userId) return;
    for (const item of order.items) {
      if (item.itemType === 'course') {
        await tx.enrollment.upsert({
          where: { userId_courseId: { userId, courseId: item.itemId } },
          create: { userId, courseId: item.itemId },
          update: {},
        });
      } else if (item.itemType === 'pdf') {
        await tx.pdfPurchase.upsert({
          where: { userId_pdfId: { userId, pdfId: item.itemId } },
          create: { userId, pdfId: item.itemId },
          update: {},
        });
      } else if (item.itemType === 'bundle') {
        const bundle = await tx.contentItem.findUnique({ where: { id: 'bundle' } });
        const cfg = bundle ? JSON.parse(bundle.data) : {};
        // বান্ডেলের সব PDF ও কোর্স (বান্ডেলের তথ্য অনুযায়ী) — ডেমো কনফিগে নির্দিষ্ট তালিকা থাকলে তা ব্যবহার হবে
        for (const courseId of cfg.grantCourseIds || []) {
          await tx.enrollment.upsert({ where: { userId_courseId: { userId, courseId } }, create: { userId, courseId }, update: {} });
        }
        for (const pdfId of cfg.grantPdfIds || []) {
          await tx.pdfPurchase.upsert({ where: { userId_pdfId: { userId, pdfId } }, create: { userId, pdfId }, update: {} });
        }
      }
    }
  });

  return ok({ ok: true, userLinked: Boolean(userId) });
}
