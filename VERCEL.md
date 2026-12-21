# Vercel-এ ডিপ্লয় করার ধাপে ধাপে নির্দেশনা

মেইন ওয়েবসাইট ও অ্যাডমিন প্যানেল (`/admin`) — দুটোই একই প্রজেক্টে, একই ডোমেইনে চলবে।
লোকাল কম্পিউটারে `start.bat` আগের মতোই SQLite দিয়ে চলবে; ভার্সেলে ডাটাবেস হবে **PostgreSQL**।

> ⚠️ Vercel-এ SQLite ও লোকাল ফোল্ডার (storage/pdfs) সংরক্ষিত থাকে না, তাই ডাটাবেস Vercel-এর Postgres (Neon) এবং PDF-এর জন্য আলাদা স্টোরেজ লাগবে। নিচের ধাপগুলো সেটাই করে।

---

## ধাপ ১: প্রজেক্ট GitHub-এ তোলা
1. https://github.com-এ একটি অ্যাকাউন্ট খুলুন (থাকলে ভালো) এবং **New repository** → নাম দিন `english-hujur-academy` → **Private** → Create।
2. ZIP থেকে প্রজেক্ট এক্সট্রাক্ট করুন। VS Code-এর টার্মিনালে ফোল্ডারে গিয়ে চালান:
```powershell
git init
git add .
git commit -m "initial"
git branch -M main
git remote add origin https://github.com/<আপনার-ইউজারনেম>/english-hujur-academy.git
git push -u origin main
```
> `.env` ফাইল GitHub-এ যায় না (ইচ্ছাকৃতভাবে বন্ধ করা আছে) — গোপন তথ্য ভার্সেলে আলাদা করে দিতে হবে।

## ধাপ ২: ভার্সেলে প্রজেক্ট ইমপোর্ট
1. https://vercel.com-এ GitHub দিয়ে সাইন-ইন করুন।
2. **Add New… → Project** → আপনার `english-hujur-academy` রিপোজিটরি বেছে **Import**।
3. Framework হিসেবে **Next.js** নিজে থেকেই ধরবে। Build Command ও Install Command পরিবর্তন করার দরকার নেই।
4. এখনই **Deploy** চাপবেন না — আগে ধাপ ৩ ও ৪ করুন (নইলে প্রথম বিল্ডে ডাটাবেস না থাকায় ব্যর্থ হবে)।

## ধাপ ৩: PostgreSQL ডাটাবেস যুক্ত করা
1. Vercel ড্যাশবোর্ডে আপনার প্রজেক্টে যান → **Storage** ট্যাব → **Create Database** → **Neon (Serverless Postgres)** বেছে Create করুন।
2. Connect করতে বলবে — প্রজেক্টটি বেছে **Connect** করুন।
3. **Settings → Environment Variables**-এ যান। Neon যে ভেরিয়েবল যোগ করেছে তার মান কপি করুন (সাধারণত `POSTGRES_PRISMA_URL` বা `DATABASE_URL`)।
4. নিশ্চিত করুন একটি ভেরিয়েবলের নাম **`DATABASE_URL`** এবং মান `postgresql://...?sslmode=require` দিয়ে শুরু। না থাকলে নতুন করে যোগ করুন।

## ধাপ ৪: বাকি Environment Variables
**Settings → Environment Variables**-এ এই ভেরিয়েবলগুলো যোগ করুন (Environment: Production, Preview, Development — তিনটিতেই):

| নাম | মান কী হবে |
|---|---|
| `DATABASE_URL` | ধাপ ৩-এর PostgreSQL URL |
| `JWT_SECRET` | ৬৪+ অক্ষরের র‍্যান্ডম স্ট্রিং |
| `PDF_SIGNING_SECRET` | আরেকটি ৬৪+ অক্ষরের র‍্যান্ডম স্ট্রিং (JWT_SECRET-এর থেকে আলাদা) |
| `PDF_BASE_URL` | (ঐচ্ছিক, PDF ফাইল যেখানে রাখবেন তার base URL — ধাপ ৭ দেখুন) |

র‍্যান্ডম স্ট্রিং বানাতে লোকাল PowerShell-এ চালান:
```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```
(প্রতিবার আলাদা মান নিন।)

## ধাপ ৫: এখন Deploy
**Deploy** বোতামে চাপুন। প্রায় ২-৩ মিনিটে বিল্ড শেষ হবে এবং আপনাকে `https://english-hujur-academy-xxxx.vercel.app` এর মতো একটি লিংক দেবে।

> এই সময় সাইট খুললে ডেটা খালি দেখাবে, কারণ টেবিল ও ডেমো ডেটা এখনো তৈরি হয়নি — ধাপ ৬।

