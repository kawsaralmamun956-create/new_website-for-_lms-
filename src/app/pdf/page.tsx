import { prisma } from "@/lib/prisma";
import { formatBDT } from "@/utils/format";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function PdfStorePage() {
  const pdfs = await prisma.pdfProduct.findMany({ where: { isPublished: true } });
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-white">পেইড পিডিএফ স্টোর (Paid PDFs)</h1>
      <p className="text-sm text-brand-muted">নিরাপদ Signed Download Link-এর মাধ্যমে ড্যাশবোর্ড থেকে ডাউনলোডযোগ্য।</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pdfs.map((p) => (
          <article key={p.id} className="glass-card rounded-2xl overflow-hidden flex flex-col">
            <img src={p.coverUrl || "/images/pdf-tablet.jpg"} alt={p.title} className="w-full aspect-[4/3] object-cover" />
            <div className="p-5 flex flex-col flex-1 gap-3">
              <span className="text-xs text-blue-300">{p.fileType}</span>
              <h2 className="text-lg font-bold text-white">{p.title}</h2>
              <p className="text-sm text-brand-muted flex-1">{p.description}</p>
              <div className="pt-3 border-t border-brand-border flex items-center justify-between">
                <span className="text-xl font-bold text-white">{formatBDT(p.price)}</span>
                <Link href="/checkout" className="px-4 py-2 rounded-xl text-xs font-semibold btn-primary">কিনুন</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
