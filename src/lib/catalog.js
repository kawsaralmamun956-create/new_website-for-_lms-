import { prisma } from '@/lib/prisma';

export const STATUS_LABEL = {
  pending: 'পেন্ডিং (যাচাই চলছে)',
  paid: 'পেমেন্ট নিশ্চিত হয়েছে',
  cancelled: 'বাতিল করা হয়েছে',
};

export function parseData(raw) {
  try { return JSON.parse(raw); } catch { return {}; }
}

export async function getConfig(id) {
  const row = await prisma.contentItem.findUnique({ where: { id } });
  return row ? parseData(row.data) : null;
}

export async function getCatalog() {
  const [courses, paidPdfs, freeResources, faqs, phonics, books] = await Promise.all([
    prisma.course.findMany({ orderBy: { sortOrder: 'asc' } }),
    prisma.paidPdf.findMany({ orderBy: { sortOrder: 'asc' } }),
    prisma.freeResource.findMany({ orderBy: { sortOrder: 'asc' } }),
    prisma.contentItem.findMany({ where: { kind: 'faq' }, orderBy: { sortOrder: 'asc' } }),
    prisma.contentItem.findMany({ where: { kind: 'phonics' }, orderBy: { sortOrder: 'asc' } }),
    Promise.resolve([]), // হার্ড-কপি বই এখন পর্যন্ত কোনো নিশ্চিত তালিকা নেই (অ্যাডমিন থেকে যুক্ত করা হবে)
  ]);
  return {
    courses: courses.map((c) => parseData(c.data)),
    paidPdfs: paidPdfs.map((p) => parseData(p.data)),
    freeResources: freeResources.map((r) => parseData(r.data)),
    faqs: faqs.map((f) => parseData(f.data)),
    phonicsSteps: phonics.map((s) => parseData(s.data)),
    books,
  };
}
