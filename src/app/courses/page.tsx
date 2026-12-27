import { prisma } from "@/lib/prisma";
import { formatBDT } from "@/utils/format";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({ where: { isPublished: true }, orderBy: { createdAt: "asc" } });
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">আমাদের সকল কোর্স</h1>
          <p className="text-sm text-brand-muted mt-1">এই পেজে শুধুমাত্র কোর্স প্রদর্শিত হচ্ছে (কোনো বই বা PDF নয়)।</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/coaching" className="px-4 py-2 rounded-xl text-xs btn-secondary">১-টু-১ কোচিং</Link>
          <Link href="/reading" className="px-4 py-2 rounded-xl text-xs btn-secondary">১৫ ধাপের রিডিং</Link>
          <Link href="/speaking-club" className="px-4 py-2 rounded-xl text-xs btn-secondary">স্পিকিং ক্লাব</Link>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((c) => (
          <article key={c.id} className="glass-card rounded-2xl overflow-hidden flex flex-col">
            <img src={c.imageUrl || "/images/hero-workspace.jpg"} alt={c.name} className="w-full aspect-video object-cover" />
            <div className="p-5 flex flex-col flex-1 gap-3">
              <div className="flex justify-between text-xs"><span className="text-blue-300 font-semibold">{c.category}</span><span className="text-brand-muted">{c.courseType}</span></div>
              <h2 className="text-lg font-bold text-white">{c.name}</h2>
              <p className="text-sm text-brand-muted flex-1">{c.description}</p>
              <div className="text-xs text-brand-light">{c.duration || "[মেয়াদ যাচাইযোগ্য]"} • {c.classCount || "[ক্লাস যাচাইযোগ্য]"}</div>
              <div className="pt-3 border-t border-brand-border flex items-center justify-between">
                <span className="text-xl font-bold text-white">{formatBDT(c.price)}</span>
                <Link href="/checkout" className="px-4 py-2 rounded-xl text-xs font-semibold btn-primary">ভর্তি হোন</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
