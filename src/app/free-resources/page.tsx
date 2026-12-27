import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function FreeResourcesPage() {
  const resources = await prisma.freeResource.findMany({ where: { isPublished: true } });
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-white">ফ্রি লার্নিং রিসোর্স</h1>
      <p className="text-sm text-brand-muted">শুধুমাত্র বিনামূল্যে ব্যবহারযোগ্য উপকরণ — কোনো পেইড পণ্য বা বই দেখানো হবে না।</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {resources.map((r) => (
          <div key={r.id} className="glass-card rounded-2xl p-6 space-y-3">
            <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">{r.category}</span>
            <h2 className="text-lg font-bold text-white">{r.title}</h2>
            <p className="text-sm text-brand-muted">{r.description}</p>
            <div className="text-xs text-blue-300 font-semibold">ফরম্যাট: {r.format}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
