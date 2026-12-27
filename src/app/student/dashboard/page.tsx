import { getServerSession } from "@/lib/auth";
import Link from "next/link";

export default function StudentDashboardPage() {
  const session = getServerSession();
  if (!session) {
    return (
      <section className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-white">স্টুডেন্ট ড্যাশবোর্ড</h1>
        <p className="text-sm text-brand-muted">আপনার কোর্স, ক্লাস লিংক ও কেনা PDF দেখতে লগইন করুন।</p>
        <Link href="/login" className="inline-block px-6 py-3 rounded-xl font-semibold btn-primary">লগইন করুন</Link>
      </section>
    );
  }
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="glass-card rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-white">আসসালামু আলাইকুম, {session.name}!</h1>
        <p className="text-sm text-brand-muted mt-1">{session.email} • আপনার ড্যাশবোর্ডে স্বাগতম।</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-5"><div className="text-sm text-brand-muted">আমার কোর্সসমূহ</div><div className="text-xl font-bold text-white mt-1">ড্যাশবোর্ড সক্রিয়</div></div>
        <div className="glass-card rounded-2xl p-5"><div className="text-sm text-brand-muted">কেনা PDF</div><div className="text-xl font-bold text-blue-300 mt-1">নিরাপদ অ্যাক্সেস</div></div>
        <div className="glass-card rounded-2xl p-5"><div className="text-sm text-brand-muted">হোমওয়ার্ক</div><div className="text-xl font-bold text-emerald-400 mt-1">সাবমিশন প্রস্তুত</div></div>
      </div>
    </section>
  );
}
