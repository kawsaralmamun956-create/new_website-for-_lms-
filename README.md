# English Hujur Academy — ওয়েবসাইট প্রজেক্ট

মূল HTML ওয়েবসাইটের হুবহু ডিজাইন, কনটেন্ট ও ডেটা রেখে এটি একটি সম্পূর্ণ ফুল-স্ট্যাক প্রজেক্টে রূপান্তর করা হয়েছে।
ফ্রন্টএন্ড + ব্যাকএন্ড API + ডাটাবেস + লগইন + নিরাপদ PDF ডাউনলোড — সবই এই ZIP-এর ভেতরে আছে।

## প্রযুক্তি (Tech Stack)
- **Framework:** Next.js 14 (App Router)
- **Backend:** Next.js Route Handlers (`src/app/api/*`)
- **Database:** Prisma ORM + SQLite (লোকাল ডেভেলপমেন্টে কোনো সেটআপ লাগে না)
- **Authentication:** bcryptjs পাসওয়ার্ড হ্যাশ + HttpOnly JWT সেশন কুকি (`jose`)
- **PDF নিরাপত্তা:** ৫ মিনিটের সই করা ডাউনলোড টোকেন (পাবলিক URL নয়)
- **UI:** মূল HTML-এর Tailwind CSS (CDN), Lucide আইকন, Noto Serif Bengali + Tinos ফন্ট

---

## ১. প্রয়োজনীয় সফটওয়্যার (Windows)
1. **Node.js LTS (১৮.১৮ বা নতুন, ২০+ সুপারিশকৃত):** https://nodejs.org
2. **VS Code:** https://code.visualstudio.com

## ২. সবচেয়ে সহজ উপায় — `start.bat`
1. ZIP ফাইলের ওপর রাইট-ক্লিক → **Extract All...** → যেমন `D:\Projects\english-hujur-academy`
2. VS Code-এ **File → Open Folder...** থেকে এই ফোল্ডারটি খুলুন।
3. ফোল্ডারের **`start.bat`** ফাইলে ডাবল-ক্লিক করুন।

এটি নিজে থেকেই: `.env` তৈরি → `npm install` → Prisma client তৈরি → SQLite ডাটাবেস তৈরি → কোর্স/PDF/FAQ সিড → ডেভেলপমেন্ট সার্ভার চালু (`http://localhost:3000`)।

## ৩. ম্যানুয়ালি চালানো (VS Code Terminal)
```powershell
Copy-Item .env.example .env
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```
তারপর ব্রাউজারে খুলুন: **http://localhost:3000**

---

## ডেমো অ্যাকাউন্ট (শুধু লোকাল টেস্টের জন্য)
| ভূমিকা | ইমেইল | পাসওয়ার্ড |
|---|---|---|
| শিক্ষার্থী | `student@englishhujur.demo` | `12345678` |
| অ্যাডমিন | `admin@englishhujur.com` | `ChangeMe123!` |

> প্রোডাকশনে অবশ্যই পাসওয়ার্ড বদলাবেন এবং `.env`-এর `JWT_SECRET` ও `PDF_SIGNING_SECRET` দীর্ঘ র‍্যান্ডম স্ট্রিং দিয়ে বদলাবেন।

## প্রজেক্ট কাঠামো
```
english-hujur-academy/
├── start.bat                 ← Windows-এ এক-ক্লিক সেটআপ ও চালু
├── .env / .env.example       ← গোপন কী ও কনফিগারেশন
├── data/catalog.json         ← মূল সাইটের কোর্স, PDF, FAQ, বুক/বান্ডেল ডেটা
├── prisma/
│   ├── schema.prisma         ← ডাটাবেস স্কিমা
│   └── seed.js               ← ডাটাবেস সিড + ডেমো অ্যাকাউন্ট + PDF ফাইল
├── storage/pdfs/             ← PDF ফাইল (ডাউনলোড এখান থেকে সার্ভ হয়)
├── public/
│   ├── assets/               ← ছবি
│   └── legacy/app.js         ← সাইটের ফ্রন্টএন্ড লজিক (রাউটিং, কার্ট, ফর্ম)
└── src/
    ├── app/
    │   ├── layout.js         ← <head>, Tailwind, ফন্ট
    │   ├── page.js           ← সাইটের মার্কআপ
    │   └── api/              ← ব্যাকএন্ড API (নিচে দেখুন)
    ├── legacy/               ← মূল HTML থেকে নেওয়া body, CSS, Tailwind কনফিগ
    └── lib/                  ← Prisma, সেশন, ফোন যাচাই, PDF টোকেন
```

