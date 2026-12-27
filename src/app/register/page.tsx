"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) return setMsg(data.error || "নিবন্ধন ব্যর্থ হয়েছে।");
    router.push("/student/dashboard");
  }

  return (
    <section className="max-w-md mx-auto px-4 py-14">
      <div className="glass-card rounded-2xl p-7 space-y-5">
        <h1 className="text-2xl font-bold text-white text-center">নতুন অ্যাকাউন্ট তৈরি করুন</h1>
        {msg && <div className="p-3 rounded-xl bg-brand-red/20 border border-brand-red/40 text-red-200 text-sm">{msg}</div>}
        <form onSubmit={onSubmit} className="space-y-3.5">
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="পূর্ণ নাম" className="w-full px-4 py-2.5 rounded-xl input-dark text-sm" />
          <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="মোবাইল নম্বর" className="w-full px-4 py-2.5 rounded-xl input-dark text-sm" />
          <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="ইমেইল ঠিকানা" className="w-full px-4 py-2.5 rounded-xl input-dark text-sm" />
          <input type="password" minLength={8} required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)" className="w-full px-4 py-2.5 rounded-xl input-dark text-sm" />
          <button type="submit" className="w-full py-3 rounded-xl font-semibold btn-primary">অ্যাকাউন্ট তৈরি করুন</button>
        </form>
        <p className="text-center text-sm text-brand-muted">
          আগেই অ্যাকাউন্ট আছে? <Link href="/login" className="text-blue-400 hover:underline">লগইন করুন</Link>
        </p>
      </div>
    </section>
  );
}
