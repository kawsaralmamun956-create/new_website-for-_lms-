import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-navy border-t border-brand-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="text-white font-bold text-xl">English Hujur Academy</div>
          <p className="text-sm text-brand-muted leading-relaxed">
            প্রতিষ্ঠাতা: কাওসার আল মামুন। বাংলাভাষী মানুষের ইংরেজি শেখার ভয় দূর করতে সহজ ও বাস্তবভিত্তিক অনলাইন শিক্ষা প্ল্যাটফর্ম।
          </p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">প্রধান মেনু</h3>
          <ul className="space-y-2 text-sm text-brand-muted">
            <li><Link href="/" className="hover:text-white">হোম</Link></li>
            <li><Link href="/courses" className="hover:text-white">কোর্সসমূহ</Link></li>
            <li><Link href="/books" className="hover:text-white">বই (হার্ড কপি)</Link></li>
            <li><Link href="/pdf" className="hover:text-white">পেইড পিডিএফ</Link></li>
            <li><Link href="/free-resources" className="hover:text-white">ফ্রি রিসোর্স</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">প্রতিষ্ঠান ও নীতি</h3>
          <ul className="space-y-2 text-sm text-brand-muted">
            <li><Link href="/about" className="hover:text-white">আমাদের সম্পর্কে</Link></li>
            <li><Link href="/contact" className="hover:text-white">যোগাযোগ করুন</Link></li>
            <li><Link href="/faq" className="hover:text-white">সাধারণ জিজ্ঞাসা</Link></li>
            <li><Link href="/track-order" className="hover:text-white">অর্ডার ট্র্যাকিং</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">গোপনীয়তা নীতি</Link></li>
            <li><Link href="/terms-and-conditions" className="hover:text-white">ব্যবহারের শর্তাবলী</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">রিফান্ড নীতি</Link></li>
          </ul>
        </div>
        <div className="space-y-2 text-sm text-brand-muted">
          <h3 className="text-white font-semibold mb-3">যোগাযোগ</h3>
          <p>WhatsApp: 0194 77 88 556</p>
          <p>কল/WhatsApp: 01627-726956</p>
          <p>englishhujuracademy@gmail.com</p>
          <p className="text-xs">Demra / Mautail, Dhaka-1362 [ঠিকানা যাচাইযোগ্য]</p>
          <div className="pt-2">
            <Link href="/admin/dashboard" className="text-xs px-3 py-1.5 rounded-lg bg-brand-surface border border-brand-border text-blue-300">অ্যাডমিন প্যানেল</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-brand-border py-5 text-center text-xs text-brand-muted">
        © ২০২৬ English Hujur Academy। সর্বস্বত্ব সংরক্ষিত। ফন্ট: Hind Siliguri
      </div>
    </footer>
  );
}