## API Endpoints
| Method | Endpoint | কাজ |
|---|---|---|
| GET | `/api/catalog` | কোর্স, PDF, ফ্রি রিসোর্স, FAQ, ফনিক্স স্টেপ |
| POST | `/api/auth/register` | নতুন শিক্ষার্থী নিবন্ধন |
| POST | `/api/auth/login` | লগইন (ইমেইল অথবা মোবাইল + পাসওয়ার্ড) |
| POST | `/api/auth/logout` | লগআউট |
| GET | `/api/auth/me` | বর্তমান ব্যবহারকারী ও কেনা কোর্স/PDF |
| POST | `/api/orders` | অর্ডার তৈরি (দাম সার্ভার থেকে হিসাব হয়) |
| GET | `/api/orders?code=EHA-...&phone=...` | অর্ডার ট্র্যাকিং |
| POST | `/api/contact` | যোগাযোগের বার্তা |
| POST | `/api/coaching` | ফ্রি ডেমো ক্লাসের অনুরোধ |
| POST | `/api/student/homework` | হোমওয়ার্ক জমা (লগইন প্রয়োজন) |
| POST | `/api/pdfs/download` | কেনা PDF-এর নিরাপদ ডাউনলোড-লিংক (লগইন প্রয়োজন) |
| GET | `/api/pdfs/download?token=...` | টোকেন যাচাই করে PDF স্ট্রিম |
| GET | `/api/free-resources/[id]/download` | বিনামূল্যের রিসোর্স ডাউনলোড |
| GET | `/api/admin/overview` | অ্যাডমিন সারসংক্ষেপ (অ্যাডমিন লগইন প্রয়োজন) |
| POST | `/api/admin/orders/[id]/mark-paid` | পেমেন্ট যাচাইয়ের পর অর্ডার "পেইড" করে কোর্স/PDF অ্যাক্সেস দেয় |

---

## গুরুত্বপূর্ণ: যা আলাদাভাবে কনফিগার করতে হবে

### ১. আসল PDF ফাইল
`storage/pdfs/` ফোল্ডারে বর্তমানে নমুনা (placeholder) PDF আছে। প্রতিটি PDF-এর আসল ফাইল একই নামে এই ফোল্ডারে কপি করে দিন (যেমন `pdf-30day.pdf`, `fr-1.pdf`)। নাম বদলাবেন না।

### ২. পেমেন্ট (bKash / Nagad / EPS)
পেমেন্ট গেটওয়ে এখনো যুক্ত নয়। মার্চেন্ট অ্যাকাউন্ট অনুমোদনের পর API কী `.env`-এ বসাতে হবে এবং `src/app/api/orders/route.js` থেকে পেমেন্ট সেশন তৈরি করতে হবে। এখন অর্ডার "পেন্ডিং" অবস্থায় সংরক্ষিত হয়।

**পেমেন্ট যাচাইয়ের পর (ম্যানুয়াল):** অ্যাডমিন হিসেবে লগইন করে ব্রাউজারের Console-এ চালান:
```js
fetch('/api/admin/orders/EHA-123456/mark-paid', { method: 'POST' }).then(r => r.json()).then(console.log)
```
(`EHA-123456` বদলে আসল অর্ডার নম্বর দিন।) এতে শিক্ষার্থীর কোর্স/PDF অ্যাক্সেস যুক্ত হবে।

