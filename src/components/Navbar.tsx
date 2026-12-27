"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "হোম" },
  { href: "/courses", label: "কোর্স" },
  { href: "/books", label: "বই" },
  { href: "/pdf", label: "পিডিএফ" },
  { href: "/free-resources", label: "ফ্রি রিসোর্স" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="glass-nav sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-3 w-full min-w-0">
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 lg:flex-initial lg:shrink-0">
          <img src="/images/logo.svg" alt="English Hujur Academy Logo" className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl shrink-0" />
          <div className="leading-tight min-w-0">
            <div className="text-white font-bold text-[15px] sm:text-lg truncate">English Hujur Academy</div>
            <div className="text-[11px] text-brand-muted hidden sm:block">সহজ ও বাস্তবভিত্তিক ইংরেজি শিক্ষা</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1.5" aria-label="প্রধান নেভিগেশন">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-2 rounded-lg text-[15px] font-medium text-brand-light hover:text-white hover:bg-white/5 transition whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <Link href="/cart" className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl btn-secondary flex items-center justify-center shrink-0" aria-label="শপিং কার্ট">
            <ShoppingCart className="w-4 h-4" />
          </Link>
          <div className="hidden sm:flex items-center gap-2">
            <Link href="/login" className="px-3.5 py-2 rounded-xl text-sm font-medium btn-secondary">লগইন</Link>
            <Link href="/register" className="px-3.5 py-2 rounded-xl text-sm font-medium btn-primary">অ্যাকাউন্ট তৈরি</Link>
          </div>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-xl btn-secondary flex items-center justify-center shrink-0"
            aria-label="মেনু"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-brand-border bg-brand-navy px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 rounded-xl text-[15px] font-medium text-brand-light hover:bg-white/5"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-brand-border flex flex-col gap-2">
            <Link href="/login" onClick={() => setOpen(false)} className="w-full text-center py-2.5 rounded-xl text-sm font-medium btn-secondary">লগইন করুন</Link>
            <Link href="/register" onClick={() => setOpen(false)} className="w-full text-center py-2.5 rounded-xl text-sm font-medium btn-primary">অ্যাকাউন্ট তৈরি করুন</Link>
          </div>
        </div>
      )}
    </header>
  );
}
