import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface DemoBooking {
  id: string;
  name: string;
  ageJob?: string;
  country?: string;
  whatsapp: string;
  status: string;
  createdAt: string;
}

const g = globalThis as typeof globalThis & { __ehaDemoBookings?: DemoBooking[] };
if (!g.__ehaDemoBookings) g.__ehaDemoBookings = [];

export async function GET() {
  return NextResponse.json({
    ok: true,
    bookings: g.__ehaDemoBookings || [],
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const lead: DemoBooking = {
      id: body.id || `demo-${Date.now()}`,
      name: String(body.name || "").trim(),
      ageJob: String(body.ageJob || "").trim(),
      country: String(body.country || "বাংলাদেশ").trim(),
      whatsapp: String(body.whatsapp || "").trim(),
      status: "নতুন",
      createdAt: body.createdAt || new Date().toISOString(),
    };
    if (!lead.name || !lead.whatsapp) {
      return NextResponse.json({ ok: false, error: "নাম ও হোয়াটসঅ্যাপ নম্বর আবশ্যক।" }, { status: 400 });
    }
    g.__ehaDemoBookings = [lead, ...(g.__ehaDemoBookings || [])];
    const msg = encodeURIComponent(
      `আসসালামু আলাইকুম, আমি ${lead.name}। ফ্রি ডেমো ক্লাস বুক করতে চাই। দেশ: ${lead.country}, হোয়াটসঅ্যাপ: ${lead.whatsapp}`
    );
    return NextResponse.json({
      ok: true,
      booking: lead,
      whatsappUrl: `https://wa.me/8801947788556?text=${msg}`,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "ডেমো বুকিং সংরক্ষণ করা যায়নি।" }, { status: 400 });
  }
}
