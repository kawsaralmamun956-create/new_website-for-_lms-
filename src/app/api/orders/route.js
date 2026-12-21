import { randomInt } from 'node:crypto';
import { prisma } from '@/lib/prisma';
import { ok, fail, readJson, str } from '@/lib/api';
import { normalizePhone, isValidBdPhone, isValidEmail } from '@/lib/phone';
import { getConfig, STATUS_LABEL } from '@/lib/catalog';
import { getCurrentUser } from '@/lib/session';

export const dynamic = 'force-dynamic';

const COUPONS = { HUJUR10: 10 }; // কুপন কোড ও শতাংশ ছাড়
const BOOK_ID = 'spoken-english-hardcopy';

function statusLabel(s) {
  return STATUS_LABEL[s] || s;
}

async function newOrderId() {
  for (let i = 0; i < 10; i++) {
    const id = 'EHA-' + randomInt(100000, 1000000);
    if (!(await prisma.order.findUnique({ where: { id } }))) return id;
  }
  throw new Error('অর্ডার নম্বর তৈরি করা যায়নি');
}

// অর্ডার তৈরি: দাম সবসময় সার্ভার (ডাটাবেস/কনফিগ) থেকে নেওয়া হয়, ব্রাউজারের দাম বিশ্বাস করা হয় না
export async function POST(request) {
  const body = await readJson(request);
  if (!body) return fail('অনুরোধটি সঠিক নয়');

  const name = str(body.name, 100);
  const phone = normalizePhone(body.phone);
  const altPhone = normalizePhone(body.altPhone || '');
  const email = str(body.email, 150).toLowerCase();
  const address = str(body.address, 500);
  const paymentMethod = body.paymentMethod === 'online' ? 'online' : 'cod';
  const couponCode = str(body.couponCode, 30).toUpperCase();
  const rawItems = Array.isArray(body.items) ? body.items.slice(0, 20) : [];

  if (name.length < 2) return fail('আপনার নাম লিখুন');
  if (!isValidBdPhone(phone)) return fail('সঠিক মোবাইল নম্বর লিখুন');
  if (altPhone && !isValidBdPhone(altPhone)) return fail('বিকল্প মোবাইল নম্বরটি সঠিক নয়');
  if (!rawItems.length) return fail('কার্টে কোনো পণ্য নেই');

  const bookCfg = (await getConfig('bookLanding')) || {};
  const bundleCfg = (await getConfig('bundle')) || {};

  const lines = [];
  let subtotal = 0;
  let delivery = 0;
  let digital = false;

  for (const it of rawItems) {
    if (!it || typeof it !== 'object') return fail('অজানা পণ্য');
    const id = str(it.id, 100);
    if (it.type === 'course') {
      const c = await prisma.course.findUnique({ where: { id } });
      if (!c) return fail('কোর্সটি পাওয়া যায়নি');
      lines.push({ itemType: 'course', itemId: id, name: c.name, price: c.price, qty: 1 });
      digital = true;
    } else if (it.type === 'pdf') {
      const p = await prisma.paidPdf.findUnique({ where: { id } });
      if (!p) return fail('PDF-টি পাওয়া যায়নি');
      lines.push({ itemType: 'pdf', itemId: id, name: p.name, price: p.price, qty: 1 });
      digital = true;
    } else if (it.type === 'bundle') {
      if (id !== bundleCfg.bundleSlug) return fail('বান্ডেল অফারটি পাওয়া যায়নি');
      lines.push({ itemType: 'bundle', itemId: id, name: bundleCfg.bundleTitle, price: Number(bundleCfg.bundlePrice) || 0, qty: 1 });
      digital = true;
    } else if (it.type === 'book') {
      if (id !== BOOK_ID) return fail('বইটি পাওয়া যায়নি');
      const qty = Math.min(Math.max(parseInt(it.qty, 10) || 1, 1), 50);
      lines.push({ itemType: 'book', itemId: id, name: bookCfg.title || 'হার্ড কপি বই', price: Number(bookCfg.price) || 0, qty });
      delivery = Number(bookCfg.dhakaDelivery) || 0;
    } else {
      return fail('অজানা পণ্য');
    }
  }

  for (const l of lines) subtotal += l.price * l.qty;

  if (digital && !isValidEmail(email)) return fail('ডিজিটাল পণ্যের জন্য সঠিক ইমেইল ঠিকানা দিন');
  if (!digital && !address) return fail('ডেলিভারির জন্য পূর্ণ ঠিকানা লিখুন');
  if (digital && paymentMethod !== 'online') return fail('ডিজিটাল পণ্যের জন্য অনলাইন পেমেন্ট নির্বাচন করুন');

  const pct = COUPONS[couponCode] || 0;
  const discount = Math.round(subtotal * (pct / 100));
  const total = Math.max(0, subtotal - discount + (digital ? 0 : delivery));

  const me = await getCurrentUser();
  const order = await prisma.order.create({
    data: {
      id: await newOrderId(),
      userId: me ? me.id : null,
      name,
      phone,
      altPhone: altPhone || null,
      email: email || null,
      address: address || null,
      paymentMethod,
      couponCode: pct ? couponCode : null,
      subtotal,
      discount,
      delivery: digital ? 0 : delivery,
      total,
      status: 'pending',
      items: { create: lines },
    },
    include: { items: true },
  });

  return ok({
    order: {
      id: order.id,
      name: order.name,
      total: order.total,
      status: statusLabel(order.status),
      items: order.items,
    },
  }, { status: 201 });
}

// অর্ডার ট্র্যাকিং: অর্ডার নম্বর + মোবাইল নম্বর
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = str(searchParams.get('code'), 30).toUpperCase();
  const phone = normalizePhone(searchParams.get('phone') || '');
  if (!code || !phone) return fail('অর্ডার নম্বর ও মোবাইল নম্বর দিন');

  const order = await prisma.order.findUnique({ where: { id: code }, include: { items: true } });
  if (!order || order.phone !== phone) return fail('এই তথ্যে কোনো অর্ডার পাওয়া যায়নি', 404);

  return ok({
    order: {
      id: order.id,
      name: order.name,
      total: order.total,
      status: statusLabel(order.status),
      items: order.items,
    },
  });
}
