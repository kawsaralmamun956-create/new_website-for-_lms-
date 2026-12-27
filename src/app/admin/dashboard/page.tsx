import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [students, courses, books, pdfs, orders] = await Promise.all([
    prisma.user.count({ where: { role: "STUDENT" } }),
    prisma.course.count(),
    prisma.book.count(),
    prisma.pdfProduct.count(),
    prisma.order.count(),
  ]);
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <h1 className="text-3xl font-bold text-white">অ্যাডমিন কন্ট্রোল প্যানেল</h1>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="glass-card rounded-2xl p-5"><div className="text-xs text-brand-muted">শিক্ষার্থী</div><div className="text-2xl font-bold text-white mt-1">{students}</div></div>
        <div className="glass-card rounded-2xl p-5"><div className="text-xs text-brand-muted">কোর্স</div><div className="text-2xl font-bold text-blue-300 mt-1">{courses}</div></div>
        <div className="glass-card rounded-2xl p-5"><div className="text-xs text-brand-muted">হার্ড কপি বই</div><div className="text-2xl font-bold text-white mt-1">{books}</div></div>
        <div className="glass-card rounded-2xl p-5"><div className="text-xs text-brand-muted">পেইড PDF</div><div className="text-2xl font-bold text-white mt-1">{pdfs}</div></div>
        <div className="glass-card rounded-2xl p-5"><div className="text-xs text-brand-muted">অর্ডার</div><div className="text-2xl font-bold text-emerald-400 mt-1">{orders}</div></div>
      </div>
    </section>
  );
}