## ধাপ ৬: ডাটাবেসে টেবিল ও অ্যাডমিন তৈরি (একবার)
লোকাল কম্পিউটারে VS Code-এর টার্মিনালে (PowerShell) — **প্রোডাকশন URL সাময়িকভাবে সেট করে**:
```powershell
$env:DATABASE_URL="postgresql://...আপনার Neon URL..."
$env:JWT_SECRET="(ধাপ ৪-এর একই মান)"
$env:ADMIN_EMAIL="আপনার-ইমেইল@example.com"
$env:ADMIN_PASSWORD="খুব-শক্ত-একটি-পাসওয়ার্ড"
$env:SKIP_DEMO="1"
npm install
npm run db:push
npm run db:seed
```
- `db:push` টেবিলগুলো তৈরি করবে।
- `db:seed` কোর্স, PDF, FAQ ও আপনার অ্যাডমিন অ্যাকাউন্ট তৈরি করবে।
- এটি শেষ হলে PowerShell বন্ধ করুন — এই `$env:` মানগুলো কোথাও সেভ হয় না, ফাইলে লেখা হয় না, তাই নিরাপদ।

> ⚠️ `ADMIN_PASSWORD` না দিলে ডিফল্ট `ChangeMe123!` বসবে — প্রোডাকশনে অবশ্যই নিজের পাসওয়ার্ড দিন।

## ধাপ ৭: PDF ফাইল (পেইড ও ফ্রি)
PDF ফাইলগুলো ভার্সেলের ভেতরে থাকে না। দুটি উপায়:
- **সহজ (এখনই):** Vercel Blob, Google Drive-এর ডাইরেক্ট লিংক, বা অন্য যেকোনো স্টোরেজে ফাইলগুলো রাখুন এবং সেই base URL `PDF_BASE_URL` হিসেবে দিন (যেমন `https://xyz.public.blob.vercel-storage.com`)। ফাইলের নাম হতে হবে `pdf-30day.pdf`, `fr-1.pdf` ইত্যাদি (`storage/pdfs/` ফোল্ডারের নামের মতো)।
- **নিরাপত্তা নোট:** ডাউনলোড সব সময় লগইন ও কেনা যাচাই করে সার্ভার থেকে দেওয়া হয়; কিন্তু base URL জানা থাকলে সরাসরি ফাইল পাওয়া যেতে পারে। সম্পূর্ণ গোপন করতে হলে পরবর্তীতে প্রাইভেট স্টোরেজে যাওয়ার ব্যবস্থা নেওয়া যাবে — সেটা বললে জানাব।

`PDF_BASE_URL` যোগ/পরিবর্তন করার পর **Deployments → Redeploy** করুন।

## ধাপ ৮: লগইন ও অ্যাডমিন প্যানেল
1. আপনার ভার্সেল লিংক খুলুন → উপরে **লগইন** → ধাপ ৬-এ দেওয়া ইমেইল ও পাসওয়ার্ড দিন।
2. ব্রাউজারে যান: **https://আপনার-লিংক.vercel.app/admin**
3. এখান থেকে কোর্স, PDF, বই, ফ্রি রিসোর্স, সাইটের লেখা/স্ট্যাটস/অফার, রিভিউ ও বান্ডেল — সব এডিট করুন। সেভ হলে সাইটে সরাসরি দেখাবে।

## ধাপ ৯: নিজের ডোমেইন (ঐচ্ছিক)
Vercel → **Settings → Domains** → আপনার ডোমেইন (যেমন `englishhujuracademy.com`) লিখুন এবং ড্যাশবোর্ডের নির্দেশমতো DNS রেকর্ড বসান।

---

## সমস্যা হলে
- **বিল্ড ব্যর্থ, "Prisma client" সংক্রান্ত এরর:** Deployments → Redeploy (Build cache ছাড়া) করুন।
- **"Can't reach database" / DB এরর:** `DATABASE_URL`-এ `?sslmode=require` আছে কিনা এবং মানটি ঠিক কিনা দেখুন।
- **লগইন হচ্ছে না:** ধাপ ৬ সম্পূর্ণ হয়েছে কিনা (ইমেইল/পাসওয়ার্ড ঠিক?) এবং `JWT_SECRET` সেট আছে কিনা দেখুন। env বদলালে Redeploy করতে হয়।
- **অ্যাডমিন সেভ হচ্ছে না / "অনুমতি প্রয়োজন":** এই অ্যাকাউন্টের role `admin` কিনা — ধাপ ৬-এ `ADMIN_EMAIL` ঠিক দিয়েছিলেন কিনা নিশ্চিত করুন।
- **ছবি আপলোড ব্যর্থ:** ভার্সেলের রিকোয়েস্টের সীমা প্রায় ৪.৫ MB। ছবি ছোট করে (প্রায় ১ MB-এর নিচে) আপলোড করুন।
- **PDF ডাউনলোড 404:** `PDF_BASE_URL` সঠিক ও ফাইলের নাম ডাটাবেসের `fileName`-এর সাথে মিলছে কিনা দেখুন।

## লোকাল কম্পিউটারে আবার চালাতে
`.env` ফাইল আগের মতোই (SQLite) থাকবে। লোকালে `start.bat` ডাবল-ক্লিক করলেই চলবে। প্রোডাকশন ডেটা বদলাতে লোকালে কিছু করতে হবে না — সবকিছু অ্যাডমিন প্যানেল থেকে।
