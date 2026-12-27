const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding English Hujur Academy database...");

  // Grounded Courses from https://englishhujuracademy.com/
  const courses = [
    {
      slug: "special-spoken-batch-11",
      name: "SPECIAL SPOKEN BATCH – 11",
      category: "স্পোকেন ইংলিশ",
      courseType: "লাইভ ব্যাচ (Zoom)",
      shortDesc: "একদম Basic থেকে Spoken English শিখুন — Grammar, Pronunciation, Vocabulary ও Speaking Practice।",
      description: "মেয়াদ: ২.৫ মাস | ২৫টি লাইভ ক্লাস | শনি, সোম ও বুধবার, রাত ৯টা–১০টা (Zoom) | শুরু: ১ নভেম্বর ২০২৬।",
      duration: "২.৫ মাস",
      classCount: "২৫টি লাইভ ক্লাস",
      schedule: "শনি, সোম ও বুধবার, রাত ৯টা–১০টা",
      price: 1000,
      oldPrice: 2000,
      imageUrl: "/images/hero-workspace.jpg",
      isPublished: true,
      isVerified: true,
    },
    {
      slug: "vip-5-star-spoken-batch-3",
      name: "VIP 5-STAR SPOKEN ENGLISH — BATCH 3",
      category: "স্পোকেন ইংলিশ",
      courseType: "ভিআইপি প্রাইভেট গ্রুপ (মাত্র ৫ জন)",
      shortDesc: "মাত্র ৫ জন শিক্ষার্থী নিয়ে নিবিড় প্রাইভেট ব্যাচ — Real-Life Conversation, Fluency ও Personal Guidance।",
      description: "রবি, মঙ্গল ও বৃহস্পতিবার (Zoom) | মেয়াদ: ৩ মাস | আসনসংখ্যা: মাত্র ৫ জন। [ক্লাস সংখ্যা ও ছাড় নীতি যাচাইযোগ্য]",
      duration: "৩ মাস",
      classCount: "[ক্লাস সংখ্যা যাচাইযোগ্য]",
      schedule: "রবি, মঙ্গল ও বৃহস্পতিবার",
      price: 10000,
      oldPrice: null,
      imageUrl: "/images/coaching-visual.jpg",
      isPublished: true,
      isVerified: false,
    },
    {
      slug: "probashi-english-vip-one-to-one",
      name: "প্রবাসী ইংলিশ — ভিআইপি ওয়ান-টু-ওয়ান কোর্স",
      category: "ওয়ান-টু-ওয়ান কোচিং",
      courseType: "১-টু-১ পার্সোনাল কোচিং",
      shortDesc: "প্রবাসী ভাই-বোনদের জন্য নিজের সুবিধামতো সময়ে ওয়ান-টু-ওয়ান ক্লাস।",
      description: "ব্যক্তিগত সময়সূচি ও লক্ষ্য অনুযায়ী পাঠ পরিকল্পনা। [সঠিক মেয়াদ ও ক্লাস সংখ্যা যাচাইযোগ্য]",
      duration: "[মেয়াদ যাচাইযোগ্য]",
      classCount: "[ক্লাস সংখ্যা যাচাইযোগ্য]",
      schedule: "নিজের সুবিধামতো সময়ে",
      price: 30000,
      oldPrice: null,
      imageUrl: "/images/coaching-visual.jpg",
      isPublished: true,
      isVerified: false,
    },
    {
      slug: "english-reading-live-course",
      name: "ইংলিশ রিডিং লাইভ কোর্স",
      category: "ইংলিশ রিডিং",
      courseType: "লাইভ ব্যাচ (সর্বোচ্চ ২০ জন)",
      shortDesc: "অক্ষরের সাউন্ড থেকে শব্দ, ছোট বাক্য ও অনুচ্ছেদ পড়া — লাইভ ক্লাসে সরাসরি ভুল সংশোধন।",
      description: "২ মাসে ২৪টি লাইভ ক্লাস। সপ্তাহে ৩ দিন, বাংলাদেশ সময় রাত ৯টা–১০টা। ব্যাচে সর্বোচ্চ ২০ জন।",
      duration: "২ মাস",
      classCount: "২৪টি লাইভ ক্লাস",
      schedule: "সপ্তাহে ৩ দিন, রাত ৯টা–১০টা",
      price: 2000,
      oldPrice: 4000,
      imageUrl: "/images/hero-workspace.jpg",
      isPublished: true,
      isVerified: true,
    },
    {
      slug: "english-reading-recorded-course",
      name: "ইংলিশ রিডিং পারি না — রেকর্ডেড কোর্স",
      category: "ইংলিশ রিডিং",
      courseType: "রেকর্ডেড কোর্স (আজীবন অ্যাক্সেস)",
      shortDesc: "ABC ও অক্ষরের সাউন্ড থেকে শুরু করে শব্দ ও বাক্য পড়া — প্রতিটি ক্লাসের সাথে হোমওয়ার্কসহ।",
      description: "এককালীন ১,০০০ টাকা। আজীবন অ্যাক্সেস। [মোট ভিডিও সংখ্যা যাচাইযোগ্য]",
      duration: "আজীবন অ্যাক্সেস",
      classCount: "[মোট ভিডিও সংখ্যা যাচাইযোগ্য]",
      schedule: "যেকোনো সময়",
      price: 1000,
      oldPrice: null,
      imageUrl: "/images/pdf-tablet.jpg",
      isPublished: true,
      isVerified: false,
    },
    {
      slug: "special-spoken-batch-09-recorded",
      name: "Special Spoken English – Batch-09 (Recorded Course)",
      category: "রেকর্ডেড কোর্স",
      courseType: "রেকর্ডেড কোর্স + PDF Notes",
      shortDesc: "Batch-09-এর সম্পূর্ণ রেকর্ড করা ক্লাস, PDF Notes ও শিক্ষা উপকরণ মাত্র ৩০০ টাকায়।",
      description: "২৮টি রেকর্ডেড ক্লাস, PDF Notes ও অনুশীলন উপকরণ।",
      duration: "নিজের গতিতে শিখুন",
      classCount: "২৮টি ক্লাস",
      schedule: "যেকোনো সময়",
      price: 300,
      oldPrice: 1000,
      imageUrl: "/images/pdf-tablet.jpg",
      isPublished: true,
      isVerified: true,
    },
  ];

  for (const c of courses) {
    await prisma.course.upsert({
      where: { slug: c.slug },
      update: c,
      create: c,
    });
  }

  // Grounded Paid PDF Products from https://englishhujuracademy.com/
  const pdfs = [
    {
      slug: "30-day-practical-english-routine-pdf",
      title: "৩০ দিনে ইংরেজি শেখার প্র্যাকটিক্যাল রুটিন | PDF",
      category: "স্টাডি রুটিন",
      edition: "1st Edition",
      fileType: "PDF",
      previewPages: 5,
      description: "নিয়মিত অনুশীলনের অভাব দূর করতে ৩০ দিনের একটি বাস্তবভিত্তিক পরিকল্পনা।",
      price: 50,
      coverUrl: "/images/pdf-tablet.jpg",
      storageKey: "private-pdfs/30-day-routine.pdf",
      isPublished: true,
    },
    {
      slug: "facebook-youtube-all-pdfs-bundle",
      title: "ফেসবুক ও ইউটিউব ক্লাসের সকল PDF একসাথে",
      category: "ক্লাস নোটস",
      edition: "1st Edition",
      fileType: "PDF বান্ডেল",
      previewPages: 0,
      description: "English Hujur Academy-এর ফেসবুক ও ইউটিউব ক্লাসগুলোর সকল PDF একত্রে।",
      price: 10,
      coverUrl: "/images/pdf-tablet.jpg",
      storageKey: "private-pdfs/social-bundle.pdf",
      isPublished: true,
    },
    {
      slug: "english-for-digital-marketers",
      title: "English For Digital Marketers",
      category: "পেশাগত ইংরেজি",
      edition: "1st Edition",
      fileType: "PDF [ধরন যাচাইযোগ্য]",
      previewPages: 0,
      description: "ডিজিটাল মার্কেটিং ও ক্লায়েন্ট যোগাযোগে প্রয়োজনীয় ব্যবহারিক ইংরেজি।",
      price: 99,
      coverUrl: "/images/coaching-visual.jpg",
      storageKey: "private-pdfs/english-for-digital-marketers.pdf",
      isPublished: true,
    },
  ];

  for (const p of pdfs) {
    await prisma.pdfProduct.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }

  // Free Resource Templates
  const freeItems = [
    {
      slug: "daily-vocabulary-list-template",
      title: "দৈনন্দিন ভোকাবুলারি তালিকা (টেমপ্লেট)",
      category: "ভোকাবুলারি",
      format: "PDF",
      description: "প্রাথমিক পর্যায়ে বহুল ব্যবহৃত শব্দ ও বাংলা অর্থ — অ্যাডমিন প্যানেল থেকে মূল ফাইল যুক্ত করুন।",
      isPublished: true,
    },
    {
      slug: "phonics-letter-sounds-template",
      title: "ফনিক্স ও অক্ষরের সাউন্ড গাইড (টেমপ্লেট)",
      category: "রিডিং প্র্যাকটিস",
      format: "PDF",
      description: "২৬টি বর্ণের মৌলিক ধ্বনি ও সাউন্ড ব্লেন্ডিং অনুশীলনের প্রাথমিক শিট।",
      isPublished: true,
    },
  ];

  for (const f of freeItems) {
    await prisma.freeResource.upsert({
      where: { slug: f.slug },
      update: f,
      create: f,
    });
  }

  // Demo Accounts (Password must be changed before production!)
  const demoPass = await bcrypt.hash("ChangeMe123!", 10);
  await prisma.user.upsert({
    where: { email: "student@example.com" },
    update: {},
    create: {
      name: "ডেমো শিক্ষার্থী",
      email: "student@example.com",
      phone: "01700000000",
      passwordHash: demoPass,
      role: "STUDENT",
      isVerified: true,
    },
  });

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