### ৩. SMTP ইমেইল ও WhatsApp
অর্ডার কনফার্মেশন ইমেইল/SMS-এর জন্য SMTP তথ্য `.env`-এ দিন (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`)। এই ফিচারটি এখনো যুক্ত হয়নি।

### ৪. প্রোডাকশন ডাটাবেস (PostgreSQL)
1. `prisma/schema.prisma`-এ `provider = "sqlite"` → `provider = "postgresql"` করুন।
2. `.env`-এ `DATABASE_URL="postgresql://user:password@host:5432/dbname"` দিন।
3. `npx prisma migrate dev --name init` ও তারপর `npm run db:seed` চালান।

### ৫. প্রোডাকশন হোস্টিং (Vercel / VPS)
- সব `.env` মান হোস্টিং প্যানেলের Environment Variables-এ যোগ করুন।
- PDF ও SQLite ফাইল VPS-এর মতো স্থায়ী স্টোরেজে রাখুন (Vercel-এ SQLite ও লোকাল ফাইল সংরক্ষিত থাকে না — PostgreSQL ও Object Storage ব্যবহার করুন)।
- `npm run build` ও `npm start` দিয়ে চালান।

---

## মূল HTML থেকে কী কী পরিবর্তন হয়েছে
- **ডেটা:** কোর্স, পেইড PDF, ফ্রি রিসোর্স, FAQ, ফনিক্স স্টেপ — সব মূল HTML-এর সাথে হুবহু মিল রেখে ডাটাবেসে সংরক্ষিত।
- **লগইন/রেজিস্ট্রেশন:** আগে শুধু ডেমো ছিল; এখন ডাটাবেস + পাসওয়ার্ড হ্যাশ + সেশন।
- **চেকআউট:** আগের HTML-এ `co-name` ফিল্ড না থাকায় অর্ডার সাবমিট হতো না — এখন ঠিক করা হয়েছে এবং অর্ডার সার্ভারে সংরক্ষিত হয়।
- **অর্ডার ট্র্যাকিং, যোগাযোগ, ডেমো ক্লাসের ফর্ম:** এখন ডাটাবেসে সংরক্ষিত হয়।
- **PDF ডাউনলোড:** আগে শুধু ডেমো টোস্ট ছিল; এখন লগইন ও কেনা যাচাই করে নিরাপদ টোকেন-ভিত্তিক ডাউনলোড।
- **বান্ডেল অফার:** কেনার পর বান্ডেলের ২টি রেকর্ডেড কোর্স ও ২টি PDF অ্যাক্সেস পায়।
- **অ্যাডমিন প্যানেল:** মূল HTML-এর অ্যাডমিন UI একই আছে। অ্যাডমিন থেকে করা কোর্স/PDF সম্পাদনা এখনো ব্রাউজারে (localStorage) থাকে; স্থায়ী ডাটাবেস এডিটিং-এর জন্য `npm run db:studio` ব্যবহার করুন।

---

## অ্যাডমিন প্যানেল (`/admin`)
- ঠিকানা: **http://localhost:3000/admin**
- খুলতে হলে আগে অ্যাডমিন অ্যাকাউন্ট দিয়ে সাইটে লগইন করুন (`admin@englishhujur.com` / `ChangeMe123!`)।
- অ্যাডমিন প্যানেলে কোর্স, PDF, বই, ফ্রি রিসোর্স, সাইট সেটিংস, রিভিউ ও বান্ডেল অফার সম্পাদনা করলে তা **ডাটাবেসে** সেভ হয়। সাইটে তৎক্ষণাৎ দেখা যায় এবং রিফ্রেশের পরও থাকে।
- অ্যাডমিন প্যানেলের ডিফল্ট ডেটা (প্রথমবার) আলাদা হতে পারে; প্রথম সেভের পর সেটিই সাইটে দেখাবে।
- অর্ডার তালিকা এখনো ডেমো; আসল অর্ডার দেখতে `/api/admin/overview` বা `npm run db:studio` ব্যবহার করুন।
