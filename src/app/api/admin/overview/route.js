import { prisma } from '@/lib/prisma';
import { ok, fail } from '@/lib/api';
import { requireAdmin } from '@/lib/admin';
import { STATUS_LABEL } from '@/lib/catalog';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await requireAdmin())) return fail('অ্যাডমিন অনুমতি প্রয়োজন', 403);

  const [students, courses, pdfs, orders, messages, demos, recentOrders] = await Promise.all([
    prisma.user.count({ where: { role: 'student' } }),
    prisma.course.count(),
    prisma.paidPdf.count(),
    prisma.order.count(),
    prisma.contactMessage.count(),
    prisma.demoRequest.count(),
    prisma.order.findMany({ orderBy: { createdAt: 'desc' }, take: 20, include: { items: true } }),
  ]);

  return ok({
    stats: { students, courses, paidPdfs: pdfs, orders, messages, demoRequests: demos },
    recentOrders: recentOrders.map((o) => ({
      id: o.id, name: o.name, phone: o.phone, total: o.total,
      status: STATUS_LABEL[o.status] || o.status, paymentMethod: o.paymentMethod,
      items: o.items.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
      createdAt: o.createdAt,
    })),
  });
}
