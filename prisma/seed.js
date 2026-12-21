/* English Hujur Academy - ডাটাবেস সিড
 * data/catalog.json থেকে কোর্স, পেইড PDF, ফ্রি রিসোর্স, FAQ, ফনিক্স, বুক/বান্ডেল কনফিগ ঢোকায়।
 * ডেমো শিক্ষার্থী ও অ্যাডমিন অ্যাকাউন্টও তৈরি করে। বারবার চালালেও নিরাপদ (upsert)।
 */
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const root = path.join(__dirname, '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'data', 'catalog.json'), 'utf8'));

// ছোট, বৈধ একটি PDF বানায় (ASCII টেক্সট)। আসল ফাইল দিয়ে এটি প্রতিস্থাপন করুন।
function makePlaceholderPdf(lines) {
  const esc = (s) => s.replace(/[\\()]/g, (c) => '\\' + c);
  let stream = 'BT /F1 16 Tf 60 740 Td (' + esc(lines[0]) + ') Tj ET\n';
  let y = 710;
  for (const line of lines.slice(1)) {
    stream += 'BT /F1 11 Tf 60 ' + y + ' Td (' + esc(line) + ') Tj ET\n';
    y -= 18;
  }
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    '<< /Length ' + Buffer.byteLength(stream, 'latin1') + ' >>\nstream\n' + stream + 'endstream',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];
  let out = '%PDF-1.4\n';
  const offsets = [];
  objects.forEach((body, i) => {
    offsets.push(Buffer.byteLength(out, 'latin1'));
    out += (i + 1) + ' 0 obj\n' + body + '\nendobj\n';
  });
  const xref = Buffer.byteLength(out, 'latin1');
  out += 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n';
  offsets.forEach((o) => { out += String(o).padStart(10, '0') + ' 00000 n \n'; });
  out += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
  return Buffer.from(out, 'latin1');
}

function ensurePdfFile(fileName, id, title) {
  const dir = path.join(root, 'storage', 'pdfs');
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, fileName);
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, makePlaceholderPdf([
      'English Hujur Academy - ' + id,
      'Placeholder file for: ' + title,
      'Replace this file with the real PDF (same name) in storage/pdfs/.',
    ]));
  }
}

async function main() {
  // কোর্স
  for (const [i, c] of catalog.courses.entries()) {
    await prisma.course.upsert({
      where: { id: c.id },
      create: { id: c.id, name: c.name, category: c.category, price: c.price, oldPrice: c.oldPrice ?? null, sortOrder: i, data: JSON.stringify(c) },
      update: { name: c.name, category: c.category, price: c.price, oldPrice: c.oldPrice ?? null, sortOrder: i, data: JSON.stringify(c) },
    });
  }

  // পেইড PDF
  for (const [i, p] of catalog.paidPdfs.entries()) {
    const fileName = p.id + '.pdf';
    ensurePdfFile(fileName, p.id, p.name);
    await prisma.paidPdf.upsert({
      where: { id: p.id },
      create: { id: p.id, name: p.name, category: p.category, price: p.price, fileName, sortOrder: i, data: JSON.stringify(p) },
      update: { name: p.name, category: p.category, price: p.price, fileName, sortOrder: i, data: JSON.stringify(p) },
    });
  }

  // ফ্রি রিসোর্স
  for (const [i, r] of catalog.freeResources.entries()) {
    const fileName = r.id + '.pdf';
    ensurePdfFile(fileName, r.id, r.name);
    await prisma.freeResource.upsert({
      where: { id: r.id },
      create: { id: r.id, name: r.name, category: r.category, fileName, sortOrder: i, data: JSON.stringify(r) },
      update: { name: r.name, category: r.category, fileName, sortOrder: i, data: JSON.stringify(r) },
    });
  }

  // FAQ, ফনিক্স স্টেপ, বুক ও বান্ডেল কনফিগ
  for (const [i, f] of catalog.faqs.entries()) {
    await prisma.contentItem.upsert({
      where: { id: 'faq-' + i },
      create: { id: 'faq-' + i, kind: 'faq', sortOrder: i, data: JSON.stringify(f) },
      update: { sortOrder: i, data: JSON.stringify(f) },
    });
  }
  for (const [i, s] of catalog.phonicsSteps.entries()) {
    await prisma.contentItem.upsert({
      where: { id: 'phonics-' + i },
      create: { id: 'phonics-' + i, kind: 'phonics', sortOrder: i, data: JSON.stringify(s) },
      update: { sortOrder: i, data: JSON.stringify(s) },
    });
  }
  for (const [id, value] of [['bookLanding', catalog.bookLanding], ['bundle', catalog.bundle]]) {
    await prisma.contentItem.upsert({
      where: { id },
      create: { id, kind: 'config', sortOrder: 0, data: JSON.stringify(value) },
      update: { data: JSON.stringify(value) },
    });
  }

  // ডেমো অ্যাকাউন্ট (প্রোডাকশনে অবশ্যই পাসওয়ার্ড বদলান)
  const studentHash = await bcrypt.hash('12345678', 10);
  const student = process.env.SKIP_DEMO === '1' ? null : await prisma.user.upsert({
    where: { email: 'student@englishhujur.demo' },
    create: {
      name: 'শিক্ষার্থী (ডেমো)',
      email: 'student@englishhujur.demo',
      phone: '01700000000',
      passwordHash: studentHash,
      role: 'student',
    },
    update: {},
  });
  if (student) for (const courseId of ['c-spoken-11', 'c-reading-live']) {
    await prisma.enrollment.upsert({
      where: { userId_courseId: { userId: student.id, courseId } },
      create: { userId: student.id, courseId },
      update: {},
    });
  }
  if (student) await prisma.pdfPurchase.upsert({
    where: { userId_pdfId: { userId: student.id, pdfId: 'pdf-30day' } },
    create: { userId: student.id, pdfId: 'pdf-30day' },
    update: {},
  });

  // প্রোডাকশনে ADMIN_EMAIL ও ADMIN_PASSWORD env দিয়ে নিজের অ্যাডমিন তৈরি করুন
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@englishhujur.com').toLowerCase();
  const adminHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'ChangeMe123!', 10);
  await prisma.user.upsert({
    where: { email: adminEmail },
    create: {
      name: 'অ্যাডমিন',
      email: adminEmail,
      phone: '01627726956',
      passwordHash: adminHash,
      role: 'admin',
    },
    update: { passwordHash: adminHash, role: 'admin' },
  });

  const counts = {
    courses: await prisma.course.count(),
    paidPdfs: await prisma.paidPdf.count(),
    freeResources: await prisma.freeResource.count(),
    contentItems: await prisma.contentItem.count(),
  };
  console.log('Seed complete:', counts);
  if (student) console.log('Demo student : student@englishhujur.demo / 12345678');
  console.log('Admin        : ' + adminEmail + (process.env.ADMIN_PASSWORD ? ' (ADMIN_PASSWORD থেকে)' : ' / ChangeMe123! (ডিফল্ট — বদলান)'));
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
