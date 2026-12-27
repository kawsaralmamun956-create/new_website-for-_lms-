# Database Setup (English Hujur Academy)

এই প্রজেক্টে **Prisma ORM** ব্যবহার করা হয়েছে।
- লোকাল ডেভেলপমেন্টে ডিফল্ট হিসেবে **SQLite** (`prisma/dev.db`) সেট করা আছে, যাতে Windows ও VS Code-এ কোনো আলাদা সার্ভার ইনস্টল ছাড়াই সঙ্গে সঙ্গে চালু করা যায়।
- Schema ফাইল: `prisma/schema.prisma`
- Seed ডেটা স্ক্রিপ্ট: `prisma/seed.js` (ইতিমধ্যেই `englishhujuracademy.com` থেকে সংগৃহীত প্রকৃত কোর্স ও PDF ডেটা যুক্ত করা আছে)

কমান্ডসমূহ:
```bash
npx prisma generate
npx prisma db push
npm run db:seed
npx prisma studio
```

প্রোডাকশনে PostgreSQL ব্যবহার করতে `prisma/schema.prisma`-এ `provider = "postgresql"` করে `.env`-এর `DATABASE_URL` পরিবর্তন করুন।
