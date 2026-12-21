import fs from 'node:fs';
import path from 'node:path';
import Script from 'next/script';

// হোম, কোর্স, বুকস, PDF, ফ্রি রিসোর্স, ড্যাশবোর্ড সহ পুরো সাইটের মার্কআপ (মূল HTML থেকে হুবহু)
const body = fs.readFileSync(path.join(process.cwd(), 'src/legacy/body.html'), 'utf8');

export default function Page() {
  return (
    <>
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: body }} />
      {/* সাইটের ক্লায়েন্ট-সাইড অ্যাপ (রাউটিং, কার্ট, ফর্ম) এবং ব্যাকএন্ড API কল */}
      <Script src="/legacy/app.js" strategy="afterInteractive" />
    </>
  );
}
