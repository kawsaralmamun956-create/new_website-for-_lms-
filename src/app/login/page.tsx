"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) return setMsg(data.error || "লগইন ব্যর্থ হয়েছে।");
    router.push("/student/dashboard");
  }

  return (
    <section className="max-w-md mx-auto px-4 py-14">
      <div className="glass-card rounded-2xl p-7 space-y-5">
        <h1 className="text-2xl font-bold text-white text-center">অ্যাকাউন্টে লগইন করুন</h1>
        {msg && <div className="p-3 rounded-xl bg-brand-red/20 border border-brand-red/40 text-red-200 text-sm">{msg}</div>}
        <form onSubmit={onSubmit} className="space-y-4">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ইমেইল ঠিকানা" className="w-full px-4 py-2.5 rounded-xl input-dark text-sm" />
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="পাসওয়ার্ড" className="w-full px-4 py-2.5 rounded-xl input-dark text-sm" />
          <button type="submit" className="w-full py-3 rounded-xl font-semibold btn-primary">লগইন করুন</button>
        </form>
        <p className="text-center text-sm text-brand-muted">
          নতুন শিক্ষার্থী? <Link href="/register" className="text-blue-400 hover:underline">অ্যাকাউন্ট তৈরি করুন</Link>
        </p>
      </div>
    </section>
  );
}
