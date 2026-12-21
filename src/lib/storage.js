import fs from 'node:fs/promises';
import path from 'node:path';

const PDF_DIR = path.join(process.cwd(), 'storage', 'pdfs');

// ফাইলের নাম নিরাপদ কিনা যাচাই (path traversal রোধ)
export function isSafeFileName(name) {
  return /^[a-z0-9][a-z0-9-]*\.pdf$/.test(name);
}

// PDF কোথা থেকে আসবে:
//  - PDF_BASE_URL সেট থাকলে (Vercel/প্রোডাকশন): ওই স্টোরেজ থেকে সার্ভার নিজে ফাইল আনে
//  - না থাকলে (লোকাল): storage/pdfs ফোল্ডার থেকে পড়ে
export async function readPdfFile(fileName) {
  if (!isSafeFileName(fileName)) return null;
  const base = process.env.PDF_BASE_URL;
  if (base) {
    try {
      const res = await fetch(base.replace(/\/$/, '') + '/' + fileName, { cache: 'no-store' });
      if (!res.ok) return null;
      return Buffer.from(await res.arrayBuffer());
    } catch {
      return null;
    }
  }
  try {
    return await fs.readFile(path.join(PDF_DIR, fileName));
  } catch {
    return null;
  }
}

export function pdfResponseHeaders(fileName) {
  return {
    'Content-Type': 'application/pdf',
    'Content-Disposition': `attachment; filename="${fileName}"`,
    'Cache-Control': 'private, no-store',
  };
}
