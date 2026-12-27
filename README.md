# English Hujur Academy — সম্পূর্ণ ওয়েবসাইট প্রজেক্ট (Next.js + Prisma + SQLite/PostgreSQL)

এটি **English Hujur Academy**-এর একটি সম্পূর্ণ ফুল-স্ট্যাক ওয়েবসাইট প্রজেক্ট (Frontend + Backend API + Prisma Database Schema + Seed Data + Authentication + Secure PDF Token Download + Windows One-Click Script)।

## টেকনোলজি স্ট্যাক
- **Frontend:** Next.js 14 (App Router), React 18, Tailwind CSS 3, Lucide React
- **Typography:** একমাত্র বাংলা ফন্ট — `Hind Siliguri` (400, 500, 600, 700)
- **Backend API:** Next.js Route Handlers (`src/app/api/*`)
- **Database:** Prisma ORM + **SQLite** (লোকাল ডেভেলপমেন্টে Zero-Config; প্রোডাকশনে PostgreSQL-এ সহজে পরিবর্তনযোগ্য)
- **Authentication:** `bcryptjs` পাসওয়ার্ড হ্যাশিং + HttpOnly JWT Session Cookie
- **PDF Security:** Signed Temporary Download Token (`src/lib/pdf-token.ts` ও `/api/pdfs/download`)
- **ইন্টারঅ্যাক্টিভ প্রিভিউ:** `docs/preview-standalone.html` (ব্রাউজারে সরাসরি ডাবল-ক্লিক করেই দেখা যাবে!)

---

## প্রয়োজনীয় সফটওয়্যার (Windows)
1. **Node.js (LTS সংস্করণ ১৮.১৮+ বা ২০+):** [https://nodejs.org](https://nodejs.org) থেকে ইনস্টল করুন।
2. **VS Code:** [https://code.visualstudio.com](https://code.visualstudio.com) থেকে ইনস্টল করুন।

---

## ধাপে ধাপে ইনস্টলেশন ও চালানোর নিয়ম (Windows + VS Code)

### ধাপ ১: ZIP ফাইল Extract করুন
`English-Hujur-Academy-Website.zip` ফাইলের ওপর রাইট-ক্লিক করে **Extract All...** নির্বাচন করে আপনার কম্পিউটারের একটি ফোল্ডারে (যেমন `D:\Projects\english-hujur-academy`) এক্সট্রাক্ট করুন।

### ধাপ ২: সবচেয়ে সহজ উপায় — One-Click `start.bat`
এক্সট্রাক্ট করা ফোল্ডারের ভেতরে থাকা **`start.bat`** ফাইলে ডাবল-ক্লিক করুন। এটি স্বয়ংক্রিয়ভাবে:
1. Node.js ইনস্টল আছে কি না যাচাই করবে।
2. `.env.example` থেকে `.env` তৈরি করবে (যদি না থাকে)।
3. `npm install` চালিয়ে প্রয়োজনীয় প্যাকেজ ইনস্টল করবে।
4. Prisma Client জেনারেট ও SQLite Database তৈরি করবে (`npx prisma db push`)।
5. প্রকৃত কোর্স ও PDF ডেটা সিড করবে (`npm run db:seed`)।
6. ডেভেলপমেন্ট সার্ভার চালু করবে (`http://localhost:3000`)।

### ধাপ ৩: VS Code Terminal দিয়ে ম্যানুয়ালি চালানোর নিয়ম
1. VS Code ওপেন করে **File → Open Folder...** থেকে `english-hujur-academy` ফোল্ডারটি সিলেক্ট করুন।
2. VS Code-এ `Ctrl + ~` (অথবা **Terminal → New Terminal**) চেপে টার্মিনাল খুলুন।
3. নিচের কমান্ডগুলো একে একে চালান:

```bash
# ১. Environment ফাইল তৈরি (PowerShell)
Copy-Item .env.example .env

# ২. Dependencies ইনস্টল
npm install

# ৩. Prisma Client তৈরি ও Database পুশ
npx prisma generate
npx prisma db push

# ৪. প্রাথমিক কোর্স ও PDF ডেটা সিড করা
npm run db:seed

# ৫. Development Server চালু করা
npm run dev
```

4. ব্রাউজারে ওপেন করুন: **`http://localhost:3000`**

---

## ডেটাবেস দেখার ও ম্যানেজ করার কমান্ড
```bash
npx prisma studio
```
এতে ব্রাউজারে গ্রাফিক্যাল ইন্টারফেসে কোর্স, বই, PDF, শিক্ষার্থী ও অর্ডার টেবিল দেখতে ও সম্পাদনা করতে পারবেন।

## External Credentials / API (ঐচ্ছিক — প্রোডাকশনের জন্য)
প্রজেক্টে কোনো আসল Password বা Secret Key হার্ডকোড করা নেই। `.env` ফাইলে নিচের মানগুলো প্রয়োজনে বসিয়ে নিন:
- **`JWT_SECRET`** এবং **`PDF_SIGNING_SECRET`**: দীর্ঘ র‍্যান্ডম স্ট্রিং দিন।
- **পেমেন্ট গেটওয়ে (bKash / Nagad / EPS):** মার্চেন্ট অ্যাকাউন্ট অনুমোদনের পর `.env`-এ API Key বসান।
- **SMTP Email:** OTP ও অর্ডার কনফার্মেশন ইমেইলের জন্য SMTP তথ্য দিন।
- **প্রোডাকশন Database:** `prisma/schema.prisma`-এ `provider = "postgresql"` করে `.env`-এর `DATABASE_URL` আপডেট করুন।

## ডেমো অ্যাকাউন্ট (লোকাল টেস্টিং)
`npm run db:seed` চালানোর পর তৈরি হবে (প্রোডাকশনে অবশ্যই পরিবর্তন করবেন):
- **ইমেইল:** `student@example.com`
- **পাসওয়ার্ড:** `ChangeMe123!`

## প্রধান API Endpoints
- `POST /api/auth/register` • `POST /api/auth/login` • `POST /api/auth/logout` • `GET /api/auth/me`
- `GET /api/courses` • `GET /api/books` • `GET /api/pdfs` • `GET /api/free-resources`
- `POST /api/pdfs/download` ও `GET /api/pdfs/download?token=...` (নিরাপদ PDF ডাউনলোড)
- `POST /api/orders` • `GET /api/orders?code=...&phone=...`
- `POST /api/coaching` • `POST /api/contact`
- `GET /api/student/dashboard` • `POST /api/student/homework` • `GET /api/admin/overview`

## নেভিগেশন ও কনটেন্ট পৃথকীকরণ নীতি
- প্রধান হেডারে কঠোরভাবে ৫টি মেনু: **হোম**, **কোর্স**, **বুকস**, **পিডিএফ**, **ফ্রি রিসোর্স** (কোনো Blog মেনু বা পেজ নেই)।
- Books পেজে শুধু অফলাইন হার্ড কপি বই; PDF পেজে শুধু পেইড ডিজিটাল PDF; Courses পেজে শুধু কোর্স; Free Resources পেজে শুধু বিনামূল্যের উপকরণ।
