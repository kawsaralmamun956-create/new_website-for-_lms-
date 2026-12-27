import { prisma } from "@/lib/prisma";
import { formatBDT } from "@/utils/format";

export const dynamic = "force-dynamic";

export default async function BooksPage() {
  const books = await prisma.book.findMany({ where: { isPublished: true } });
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-white">আমাদের মুদ্রিত বইসমূহ (Hard Copy Books)</h1>
      <p className="text-sm text-brand-muted">এই পেজে শুধুমাত্র অফলাইন হার্ড কপি বই থাকবে — কোনো PDF বা কোর্স দেখানো হবে না।</p>
      {books.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center space-y-2">
          <h2 className="text-xl font-bold text-white">মুদ্রিত বইয়ের তালিকা হালনাগাদ হচ্ছে</h2>
          <p className="text-sm text-brand-muted">অ্যাডমিন প্যানেল বা Database থেকে হার্ড কপি বই যুক্ত করলে তা এখানে প্রদর্শিত হবে।</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {books.map((b) => (
            <div key={b.id} className="glass-card rounded-2xl p-5 space-y-2">
              <h2 className="text-lg font-bold text-white">{b.title}</h2>
              <p className="text-sm text-brand-muted">{b.description}</p>
              <div className="text-xl font-bold text-white">{formatBDT(b.price)}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
