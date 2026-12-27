"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layers, FileText, BookOpen, User } from "lucide-react";

const ITEMS = [
  { href: "/courses", label: "কোর্স", icon: Layers },
  { href: "/pdf", label: "পিডিএফ", icon: FileText },
  { href: "/books", label: "বই", icon: BookOpen },
  { href: "/student/dashboard", label: "প্রোফাইল", icon: User },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="মোবাইল বটম নেভিগেশন"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-brand-navy/95 backdrop-blur-xl border-t border-brand-border px-2 py-1.5 flex items-center justify-around shadow-[0_-8px_24px_rgba(0,0,0,0.3)]"
    >
      {ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || (href !== "/" && pathname?.startsWith(href));
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-xl min-w-[68px] transition ${
              active ? "text-blue-300 bg-brand-blue/20" : "text-brand-muted"
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[11px] font-semibold">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
