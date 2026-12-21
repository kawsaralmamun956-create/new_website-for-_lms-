    // =========================================================================
    // GROUNDED DATA (Directly from https://englishhujuracademy.com/)
    // =========================================================================
    const ASSETS = {
      hero: "/assets/img_df177d2457.jpg",
      coaching: "/assets/img_2e010143ed.jpg",
      pdf: "/assets/img_8a528cc9a7.jpg"
    };

    // Catalog data (courses, paid PDFs, free resources, FAQs, phonics steps, books)
    // is stored in the database and loaded from /api/catalog at startup.
    let COURSES = [];
    let PAID_PDFS = [];
    let BOOKS_HARDCOPY = [];
    let FREE_RESOURCES = [];
    let PHONICS_STEPS = [];
    let FAQS = [];

    // =========================================================================
    // STATE (In-Memory + Safe localStorage wrapper)
    // =========================================================================
    const state = {
      route: 'home',
      legalTab: 'privacy',
      courseCategory: 'সব',
      pdfCategory: 'সব',
      freeCategory: 'সব',
      studentTab: 'overview',
      adminTab: 'overview',
      cart: [],
      orders: [],
      user: null, // { name, email, phone, enrolled: ['c-spoken-11'], purchasedPdfs: ['pdf-30day'], homeworkSubmitted: false }
      couponCode: '',
      couponDiscount: 0,
      lastOrder: null,
      openFaq: 0
    };

    try {
      const savedCart = localStorage.getItem('eha_cart_v1');
      if (savedCart) state.cart = JSON.parse(savedCart);
    } catch (e) {}


    // =========================================================================
    // ADMIN-SYNCED SITE CONFIGURATION (Logo, Notice Bar, Font, Editable Pages)
    // =========================================================================
    const DEFAULT_SITE_CONFIG = {
      brandName: 'English Hujur Academy',
      missionVideoUrl: '',
      homeHeroVideoUrl: '',
      stats: {
        students: '৩,২৮৬',
        studentsLabel: 'সফল শিক্ষার্থী',
        batches: '৫০+',
        batchesLabel: 'রানিং ব্যাচ',
        rating: '৪.৯/৫',
        ratingLabel: 'শিক্ষার্থী রেটিং'
      },
      vipVideoUrl: '',
      vipTitle: 'ইংরেজি শিখুন সরাসরি ব্যক্তিগত শিক্ষকের তত্ত্বাবধানে',
      vipSubtitle: 'ঘরে বসে আপনার সুবিধামতো সময়ে লাইভ ক্লাস: Spoken English, Reading, Pronunciation ও Real-Life Conversation।',
      logoUrl: '',
      fontFamily: 'Noto Serif Bengali',
      offerBar: {
        enabled: true,
        badge: 'সীমিত অফার',
        text: 'নতুন ব্যাচে ভর্তি চলছে! বিশেষ ছাড় শেষ হতে বাকি:',
        hoursLeft: 24,
        ctaText: 'এখনই ভর্তি হোন'
      },
      announcement: {
        enabled: true,
        badge: 'বিজ্ঞপ্তি',
        text: 'নতুন ব্যাচে ভর্তি চলছে! ইংরেজিতে আত্মবিশ্বাসের সাথে কথা বলতে আজই যুক্ত হোন',
        whatsapp: '0194 77 88 556'
      },
      pages: {
        home: {
          title: 'ইংরেজি শেখার ভয় দূর করে আত্মবিশ্বাসের সাথে এগিয়ে চলুন',
          subtitle: 'সহজ বাংলায় Live Spoken, Reading, ১-টু-১ কোচিং ও রেকর্ডেড কোর্স — এক প্ল্যাটফর্মে।'
        },
        courses: {
          title: 'আমাদের সকল কোর্স',
          subtitle: 'এই পেজে শুধুমাত্র কোর্স প্রদর্শিত হচ্ছে — লাইভ ও রেকর্ডেড কোর্স আলাদাভাবে চিহ্নিত।'
        },
        books: {
          title: 'English Hujur Academy-এর মুদ্রিত বই (Hard Copy)',
          subtitle: 'বইয়ের পূর্ণাঙ্গ বিবরণ, সূচিপত্র, ডেলিভারি চার্জ ও অর্ডার ফর্ম এখান থেকেই ল্যান্ডিং পেজ হিসেবে পরিচালিত হবে।'
        },
        pdf: {
          title: 'পেইড পিডিএফ স্টোর (Paid PDFs)',
          subtitle: 'এই পেজে শুধুমাত্র পেইড ডিজিটাল PDF পণ্য রয়েছে। কেনা PDF আপনার ড্যাশবোর্ডে নিরাপদ অ্যাক্সেসে সংরক্ষিত থাকবে।'
        },
        freeResources: {
          title: 'ফ্রি লার্নিং রিসোর্স',
          subtitle: 'এই পেজে শুধুমাত্র বিনামূল্যে ব্যবহারযোগ্য উপকরণ থাকবে — কোনো পেইড পণ্য বা বই দেখানো হবে না।'
        }
      },
      bookLanding: {
        badge: 'প্রি-অর্ডার চলছে • ফ্রি ডেলিভারি',
        author: 'Hafez Kawsar (কাওসার আল মামুন)',
        pages: 'ভিডিও কোর্সসহ পূর্ণাঙ্গ গাইড',
        language: 'বাংলা ও ইংরেজি',
        binding: 'হার্ডকভার',
        title: 'SPOKEN ENGLISH — ফুল ভিডিও কোর্স',
        subtitle: 'ইংরেজি বুঝি, কিন্তু বলতে গেলে আটকে যাই — কীভাবে শুরু করব? এই বইয়ে সহজ বাংলা ব্যাখ্যা ও উদাহরণের মাধ্যমে শিখবেন কীভাবে ইংরেজি বাক্য তৈরি করবেন এবং দৈনন্দিন কথাবার্তায় সেগুলো ব্যবহার করবেন।',
        price: 500,
        oldPrice: 0,
        dhakaDelivery: 0,
        outsideDelivery: 0,
        ctaText: 'প্রি-অর্ডার করুন (ফ্রি ডেলিভারি)',
        coverImage: '/assets/img_332e800238.jpg',
        highlights: [
          'নিজের পরিচয় দিতে ও কথা বলতে',
          'সহজ বাক্য তৈরি করতে ও প্রশ্ন করতে',
          'দরকারি শব্দ ব্যবহার করতে',
          'উচ্চারণ ও কথা বলার অনুশীলন করতে',
          'প্রতিটি লেকচারের সঙ্গে ভিডিও ক্লাস — ভিডিও দেখে শিখুন, তারপর নিজের মতো করে বাক্য বানিয়ে বলুন'
        ],
        chapters: [
          'অধ্যায় ১ — একদম শূন্য থেকে ইংরেজি: নিজের পরিচয় ও দৈনন্দিন কথা',
          'অধ্যায় ২ — সহজ বাক্য তৈরি ও প্রশ্ন করার কৌশল',
          'অধ্যায় ৩ — দরকারি শব্দভাণ্ডার ও বাস্তব ব্যবহার',
          'অধ্যায় ৪ — উচ্চারণ ও সাবলীল কথা বলার অনুশীলন (ভিডিও ক্লাসসহ)'
        ]
      }
    };

    function getSiteConfig() {
      try {
        const saved = JSON.parse(localStorage.getItem('eha_site_config') || 'null');
        if (!saved) return DEFAULT_SITE_CONFIG;
        return {
          ...DEFAULT_SITE_CONFIG,
          ...saved,
          announcement: { ...DEFAULT_SITE_CONFIG.announcement, ...(saved.announcement || {}) },
          pages: {
            home: { ...DEFAULT_SITE_CONFIG.pages.home, ...(saved.pages?.home || {}) },
            courses: { ...DEFAULT_SITE_CONFIG.pages.courses, ...(saved.pages?.courses || {}) },
            books: { ...DEFAULT_SITE_CONFIG.pages.books, ...(saved.pages?.books || {}) },
            pdf: { ...DEFAULT_SITE_CONFIG.pages.pdf, ...(saved.pages?.pdf || {}) },
            freeResources: { ...DEFAULT_SITE_CONFIG.pages.freeResources, ...(saved.pages?.freeResources || {}) }
          },
          bookLanding: { ...DEFAULT_SITE_CONFIG.bookLanding, ...(saved.bookLanding || {}) }
        };
      } catch (e) {
        return DEFAULT_SITE_CONFIG;
      }
    }

    function applySiteConfig() {
      const cfg = getSiteConfig();
      // Font
      const fName = cfg.fontFamily || 'Noto Serif Bengali';
      document.documentElement.style.setProperty('--eha-font', "'Times New Roman', 'Tinos', Times, 'Noto Serif Bengali', serif");
      const fl = document.getElementById('footer-font-label');
      if (fl) fl.textContent = fName;

      // Brand name & logo
      const bn = document.getElementById('site-brand-name');
      if (bn && cfg.brandName) bn.textContent = cfg.brandName;
      ['site-logo-box', 'footer-logo-box'].forEach(id => {
        const box = document.getElementById(id);
        if (!box) return;
        if (cfg.logoUrl) {
          box.innerHTML = `<img src="${cfg.logoUrl}" alt="${cfg.brandName}" class="w-full h-full object-contain p-1" />`;
        } else {
          box.innerHTML = `<i data-lucide="graduation-cap" class="w-6 h-6 text-brand-blue"></i>`;
        }
      });

      // Live Offer Countdown Timer Bar (Admin-synced)
      const oBar = document.getElementById('offer-countdown-bar');
      const ob = cfg.offerBar || DEFAULT_SITE_CONFIG.offerBar;
      if (oBar) {
        oBar.style.display = ob.enabled === false ? 'none' : 'block';
        const tEl = document.getElementById('offer-bar-text');
        const cEl = document.getElementById('offer-bar-cta');
        if (tEl) tEl.textContent = ob.text || 'নতুন ব্যাচে ভর্তি চলছে! বিশেষ ছাড় শেষ হতে বাকি:';
        if (cEl) cEl.textContent = ob.ctaText || 'এখনই ভর্তি হোন';
        const badgeSpan = oBar.querySelector('.bg-brand-red');
        if (badgeSpan && ob.badge) badgeSpan.textContent = ob.badge;
      }
      if (!window.__ehaOfferEnd || window.__ehaOfferHours !== Number(ob.hoursLeft || 24)) {
        window.__ehaOfferHours = Number(ob.hoursLeft || 24);
        window.__ehaOfferEnd = Date.now() + window.__ehaOfferHours * 3600 * 1000;
      }
    }

    function updateOfferCountdown() {
      const end = window.__ehaOfferEnd || (Date.now() + 24 * 3600 * 1000);
      const diff = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const h = String(Math.floor(diff / 3600)).padStart(2, '0');
      const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
      const s = String(diff % 60).padStart(2, '0');
      const he = document.getElementById('cd-hrs');
      const me = document.getElementById('cd-min');
      const se = document.getElementById('cd-sec');
      if (he) he.textContent = h;
      if (me) me.textContent = m;
      if (se) se.textContent = s;
    }
    setInterval(updateOfferCountdown, 1000);

    // Interactive Multi-Page Sample Reader Modal (for Books & PDFs)
    window.__samplePages = [];
    window.__sampleIdx = 0;
    window.__sampleTitle = '';

    function openSampleReader(title, pages) {
      window.__sampleTitle = title;
      window.__samplePages = pages;
      window.__sampleIdx = 0;
      renderSampleReader();
    }

    function renderSampleReader() {
      const total = window.__samplePages.length;
      const idx = window.__sampleIdx;
      const pageContent = window.__samplePages[idx] || '';
      openModal(`
        <div class="space-y-4">
          <div class="flex items-center justify-between gap-2 border-b border-brand-border pb-3">
            <div>
              <span class="text-[11px] font-bold text-brand-blue uppercase">নমুনা পৃষ্ঠা রিডার</span>
              <h3 class="text-lg font-bold text-black">${window.__sampleTitle}</h3>
            </div>
            <span class="px-3 py-1 rounded-full bg-blue-50 text-brand-blue text-xs font-bold">পৃষ্ঠা ${idx + 1} / ${total}</span>
          </div>
          <div class="bg-[#FBFDFB] border-2 border-brand-border rounded-2xl p-6 min-h-[260px] shadow-inner space-y-3 text-black leading-relaxed text-sm sm:text-base">
            ${pageContent}
          </div>
          <div class="flex items-center justify-between gap-2 pt-2">
            <button type="button" ${idx === 0 ? 'disabled' : ''} onclick="window.__sampleIdx=Math.max(0,window.__sampleIdx-1); renderSampleReader();" class="px-4 py-2 rounded-xl text-xs font-bold btn-secondary disabled:opacity-40">← আগের পৃষ্ঠা</button>
            <button type="button" onclick="closeModal(); navigate('checkout');" class="px-5 py-2 rounded-xl text-xs font-bold btn-primary">সম্পূর্ণ সংস্করণ অর্ডার করুন</button>
            <button type="button" ${idx === total - 1 ? 'disabled' : ''} onclick="window.__sampleIdx=Math.min(${total - 1},window.__sampleIdx+1); renderSampleReader();" class="px-4 py-2 rounded-xl text-xs font-bold btn-secondary disabled:opacity-40">পরের পৃষ্ঠা →</button>
          </div>
        </div>
      `);
    }

    function isRecordedCourse(c) {
      return (c.category && c.category.includes('রেকর্ডেড')) || (c.type && c.type.includes('রেকর্ডেড')) || (c.name && c.name.toLowerCase().includes('recorded'));
    }

    function renderStarRating(reviewsText) {
      const hasNumeric = /[০-৯0-9]+/.test(reviewsText || '') && (reviewsText || '').includes('রিভিউ');
      const stars = Array.from({ length: 5 }, (_, i) =>
        `<span class="${hasNumeric ? 'text-amber-500' : 'text-amber-400/70'} text-sm leading-none">★</span>`
      ).join('');
      return `<div class="inline-flex items-center gap-1.5 text-xs">
        <span class="inline-flex tracking-tight" aria-label="রেটিং">${stars}</span>
        <span class="text-black font-bold">${reviewsText || '০টি রিভিউ'}</span>
      </div>`;
    }


    // =========================================================================
    // CLEAN DISTRACTION-FREE VIDEO PLAYER (Click-to-play, Clean Controls)
    // =========================================================================
    function extractYouTubeId(url) {
      if (!url) return '';
      const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
      return m ? m[1] : '';
    }

    function renderCleanVideoCard(playerId, videoUrl, posterImg, labelText) {
      const ytId = extractYouTubeId(videoUrl);
      return `
        <div id="${playerId}-wrap" class="relative rounded-3xl overflow-hidden bg-slate-900 shadow-2xl border-4 border-white aspect-video group">
          <div id="${playerId}-stage" class="w-full h-full relative">
            <img src="${posterImg}" alt="${labelText}" class="w-full h-full object-cover opacity-90 group-hover:scale-[1.02] transition duration-500" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-900/20 to-transparent"></div>
            <button type="button" onclick="playCleanVideo('${playerId}', '${ytId}', '${labelText}')" aria-label="ভিডিও চালু করুন"
              class="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-brand-blue hover:bg-blue-500 force-white shadow-2xl flex items-center justify-center transition transform hover:scale-105 ring-4 ring-white/40">
              <i data-lucide="play" class="w-8 h-8 fill-white ml-1"></i>
            </button>
            <div class="clean-player-bar absolute inset-x-0 bottom-0 px-4 py-3 flex items-center justify-between gap-3 force-white">
              <div class="flex items-center gap-2.5">
                <button type="button" onclick="playCleanVideo('${playerId}', '${ytId}', '${labelText}')" class="hover:text-blue-300 transition"><i data-lucide="play" class="w-4 h-4 fill-white"></i></button>
                <span class="text-[11px] font-semibold opacity-90 border border-white/40 rounded-full px-1.5 py-0.5">-10</span>
                <span class="text-[11px] font-semibold opacity-90 border border-white/40 rounded-full px-1.5 py-0.5">+10</span>
              </div>
              <div class="flex-1 h-1 bg-white/30 rounded-full overflow-hidden hidden sm:block">
                <div class="w-1/4 h-full bg-brand-blue rounded-full"></div>
              </div>
              <div class="flex items-center gap-2.5 text-xs opacity-90">
                <i data-lucide="volume-2" class="w-4 h-4"></i>
                <i data-lucide="maximize" class="w-4 h-4"></i>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function playCleanVideo(playerId, ytId, labelText) {
      const stage = document.getElementById(playerId + '-stage');
      if (!stage) return;
      if (ytId) {
        stage.innerHTML = `
          <iframe src="https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1"
            title="${labelText}" class="w-full h-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      } else {
        stage.innerHTML = `
          <div class="w-full h-full bg-gradient-to-br from-slate-900 via-[#12377A] to-slate-900 flex flex-col items-center justify-center p-6 text-center force-white gap-3">
            <div class="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center"><i data-lucide="video" class="w-7 h-7"></i></div>
            <p class="text-base sm:text-lg font-bold">${labelText}</p>
            <p class="text-xs text-blue-100 max-w-sm">অ্যাডমিন প্যানেলের <strong>সাইট সেটিংস</strong> থেকে এই ভিডিওর YouTube বা এমবেডেড লিংক যুক্ত করলেই এখানে ক্লিন প্লেব্যাক চালু হবে।</p>
          </div>`;
        if (window.lucide) lucide.createIcons();
      }
    }

    function toggleVipFaq(idx) {
      const el = document.getElementById('vip-faq-' + idx);
      if (el) el.classList.toggle('hidden');
    }

    window.vipDays = '৩ দিন';
    window.vipMedium = 'বাংলাদেশ';
    window.bookQty = 1;
    window.bookPayment = 'cod';

    function saveCart() {
      try { localStorage.setItem('eha_cart_v1', JSON.stringify(state.cart)); } catch (e) {}
      updateHeader();
    }

    function formatBDT(num) {
      return '৳' + Number(num || 0).toLocaleString('bn-BD');
    }

    // =========================================================================
    // TOAST & MODAL HELPERS (No alert/confirm/prompt)
    // =========================================================================
    function showToast(message, type = 'info') {
      const root = document.getElementById('toast-root');
      if (!root) return;
      const el = document.createElement('div');
      const colors = {
        success: 'border-emerald-500/50 bg-[#0D231C]/95 text-emerald-100',
        error: 'border-brand-red/60 bg-[#2A1215]/95 text-red-100',
        info: 'border-brand-blue/60 bg-[#101D36]/95 text-blue-100'
      };
      el.className = `pointer-events-auto px-4 py-3 rounded-xl border shadow-2xl backdrop-blur-md text-sm flex items-center gap-2.5 fade-in ${colors[type] || colors.info}`;
      el.innerHTML = `<i data-lucide="${type === 'success' ? 'check-circle-2' : type === 'error' ? 'alert-circle' : 'info'}" class="w-4 h-4 shrink-0"></i><span>${message}</span>`;
      root.appendChild(el);
      if (window.lucide) lucide.createIcons();
      setTimeout(() => { el.remove(); }, 3400);
    }

    function openModal(html) {
      const modal = document.getElementById('modal-root');
      const content = document.getElementById('modal-content');
      content.innerHTML = `
        <button type="button" onclick="closeModal()" class="absolute top-4 right-4 w-9 h-9 rounded-lg btn-secondary flex items-center justify-center" aria-label="বন্ধ করুন">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
        ${html}
      `;
      modal.classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }

    function closeModal() {
      document.getElementById('modal-root').classList.add('hidden');
    }

    document.getElementById('modal-root').addEventListener('click', (e) => {
      if (e.target.id === 'modal-root') closeModal();
    });

    // =========================================================================
    // NAVIGATION & HEADER UPDATE
    // =========================================================================
    function toggleMobileMenu(force) {
      const menu = document.getElementById('mobile-menu');
      if (typeof force === 'boolean') {
        menu.classList.toggle('hidden', !force);
      } else {
        menu.classList.toggle('hidden');
      }
    }

    function navigate(route, param) {
      state.route = route;
      if (route === 'legal' && param) state.legalTab = param;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      updateHeader();
      render();
    }

    function updateHeader() {
      const navBtns = document.querySelectorAll('.nav-btn');
      navBtns.forEach(btn => {
        const key = btn.getAttribute('data-nav');
        const isActive = key === state.route || (key === 'courses' && ['coaching', 'reading', 'speaking-club'].includes(state.route));
        btn.classList.toggle('nav-active', isActive);
      });

      const cartCount = state.cart.reduce((s, item) => s + (item.qty || 1), 0);
      const badge = document.getElementById('cart-badge');
      if (badge) {
        badge.textContent = cartCount;
        badge.classList.toggle('hidden', cartCount === 0);
      }

      const authHeader = document.getElementById('auth-header-actions');
      const authMobile = document.getElementById('auth-mobile-actions');
      if (state.user) {
        const desktopHtml = `
          <button type="button" onclick="navigate('student')" class="px-3.5 py-2 rounded-xl text-sm font-medium btn-primary flex items-center gap-1.5 whitespace-nowrap">
            <i data-lucide="layout-dashboard" class="w-4 h-4"></i> ড্যাশবোর্ড
          </button>
          <button type="button" onclick="logoutUser()" class="px-3 py-2 rounded-xl text-sm font-medium btn-secondary whitespace-nowrap">লগআউট</button>
        `;
        const mobileHtml = `
          <button type="button" onclick="navigate('student'); toggleMobileMenu(false)" class="w-full py-2.5 rounded-xl text-sm font-medium btn-primary">স্টুডেন্ট ড্যাশবোর্ড</button>
          <button type="button" onclick="logoutUser(); toggleMobileMenu(false)" class="w-full py-2.5 rounded-xl text-sm font-medium btn-secondary">লগআউট</button>
        `;
        if (authHeader) authHeader.innerHTML = desktopHtml;
        if (authMobile) authMobile.innerHTML = mobileHtml;
      } else {
        const desktopHtml = `
          <button type="button" onclick="openAuthModal('login')" class="px-3.5 py-2 rounded-xl text-sm font-medium btn-secondary whitespace-nowrap">লগইন</button>
          <button type="button" onclick="openAuthModal('register')" class="px-3.5 py-2 rounded-xl text-sm font-medium btn-primary whitespace-nowrap">অ্যাকাউন্ট তৈরি</button>
        `;
        const mobileHtml = `
          <button type="button" onclick="openAuthModal('login'); toggleMobileMenu(false)" class="w-full py-2.5 rounded-xl text-sm font-medium btn-secondary">লগইন করুন</button>
          <button type="button" onclick="openAuthModal('register'); toggleMobileMenu(false)" class="w-full py-2.5 rounded-xl text-sm font-medium btn-primary">অ্যাকাউন্ট তৈরি করুন</button>
        `;
        if (authHeader) authHeader.innerHTML = desktopHtml;
        if (authMobile) authMobile.innerHTML = mobileHtml;
      }
      document.querySelectorAll('.bnav-btn').forEach(b => {
        const k = b.getAttribute('data-bnav');
        const active = k === state.route || (k === 'courses' && ['coaching','reading','speaking-club'].includes(state.route));
        b.classList.toggle('text-blue-300', active);
        b.classList.toggle('bg-brand-blue/20', active);
        b.classList.toggle('text-brand-muted', !active);
      });
      const lbl = document.getElementById('bnav-profile-label');
      if (lbl) lbl.textContent = state.user ? 'প্রোফাইল' : 'লগইন';
      if (window.lucide) lucide.createIcons();
    }

    // =========================================================================
    // CART LOGIC
    // =========================================================================
    function addToCart(type, id) {
      let item = null;
      if (type === 'course') {
        const c = COURSES.find(x => x.id === id);
        if (!c) return;
        item = { id: c.id, type: 'course', typeLabel: 'কোর্স', name: c.name, price: c.price, qty: 1, image: c.image };
      } else if (type === 'pdf') {
        const p = PAID_PDFS.find(x => x.id === id);
        if (!p) return;
        item = { id: p.id, type: 'pdf', typeLabel: 'ডিজিটাল PDF', name: p.name, price: p.price, qty: 1, image: p.image };
      }
      if (!item) return;
      const existing = state.cart.find(x => x.id === item.id);
      if (existing) {
        showToast('পণ্যটি আগেই আপনার কার্টে যোগ করা আছে।', 'info');
      } else {
        state.cart.push(item);
        saveCart();
        showToast(`"${item.name}" কার্টে যোগ করা হয়েছে।`, 'success');
      }
    }

    function removeFromCart(id) {
      state.cart = state.cart.filter(x => x.id !== id);
      saveCart();
      render();
      showToast('পণ্যটি কার্ট থেকে সরানো হয়েছে।', 'info');
    }

    function applyCoupon() {
      const inp = document.getElementById('coupon-input');
      const code = (inp ? inp.value.trim().toUpperCase() : '');
      if (code === 'HUJUR10') {
        state.couponCode = code;
        state.couponDiscount = 10;
        showToast('কুপন কোড সফলভাবে প্রয়োগ হয়েছে (১০% ছাড়)!', 'success');
      } else {
        state.couponCode = '';
        state.couponDiscount = 0;
        showToast('কুপন কোডটি সঠিক নয়। (ডেমো কুপন: HUJUR10)', 'error');
      }
      render();
    }

    // =========================================================================
    // AUTH MODALS
    // =========================================================================
    function openAuthModal(mode = 'login') {
      if (mode === 'login') {
        openModal(`
          <div class="space-y-5">
            <div class="text-center space-y-1">
              <div class="w-12 h-12 rounded-xl icon-gloss flex items-center justify-center mx-auto mb-3"><i data-lucide="log-in" class="w-6 h-6 text-blue-300"></i></div>
              <h2 class="text-2xl font-bold text-white">অ্যাকাউন্টে লগইন করুন</h2>
              <p class="text-sm text-brand-muted">আপনার কোর্স, ক্লাস ও কেনা পিডিএফ দেখতে লগইন করুন।</p>
            </div>
            <form onsubmit="handleLogin(event)" class="space-y-4">
              <div>
                <label class="block text-sm text-brand-light mb-1.5">ইমেইল বা মোবাইল নম্বর</label>
                <input id="login-id" type="text" required placeholder="01XXXXXXXXX অথবা email@example.com" class="w-full px-4 py-2.5 rounded-xl input-dark text-sm" value="student@englishhujur.demo" />
              </div>
              <div>
                <label class="block text-sm text-brand-light mb-1.5">পাসওয়ার্ড</label>
                <input id="login-pass" type="password" required placeholder="আপনার পাসওয়ার্ড লিখুন" class="w-full px-4 py-2.5 rounded-xl input-dark text-sm" value="12345678" />
              </div>
              <div class="flex items-center justify-between text-xs">
                <label class="flex items-center gap-2 text-brand-muted cursor-pointer"><input type="checkbox" checked class="accent-blue-500" /> আমাকে মনে রাখুন</label>
                <button type="button" onclick="openAuthModal('forgot')" class="text-blue-400 hover:underline">পাসওয়ার্ড ভুলে গেছেন?</button>
              </div>
              <button type="submit" class="w-full py-3 rounded-xl font-semibold btn-primary">লগইন করুন</button>
            </form>
            <p class="text-center text-sm text-brand-muted">নতুন শিক্ষার্থী? <button type="button" onclick="openAuthModal('register')" class="text-blue-400 font-medium hover:underline">নতুন অ্যাকাউন্ট তৈরি করুন</button></p>
          </div>
        `);
      } else if (mode === 'register') {
        openModal(`
          <div class="space-y-5">
            <div class="text-center space-y-1">
              <div class="w-12 h-12 rounded-xl icon-gloss flex items-center justify-center mx-auto mb-3"><i data-lucide="user-plus" class="w-6 h-6 text-blue-300"></i></div>
              <h2 class="text-2xl font-bold text-white">নতুন শিক্ষার্থী অ্যাকাউন্ট তৈরি করুন</h2>
              <p class="text-sm text-brand-muted">কয়েক সেকেন্ডেই যুক্ত হোন English Hujur Academy-তে।</p>
            </div>
            <form onsubmit="handleRegister(event)" class="space-y-3.5">
              <div><label class="block text-sm mb-1">পূর্ণ নাম</label><input id="reg-name" required placeholder="আপনার পুরো নাম লিখুন" class="w-full px-4 py-2.5 rounded-xl input-dark text-sm" /></div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div><label class="block text-sm mb-1">মোবাইল নম্বর</label><input id="reg-phone" required placeholder="01XXXXXXXXX" class="w-full px-4 py-2.5 rounded-xl input-dark text-sm" /></div>
                <div><label class="block text-sm mb-1">ইমেইল ঠিকানা</label><input id="reg-email" type="email" required placeholder="email@example.com" class="w-full px-4 py-2.5 rounded-xl input-dark text-sm" /></div>
              </div>
              <div><label class="block text-sm mb-1">পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)</label><input id="reg-pass" type="password" minlength="8" required placeholder="শক্তিশালী পাসওয়ার্ড দিন" class="w-full px-4 py-2.5 rounded-xl input-dark text-sm" /></div>
              <label class="flex items-start gap-2 text-xs text-brand-muted cursor-pointer"><input type="checkbox" required class="mt-0.5 accent-blue-500" /> আমি English Hujur Academy-এর শর্তাবলী ও গোপনীয়তা নীতিতে সম্মত।</label>
              <button type="submit" class="w-full py-3 rounded-xl font-semibold btn-primary">অ্যাকাউন্ট তৈরি করুন</button>
            </form>
            <p class="text-center text-sm text-brand-muted">আগেই অ্যাকাউন্ট আছে? <button type="button" onclick="openAuthModal('login')" class="text-blue-400 font-medium hover:underline">লগইন করুন</button></p>
          </div>
        `);
      } else {
        openModal(`
          <div class="space-y-5">
            <div class="text-center space-y-1">
              <div class="w-12 h-12 rounded-xl icon-gloss flex items-center justify-center mx-auto mb-3"><i data-lucide="key-round" class="w-6 h-6 text-blue-300"></i></div>
              <h2 class="text-2xl font-bold text-white">পাসওয়ার্ড পুনরুদ্ধার</h2>
              <p class="text-sm text-brand-muted">নিবন্ধিত ইমেইল বা মোবাইল নম্বর দিন; আমরা রিসেট নির্দেশনা পাঠাব।</p>
            </div>
            <form onsubmit="event.preventDefault(); closeModal(); showToast('পাসওয়ার্ড রিসেটের নির্দেশনা পাঠানো হয়েছে (ডেমো)।', 'success');" class="space-y-4">
              <input required placeholder="ইমেইল বা মোবাইল নম্বর" class="w-full px-4 py-2.5 rounded-xl input-dark text-sm" />
              <button type="submit" class="w-full py-3 rounded-xl font-semibold btn-primary">ওটিপি / রিসেট লিংক পাঠান</button>
            </form>
            <p class="text-center text-sm"><button type="button" onclick="openAuthModal('login')" class="text-blue-400 hover:underline">লগইনে ফিরে যান</button></p>
          </div>
        `);
      }
    }

        async function handleLogin(e) {
      e.preventDefault();
      const identifier = document.getElementById('login-id').value.trim();
      const password = document.getElementById('login-pass').value;
      try {
        const data = await api('/api/auth/login', { method: 'POST', body: { identifier, password } });
        state.user = data.user;
        closeModal();
        showToast('সফলভাবে লগইন হয়েছে। ড্যাশবোর্ডে নিয়ে যাওয়া হচ্ছে...', 'success');
        navigate('student');
      } catch (err) {
        showToast(err.message, 'error');
      }
    }

        async function handleRegister(e) {
      e.preventDefault();
      try {
        const data = await api('/api/auth/register', {
          method: 'POST',
          body: {
            name: document.getElementById('reg-name').value.trim(),
            phone: document.getElementById('reg-phone').value.trim(),
            email: document.getElementById('reg-email').value.trim(),
            password: document.getElementById('reg-pass').value
          }
        });
        state.user = data.user;
        closeModal();
        showToast('অভিনন্দন! আপনার অ্যাকাউন্ট তৈরি হয়েছে।', 'success');
        navigate('student');
      } catch (err) {
        showToast(err.message, 'error');
      }
    }

        async function logoutUser() {
      try { await api('/api/auth/logout', { method: 'POST' }); } catch (e) {}
      state.user = null;
      showToast('আপনি সফলভাবে লগআউট করেছেন।', 'info');
      navigate('home');
    }

    // =========================================================================
    // DETAIL MODALS
    // =========================================================================
    function toggleCourseMod(idx) {
      const body = document.getElementById('cmod-body-' + idx);
      const chev = document.getElementById('cmod-chev-' + idx);
      if (!body) return;
      const isHidden = body.classList.toggle('hidden');
      if (chev) chev.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
    }

    function toggleCourseCoupon() {
      const box = document.getElementById('course-coupon-box');
      if (box) box.classList.toggle('hidden');
    }

    function openCourseDetail(id) {
      const c = COURSES.find(x => x.id === id);
      if (!c) return;
      state.selectedCourseId = id;
      state.route = 'course-detail';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      updateHeader();
      render();
    }

    function viewCourseDetail() {
      const c = COURSES.find(x => x.id === state.selectedCourseId) || COURSES[0];
      if (!c) return viewCourses();
      const rec = isRecordedCourse(c);
      const ctaText = rec ? 'কোর্সটি কিনুন' : 'ভর্তি হোন';
      const savings = c.oldPrice && c.oldPrice > c.price ? c.oldPrice - c.price : 0;
      const savePct = savings && c.oldPrice ? Math.round((savings / c.oldPrice) * 100) : 0;
      const cfg = getSiteConfig();
      const waRaw = (cfg.contact?.whatsapp || '01627-726956').replace(/[^0-9]/g, '');
      const waLink = 'https://wa.me/' + (waRaw.startsWith('88') ? waRaw : '88' + waRaw);

      const modules = [
        {
          num: '১',
          title: 'মডিউল ১: মূল ভিত্তি ও শুরু করার সহজ পদ্ধতি (১ম ধাপ)',
          meta: 'প্রাথমিক ধারণা • ১টি ফ্রি ক্লাস',
          open: true,
          lessons: [
            { label: 'ক্লাস ১.১', title: 'কোর্স পরিচিতি ও শেখার সঠিক রোডম্যাপ', free: true },
            { label: 'ক্লাস ১.২', title: c.outcomes[0] || 'সহজভাবে ইংরেজির মূল ভিত্তি তৈরি', free: false },
            { label: 'ক্লাস ১.৩', title: 'দৈনন্দিন বাক্য গঠন ও প্রশ্ন করার অনুশীলন', free: false },
            { label: 'ক্লাস ১.৪', title: 'সঠিক উচ্চারণ ও আত্মবিশ্বাসের সাথে কথা বলা', free: false },
          ]
        },
        {
          num: '২',
          title: 'মডিউল ২: বাস্তব কথোপকথন ও প্র্যাকটিক্যাল চর্চা (২য় ধাপ)',
          meta: 'নিয়মিত প্র্যাকটিস ও হোমওয়ার্ক',
          open: false,
          lessons: [
            { label: 'ক্লাস ২.১', title: c.outcomes[1] || 'বাস্তব জীবনের পরিস্থিতিভিত্তিক কথোপকথন', free: false },
            { label: 'ক্লাস ২.২', title: 'দরকারি শব্দভাণ্ডার ও দ্রুত বাক্য তৈরি', free: false },
            { label: 'ক্লাস ২.৩', title: 'লিসেনিং ও স্পিকিং প্র্যাকটিস সেশন', free: false },
          ]
        },
        {
          num: '৩',
          title: 'মডিউল ৩: সাবলীলতা, রিভিশন ও চূড়ান্ত প্রস্তুতি (৩য় ধাপ)',
          meta: 'রিভিশন ও গাইডলাইন',
          open: false,
          lessons: [
            { label: 'ক্লাস ৩.১', title: c.outcomes[2] || 'আত্মবিশ্বাসের সাথে ইংরেজি বলার কৌশল', free: false },
            { label: 'ক্লাস ৩.২', title: 'সম্পূর্ণ রিভিশন, প্রশ্নোত্তর ও পরবর্তী নির্দেশনা', free: false },
          ]
        }
      ];

      return `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-28 sm:pt-8 sm:pb-24 fade-in">
          <!-- Back Breadcrumb -->
          <div class="mb-5">
            <button type="button" onclick="navigate('courses')" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-brand-border text-sm font-semibold text-slate-800 hover:border-brand-blue hover:text-brand-blue transition shadow-sm">
              <i data-lucide="arrow-left" class="w-4 h-4"></i>
              সকল কোর্স
            </button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            <!-- LEFT 2 COLUMNS -->
            <div class="lg:col-span-2 space-y-6">
              <!-- Intro / Banner Video Card -->
              <div class="rounded-3xl overflow-hidden bg-white border border-brand-border shadow-md p-2 sm:p-3">
                <div class="rounded-2xl overflow-hidden">
                  ${renderCleanVideoCard('course-detail-' + c.id, c.introVideoUrl || '', c.image, c.name + ' — কোর্স পরিচিতি')}
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1 text-xs sm:text-sm text-slate-700">
                  <div class="flex flex-wrap items-center gap-3">
                    ${renderStarRating(c.reviewsCount)}
                    <span class="inline-flex items-center gap-1.5 font-semibold text-slate-800"><i data-lucide="play-circle" class="w-4 h-4 text-brand-blue"></i>${c.classes}</span>
                    <span class="inline-flex items-center gap-1.5 font-semibold text-slate-800"><i data-lucide="clock" class="w-4 h-4 text-brand-blue"></i>${c.duration}</span>
                  </div>
                  <span class="px-3 py-1 rounded-full text-xs font-bold ${rec ? 'bg-indigo-100 text-indigo-800' : 'bg-blue-100 text-blue-800'}">${rec ? 'রেকর্ডেড কোর্স' : 'লাইভ / ভিআইপি কোর্স'}</span>
                </div>
              </div>

              <!-- Title & Full Description -->
              <div class="rounded-3xl bg-white border border-brand-border shadow-sm p-6 sm:p-8 space-y-4">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-3 py-1 rounded-full bg-blue-50 text-brand-blue border border-blue-200 text-xs font-bold">${c.category}</span>
                  ${c.discountBadge ? `<span class="px-3 py-1 rounded-full bg-red-50 text-brand-red border border-red-200 text-xs font-bold">${c.discountBadge}</span>` : ''}
                </div>
                <h1 class="text-2xl sm:text-4xl font-bold text-slate-900 leading-snug">${c.name}</h1>
                <p class="text-base text-slate-700 leading-relaxed">${c.shortDesc}</p>
                <div class="pt-3 border-t border-slate-100 space-y-2.5">
                  <h2 class="text-lg font-bold text-slate-900 flex items-center gap-2"><i data-lucide="check-circle-2" class="w-5 h-5 text-brand-blue"></i>এই কোর্সে যা শিখবেন</h2>
                  <ul class="space-y-2.5">
                    ${c.outcomes.map(o => `
                      <li class="flex items-start gap-2.5 text-sm sm:text-base text-slate-800">
                        <span class="mt-0.5 w-5 h-5 rounded-full bg-blue-50 border border-blue-200 text-brand-blue flex items-center justify-center shrink-0">
                          <i data-lucide="check" class="w-3.5 h-3.5"></i>
                        </span>
                        <span>${o}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>

              <!-- Instructor Card -->
              <div class="rounded-3xl bg-white border border-brand-border shadow-sm p-6 sm:p-8 space-y-4">
                <h2 class="text-xl sm:text-2xl font-bold text-slate-900">আপনার ইন্সট্রাক্টর</h2>
                <div class="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
                  <div class="w-20 h-20 rounded-full bg-gradient-to-br from-brand-blue to-blue-800 border-4 border-blue-100 flex items-center justify-center shrink-0 shadow-md">
                    <i data-lucide="graduation-cap" class="w-9 h-9 text-white"></i>
                  </div>
                  <div class="space-y-1.5">
                    <h3 class="text-lg sm:text-xl font-bold text-slate-900">কাওসার আল মামুন (Hafez Kawsar)</h3>
                    <div class="text-sm font-semibold text-brand-blue">প্রতিষ্ঠাতা ও পরিচালক, English Hujur Academy</div>
                    <p class="text-sm sm:text-base text-slate-700 leading-relaxed pt-1">
                      ইংরেজি শিক্ষক, হাফেজ ও One-to-One Personal English Coach। সহজ বাংলা ব্যাখ্যা, নিয়মিত Listening ও Speaking অনুশীলন এবং বাস্তব জীবনের উদাহরণের মাধ্যমে শিক্ষার্থীদের ইংরেজির ভয় দূর করতে সাহায্য করেন।
                    </p>
                  </div>
                </div>
              </div>

              <!-- Course Curriculum Accordion -->
              <div class="rounded-3xl bg-white border border-brand-border shadow-sm p-6 sm:p-8 space-y-5">
                <div class="space-y-3">
                  <h2 class="text-xl sm:text-2xl font-bold text-slate-900">কোর্স কারিকুলাম</h2>
                  <div class="flex flex-wrap gap-2 text-xs sm:text-sm font-semibold">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-brand-blue border border-blue-200"><i data-lucide="layers" class="w-3.5 h-3.5"></i>৩টি মডিউল</span>
                    <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-brand-blue border border-blue-200"><i data-lucide="play" class="w-3.5 h-3.5"></i>${c.classes}</span>
                    <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200"><i data-lucide="gift" class="w-3.5 h-3.5"></i>১টি ফ্রি ক্লাস</span>
                  </div>
                </div>

                <div class="space-y-3">
                  ${modules.map((m, idx) => `
                    <div class="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50/40">
                      <button type="button" onclick="toggleCourseMod(${idx})" class="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-white hover:bg-blue-50/40 transition">
                        <div class="flex items-center gap-3 sm:gap-4 min-w-0">
                          <div class="w-11 h-11 rounded-2xl bg-brand-blue force-white font-bold text-lg flex items-center justify-center shrink-0 shadow-sm">${m.num}</div>
                          <div class="min-w-0">
                            <div class="text-xs font-bold text-amber-700">মডিউল ${m.num}</div>
                            <div class="text-sm sm:text-base font-bold text-slate-900 leading-snug">${m.title}</div>
                            <div class="text-xs text-slate-600 mt-0.5">${m.meta}</div>
                          </div>
                        </div>
                        <span class="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center shrink-0">
                          <i id="cmod-chev-${idx}" data-lucide="chevron-down" class="w-4 h-4 text-slate-700 transition-transform" style="transform:${m.open ? 'rotate(180deg)' : 'rotate(0deg)'};"></i>
                        </span>
                      </button>
                      <div id="cmod-body-${idx}" class="${m.open ? '' : 'hidden'} course-mod-body border-t border-slate-200 bg-white divide-y divide-slate-100 px-4 sm:px-5">
                        ${m.lessons.map(l => `
                          <div class="py-3.5 flex items-center justify-between gap-3">
                            <div class="flex items-center gap-3 min-w-0">
                              <span class="w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${l.free ? 'bg-brand-blue force-white shadow-sm' : 'bg-slate-100 text-slate-500 border border-slate-200'}">
                                <i data-lucide="${l.free ? 'play' : 'lock'}" class="w-4 h-4"></i>
                              </span>
                              <div class="min-w-0">
                                <div class="text-[11px] font-semibold text-slate-500">${l.label}</div>
                                <div class="text-sm sm:text-[15px] font-semibold text-slate-900">${l.title}</div>
                              </div>
                            </div>
                            ${l.free ? `<button type="button" onclick="window.scrollTo({top:0, behavior:'smooth'})" class="px-3.5 py-1.5 rounded-full bg-brand-blue force-white text-xs font-bold whitespace-nowrap shadow-sm hover:brightness-110 transition">ফ্রি দেখুন</button>` : ''}
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- RIGHT STICKY SIDEBAR CARD -->
            <aside class="lg:col-span-1">
              <div class="lg:sticky lg:top-28 rounded-3xl bg-white border border-brand-border shadow-xl p-6 space-y-5">
                <div class="space-y-2">
                  <div class="text-xs font-bold text-slate-600">কোর্স ফি</div>
                  <div class="flex items-baseline gap-2.5 flex-wrap">
                    <span class="text-4xl font-bold text-brand-blue">${formatBDT(c.price)}</span>
                    ${c.oldPrice ? `<span class="text-lg text-slate-400 line-through">${formatBDT(c.oldPrice)}</span>` : ''}
                  </div>
                  ${savings > 0 ? `<div class="inline-block px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">আপনি বাঁচাচ্ছেন ${formatBDT(savings)} (${savePct}% ছাড়)</div>` : ''}
                </div>

                <button type="button" onclick="addToCart('course', '${c.id}')" class="w-full py-3.5 rounded-full font-bold text-base btn-primary shadow-lg">
                  ${ctaText}
                </button>

                <div class="text-center space-y-2">
                  <button type="button" onclick="toggleCourseCoupon()" class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline">
                    <i data-lucide="ticket" class="w-4 h-4"></i>কুপন কোড আছে? (ঐচ্ছিক)
                  </button>
                  <div id="course-coupon-box" class="hidden pt-1 flex gap-2">
                    <input type="text" placeholder="কুপন কোড লিখুন" class="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                    <button type="button" onclick="showToast('কুপন কোডটি চেকআউটে যাচাই করা হবে।', 'info')" class="px-3.5 py-2 rounded-xl bg-slate-900 force-white text-xs font-bold whitespace-nowrap">প্রয়োগ</button>
                  </div>
                  <p class="text-xs text-slate-600">বিকাশ, নগদ, রকেট বা কার্ড দিয়ে নিরাপদে পেমেন্ট করুন।</p>
                </div>

                <ul class="pt-4 border-t border-slate-100 space-y-2.5 text-sm text-slate-800">
                  <li class="flex items-center gap-2.5"><i data-lucide="check" class="w-4 h-4 text-emerald-600 shrink-0"></i><span>নিজের সময়ে, নিজের গতিতে শিখুন</span></li>
                  <li class="flex items-center gap-2.5"><i data-lucide="check" class="w-4 h-4 text-emerald-600 shrink-0"></i><span>${rec ? 'যখন খুশি বারবার দেখুন (আজীবন অ্যাক্সেস)' : 'লাইভ ক্লাস ও রেকর্ডিং সুবিধা'}</span></li>
                  <li class="flex items-center gap-2.5"><i data-lucide="check" class="w-4 h-4 text-emerald-600 shrink-0"></i><span>অভিজ্ঞ শিক্ষকের সরাসরি তত্ত্বাবধানে</span></li>
                </ul>

                <div class="rounded-2xl border border-dashed border-brand-blue/50 bg-blue-50/50 p-4 space-y-1.5 text-xs sm:text-sm">
                  <div class="font-bold text-slate-900">ক্লাস ও ভর্তি তথ্য</div>
                  <div class="text-slate-700"><span class="font-semibold">সময়সূচি:</span> ${c.schedule}</div>
                  <div class="text-slate-700"><span class="font-semibold">যাদের জন্য:</span> ${c.whoFor}</div>
                  <a href="${waLink}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 pt-1 text-brand-blue font-bold hover:underline">
                    <i data-lucide="message-circle" class="w-4 h-4"></i>WhatsApp-এ কথা বলুন
                  </a>
                </div>
              </div>
            </aside>
          </div>

          <!-- Floating Bottom Sticky Enroll Pill (Desktop & Mobile) -->
          <div class="fixed left-3 right-3 bottom-[78px] md:bottom-4 max-w-4xl mx-auto z-30 rounded-full bg-white/95 border border-brand-border px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3 course-sticky-bar">
            <div class="flex items-center gap-2 sm:gap-3 min-w-0">
              <span class="font-bold text-slate-900 text-xs sm:text-base truncate">${c.name}</span>
              <span class="font-bold text-brand-blue text-sm sm:text-lg whitespace-nowrap">${formatBDT(c.price)}</span>
              ${c.oldPrice ? `<span class="hidden sm:inline text-xs text-slate-400 line-through">${formatBDT(c.oldPrice)}</span>` : ''}
              ${savePct > 0 ? `<span class="hidden sm:inline px-2.5 py-0.5 rounded-full bg-amber-300 text-slate-900 text-[11px] font-bold whitespace-nowrap">${savePct}% ছাড়</span>` : ''}
            </div>
            <button type="button" onclick="addToCart('course', '${c.id}')" class="px-5 sm:px-6 py-2 sm:py-2.5 rounded-full btn-primary font-bold text-xs sm:text-sm whitespace-nowrap shrink-0">
              ${ctaText}
            </button>
          </div>
        </section>
      `;
    }

    function renderCourseCard(c) {
      const rec = isRecordedCourse(c);
      const typeBadge = rec
        ? '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-600 force-white shadow">রেকর্ডেড কোর্স</span>'
        : '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-brand-blue force-white shadow">' + c.category + '</span>';
      const ctaText = rec ? 'কোর্সটি কিনুন' : 'ভর্তি হোন';
      return `
        <article class="glass-card rounded-2xl overflow-hidden flex flex-col">
          <div onclick="openCourseDetail('${c.id}')" class="aspect-video relative overflow-hidden bg-slate-100 cursor-pointer">
            <img src="${c.image}" alt="${c.name}" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent"></div>
            <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">${typeBadge}</div>
            ${c.discountBadge ? `<span class="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-brand-red force-white shadow">${c.discountBadge}</span>` : ''}
          </div>
          <div class="p-5 flex flex-col flex-1 gap-2.5">
            <div class="flex items-center justify-between gap-2">
              ${renderStarRating(c.reviewsCount)}
              <span class="text-[11px] px-2 py-0.5 rounded-full font-semibold ${rec ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-blue-50 text-blue-700 border border-blue-200'}">${rec ? 'রেকর্ডেড' : 'লাইভ / ১-টু-১'}</span>
            </div>
            <h3 onclick="openCourseDetail('${c.id}')" class="text-lg font-bold text-slate-900 leading-snug line-clamp-2 cursor-pointer hover:text-brand-blue transition">${c.name}</h3>
            <p class="text-sm text-brand-muted leading-relaxed line-clamp-2">${c.shortDesc}</p>
            <div class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-700 pt-1">
              <span class="inline-flex items-center gap-1"><i data-lucide="clock" class="w-3.5 h-3.5 text-brand-blue"></i>${c.duration}</span>
              <span class="inline-flex items-center gap-1"><i data-lucide="video" class="w-3.5 h-3.5 text-brand-blue"></i>${c.classes}</span>
            </div>
            <div class="mt-auto pt-4 border-t border-brand-border/80 flex items-center justify-between gap-2">
              <div class="flex items-baseline gap-1.5">
                <span class="text-xl font-bold text-slate-900">${formatBDT(c.price)}</span>
                ${c.oldPrice ? `<span class="text-xs text-slate-500 line-through">${formatBDT(c.oldPrice)}</span>` : ''}
              </div>
              <div class="flex gap-1.5">
                <button type="button" onclick="openCourseDetail('${c.id}')" class="px-3 py-2 rounded-xl text-[11.5px] font-semibold btn-secondary whitespace-nowrap">বিস্তারিত দেখুন</button>
                <button type="button" onclick="addToCart('course', '${c.id}'); navigate('checkout');" class="px-3.5 py-2 rounded-xl text-[11.5px] font-bold btn-primary whitespace-nowrap">${ctaText}</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }

    function renderPdfCard(p) {
      return `
        <article class="glass-card rounded-2xl overflow-hidden flex flex-col">
          <div class="aspect-[4/3] relative overflow-hidden bg-brand-navy">
            <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-brand-card via-transparent to-transparent"></div>
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-brand-navy/85 text-blue-300 border border-brand-blue/40 backdrop-blur-sm">${p.fileType}</span>
          </div>
          <div class="p-5 flex flex-col flex-1 gap-3">
            <h3 class="text-base sm:text-lg font-bold text-white leading-snug">${p.name}</h3>
            <p class="text-sm text-brand-muted leading-relaxed">${p.shortDesc}</p>
            <div class="text-xs text-brand-muted">${p.edition} • নিরাপদ ড্যাশবোর্ড ডাউনলোড</div>
            <div class="mt-auto pt-4 border-t border-brand-border/80 flex items-center justify-between gap-2">
              <span class="text-xl font-bold text-white">${formatBDT(p.price)}</span>
              <div class="flex gap-1.5">
                <button type="button" onclick="openSampleReader('${p.name}', ['<h4 class=\'font-bold text-lg mb-2\'>PDF প্রিভিউ — পৃষ্ঠা ১</h4><p>${p.desc || p.shortDesc || 'এই পেইড PDF-এর সংক্ষিপ্ত নমুনা প্রিভিউ এখানে প্রদর্শিত হচ্ছে।'}</p>', '<h4 class=\'font-bold text-lg mb-2\'>PDF প্রিভিউ — পৃষ্ঠা ২</h4><p>সম্পূর্ণ PDF ফাইলটি ক্রয়ের পর আপনার স্টুডেন্ট ড্যাশবোর্ডে নিরাপদ অ্যাক্সেসে সংরক্ষিত থাকবে।</p>'])" class="px-3 py-2 rounded-xl text-xs font-semibold btn-secondary">একটু পড়ুন</button>
                <button type="button" onclick="addToCart('pdf', '${p.id}'); navigate('checkout');" class="px-3 py-2 rounded-xl text-xs font-semibold btn-primary">কিনুন</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }

    // =========================================================================
    // PAGE VIEWS
    // =========================================================================
    function viewHome() {
      return `
        <div class="fade-in">
          <!-- Section 01: Hero -->
          <section class="hero-glow border-b border-brand-border/60">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div class="lg:col-span-7 space-y-6">
                <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-blue/15 border border-brand-blue/40 text-blue-300 text-xs sm:text-sm font-medium">
                  <i data-lucide="sparkles" class="w-4 h-4"></i> সহজ ও বাস্তবভিত্তিক ইংরেজি শিক্ষা প্ল্যাটফর্ম
                </div>
                <h1 class="text-3xl sm:text-5xl font-bold text-white leading-[1.24] tracking-tight">
                  ইংরেজির ভয় দূর করুন, <span class="text-blue-700">আত্মবিশ্বাসের সাথে</span> কথা বলুন
                </h1>
                <p class="text-base sm:text-lg text-brand-light/90 leading-relaxed max-w-2xl">
                  English Hujur Academy-তে শুধু Grammar মুখস্থ নয়; বরং সহজ ও বাস্তবভিত্তিক পদ্ধতিতে Listening, Speaking, Reading এবং Writing—এই চারটি দক্ষতা চর্চার মাধ্যমে আপনাকে প্রস্তুত করা হয়।
                </p>
                <div class="flex flex-wrap gap-3 pt-1">
                  <button type="button" onclick="navigate('courses')" class="px-6 py-3.5 rounded-xl font-semibold btn-primary text-sm sm:text-base inline-flex items-center gap-2">
                    <i data-lucide="book-open" class="w-4 h-4"></i> কোর্সগুলো দেখুন
                  </button>
                  <button type="button" onclick="navigate('coaching')" class="px-6 py-3.5 rounded-xl font-semibold btn-secondary text-sm sm:text-base inline-flex items-center gap-2">
                    <i data-lucide="user-check" class="w-4 h-4 text-blue-400"></i> ব্যক্তিগত কোচিং নিন
                  </button>
                </div>
                <!-- Published Stats -->
                <div class="grid grid-cols-3 gap-3 sm:gap-5 pt-4 max-w-lg">
                  <div class="glass-card rounded-xl p-3.5 text-center">
                    <div class="text-xl sm:text-2xl font-bold text-black">${(getSiteConfig().stats?.students) || '৩,২৮৬'}</div>
                    <div class="text-xs text-brand-muted mt-0.5">সফল শিক্ষার্থী</div>
                  </div>
                  <div class="glass-card rounded-xl p-3.5 text-center">
                    <div class="text-xl sm:text-2xl font-bold text-black">${(getSiteConfig().stats?.batches) || '৫০+'}</div>
                    <div class="text-xs text-brand-muted mt-0.5">রানিং ব্যাচ</div>
                  </div>
                  <div class="glass-card rounded-xl p-3.5 text-center">
                    <div class="text-xl sm:text-2xl font-bold text-black">${(getSiteConfig().stats?.rating) || '৪.৯/৫'}</div>
                    <div class="text-xs text-brand-muted mt-0.5">শিক্ষার্থী রেটিং</div>
                  </div>
                </div>
              </div>

              <div class="lg:col-span-5">
                <div class="glass-card rounded-2xl p-2.5 sm:p-3 border-brand-blue/30">
                  ${extractYouTubeId(getSiteConfig().homeHeroVideoUrl)
                    ? `<div class="rounded-xl overflow-hidden aspect-video shadow-lg"><iframe src="https://www.youtube-nocookie.com/embed/${extractYouTubeId(getSiteConfig().homeHeroVideoUrl)}?autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1" title="English Hujur Academy পরিচিতি ভিডিও" class="w-full h-full border-0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`
                    : renderCleanVideoCard('home-hero-top', getSiteConfig().homeHeroVideoUrl, ASSETS.hero, 'English Hujur Academy পরিচিতি ভিডিও')}
                  <div class="p-3 sm:p-4 flex items-center justify-between gap-3">
                    <div>
                      <div class="text-white font-semibold text-sm sm:text-base">লাইভ, রেকর্ডেড ও ১-টু-১ ক্লাস</div>
                      <div class="text-xs text-brand-muted">দেশ ও প্রবাস—যেকোনো জায়গা থেকে শিখুন</div>
                    </div>
                    <a href="#student-success" class="px-3.5 py-2 rounded-lg text-xs font-bold btn-primary shrink-0">শিক্ষার্থীদের সফলতা</a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Section 02: Academy Introduction (4 Skills) -->
          <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <div class="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <h2 class="text-2xl sm:text-3xl font-bold text-white">কেন English Hujur Academy?</h2>
              <p class="text-sm sm:text-base text-brand-muted">প্রতিষ্ঠাতা কাওসার আল মামুনের নেতৃত্বে আমরা ইংরেজির চারটি মৌলিক দক্ষতাকে সমান গুরুত্ব দিয়ে বাস্তব চর্চায় শেখাই।</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              ${[
                ['headphones', 'Listening (শোনা)', 'বাস্তব ইংরেজি কথাবার্তা শুনে সহজে বোঝার ও ধরার দক্ষতা — আমাদের মূল ফোকাস।'],
                ['mic', 'Speaking (বলা)', 'ভয় ও জড়তা কাটিয়ে নিয়মিত প্র্যাকটিস ও ফিডব্যাকের মাধ্যমে সাবলীলভাবে কথা বলা।'],
                ['book-open-check', 'Reading (পড়া)', 'অক্ষরের সাউন্ড ও ফনিক্স থেকে শুরু করে শব্দ, বাক্য ও অনুচ্ছেদ পড়ার অভ্যাস।'],
                ['pen-tool', 'Writing (লেখা)', 'দৈনন্দিন জীবন ও কর্মক্ষেত্রের প্রয়োজনে শুদ্ধভাবে বাক্য গঠন।']
              ].map(([ic, title, desc]) => `
                <div class="glass-card rounded-2xl p-5 space-y-3">
                  <div class="w-11 h-11 rounded-xl icon-gloss flex items-center justify-center"><i data-lucide="${ic}" class="w-5 h-5 text-blue-300"></i></div>
                  <h3 class="text-lg font-bold text-white">${title}</h3>
                  <p class="text-sm text-brand-muted leading-relaxed">${desc}</p>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- Section 03: Featured Courses -->
          <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 class="text-2xl sm:text-3xl font-bold text-white">আমাদের জনপ্রিয় কোর্সসমূহ</h2>
                <p class="text-sm text-brand-muted mt-1">আপনার লক্ষ্য ও সময় অনুযায়ী লাইভ, রেকর্ডেড বা ১-টু-১ কোর্স বেছে নিন।</p>
              </div>
              <button type="button" onclick="navigate('courses')" class="px-5 py-2.5 rounded-xl text-sm font-semibold btn-secondary shrink-0">সব কোর্স দেখুন →</button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              ${COURSES.slice(0, 3).map(renderCourseCard).join('')}
            </div>
          </section>

          <!-- Section 04: One-to-One Personal Coaching Spotlight -->
          <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="glass-card rounded-3xl overflow-hidden border-brand-blue/35 grid grid-cols-1 lg:grid-cols-12 items-center">
              <div class="lg:col-span-6 p-7 sm:p-10 space-y-5">
                <span class="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-brand-red/20 text-red-300 border border-brand-red/40">প্রবাসী ভাই-বোনদের জন্য বিশেষ</span>
                <h2 class="text-2xl sm:text-3xl font-bold text-white leading-snug">ওয়ান-টু-ওয়ান পার্সোনাল ইংলিশ কোচিং</h2>
                <p class="text-sm sm:text-base text-brand-muted leading-relaxed">গ্রুপ ক্লাসে সময় মেলানো কঠিন? সরাসরি শিক্ষকের সাথে আপনার সুবিধামতো সময়ে, আপনার দুর্বলতা ও লক্ষ্য অনুযায়ী আলাদা পাঠ পরিকল্পনায় শিখুন।</p>
                <ul class="space-y-2 text-sm text-brand-light">
                  <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-blue-400"></i> সম্পূর্ণ ব্যক্তিগত পাঠ পরিকল্পনা ও মনোযোগ</li>
                  <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-blue-400"></i> দেশ বা বিদেশ—নিজের সুবিধামতো ক্লাস সময়</li>
                  <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-blue-400"></i> দৈনন্দিন ও কর্মক্ষেত্রের ইংরেজি চর্চা</li>
                </ul>
                <div class="flex flex-wrap gap-3 pt-2">
                  <button type="button" onclick="navigate('coaching')" class="px-6 py-3 rounded-xl font-semibold btn-primary text-sm">বিস্তারিত ও আবেদন করুন</button>
                  <button type="button" onclick="navigate('speaking-club')" class="px-6 py-3 rounded-xl font-semibold btn-secondary text-sm">অ্যাডভান্সড স্পিকিং ক্লাব</button>
                </div>
              </div>
              <div class="lg:col-span-6 h-full">
                <img src="${ASSETS.coaching}" alt="One-to-One Personal English Coaching" class="w-full h-full object-cover min-h-[260px]" />
              </div>
            </div>
          </section>

          <!-- Section 05 & 06: Learning Process -->
          <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="text-center max-w-xl mx-auto mb-10">
              <h2 class="text-2xl sm:text-3xl font-bold text-white">ধাপে ধাপে যেভাবে শিখবেন</h2>
              <p class="text-sm text-brand-muted mt-1">মুখস্থ নয়, ৪টি সহজ ও বাস্তব ধাপে ইংরেজি অনুশীলন।</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              ${[
                ['০১', 'কোর্স নির্বাচন', 'প্রয়োজন অনুযায়ী লাইভ, রেকর্ডেড বা ১-টু-১ কোর্সে ভর্তি হোন।'],
                ['০২', 'ক্লাসে যুক্ত হোন', 'ড্যাশবোর্ড থেকে সময়সূচি ও লিংক নিয়ে ক্লাসে অংশ নিন।'],
                ['০৩', 'হোমওয়ার্ক ও ফিডব্যাক', 'প্রতিটি ক্লাসের পর কাজ জমা দিন ও ভুল সংশোধন করে নিন।'],
                ['০৪', 'আত্মবিশ্বাসী চর্চা', 'বাস্তব জীবনে পড়া, শোনা, লেখা ও বলার দক্ষতা প্রয়োগ করুন।']
              ].map(([num, t, d]) => `
                <div class="glass-card rounded-2xl p-5 relative">
                  <div class="text-3xl font-bold text-blue-500/40 mb-2">${num}</div>
                  <h3 class="text-lg font-bold text-white mb-1.5">${t}</h3>
                  <p class="text-sm text-brand-muted leading-relaxed">${d}</p>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- Section 08: Paid PDFs -->
          <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 class="text-2xl sm:text-3xl font-bold text-white">পেইড পিডিএফ ও স্টাডি ম্যাটেরিয়ালস</h2>
                <p class="text-sm text-brand-muted mt-1">পেমেন্টের পর ড্যাশবোর্ড থেকে নিরাপদে ডাউনলোড করে যেকোনো ডিভাইসে পড়ুন।</p>
              </div>
              <button type="button" onclick="navigate('pdf')" class="px-5 py-2.5 rounded-xl text-sm font-semibold btn-secondary shrink-0">সব পিডিএফ দেখুন →</button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              ${PAID_PDFS.map(renderPdfCard).join('')}
            </div>
          </section>

          <!-- Section 07 & 09: Books & Free Resources split CTA -->
          <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="glass-card rounded-2xl p-7 flex flex-col justify-between gap-4">
              <div class="space-y-2">
                <div class="w-11 h-11 rounded-xl icon-gloss flex items-center justify-center"><i data-lucide="library" class="w-5 h-5 text-blue-300"></i></div>
                <h3 class="text-xl font-bold text-white">অফলাইন হার্ড কপি বই</h3>
                <p class="text-sm text-brand-muted">হাতে ধরে পড়ার জন্য আমাদের মুদ্রিত বইগুলোর আলাদা সেকশন। (কোনো PDF এখানে দেখানো হয় না।)</p>
              </div>
              <div><button type="button" onclick="navigate('books')" class="px-5 py-2.5 rounded-xl text-sm font-semibold btn-secondary">বুকস পেজ দেখুন →</button></div>
            </div>
            <div class="glass-card rounded-2xl p-7 flex flex-col justify-between gap-4 border-blue-500/30">
              <div class="space-y-2">
                <div class="w-11 h-11 rounded-xl icon-gloss-red flex items-center justify-center"><i data-lucide="gift" class="w-5 h-5 text-red-300"></i></div>
                <h3 class="text-xl font-bold text-white">ফ্রি লার্নিং রিসোর্স</h3>
                <p class="text-sm text-brand-muted">বিনামূল্যে ভোকাবুলারি, রিডিং প্র্যাকটিস ও স্পিকিং শিট পেতে ফ্রি রিসোর্স পেজে যান।</p>
              </div>
              <div><button type="button" onclick="navigate('free-resources')" class="px-5 py-2.5 rounded-xl text-sm font-semibold btn-primary">ফ্রি রিসোর্স দেখুন →</button></div>
            </div>
          </section>

          <!-- Section 10: Student Feedback (Honest Placeholder) -->
          <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="text-center max-w-2xl mx-auto mb-8">
              <h2 class="text-2xl sm:text-3xl font-bold text-white">শিক্ষার্থীদের অভিজ্ঞতা</h2>
              <p class="text-sm text-brand-muted mt-1">কোনো ভুয়া মতামত তৈরি করা হয়নি। মূল ওয়েবসাইটের যাচাইকৃত ভিডিও ও লিখিত রিভিউ এখানে যুক্ত করা হবে।</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
              ${[1, 2, 3].map(i => `
                <div class="glass-card rounded-2xl p-6 space-y-3 border-dashed border-brand-border">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center text-brand-muted"><i data-lucide="user" class="w-5 h-5"></i></div>
                    <div>
                      <div class="text-sm font-semibold text-white">[শিক্ষার্থীর নাম ${i}]</div>
                      <div class="text-xs text-brand-muted">[কোর্সের নাম]</div>
                    </div>
                  </div>
                  <p class="text-sm text-brand-muted leading-relaxed">[যাচাইকৃত ভিডিও বা লিখিত শিক্ষার্থী ফিডব্যাক এখানে প্রদর্শিত হবে।]</p>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- Section 11: FAQ -->
          <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h2 class="text-2xl sm:text-3xl font-bold text-white text-center mb-8">সাধারণ জিজ্ঞাসা (FAQ)</h2>
            <div class="space-y-3">
              ${FAQS.map((f, idx) => `
                <div class="glass-card rounded-2xl overflow-hidden">
                  <button type="button" onclick="state.openFaq = state.openFaq === ${idx} ? -1 : ${idx}; render();" class="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-white text-sm sm:text-base">
                    <span>${f.q}</span>
                    <i data-lucide="${state.openFaq === idx ? 'chevron-up' : 'chevron-down'}" class="w-4 h-4 text-blue-400 shrink-0"></i>
                  </button>
                  ${state.openFaq === idx ? `<div class="px-5 pb-4 text-sm text-brand-muted leading-relaxed border-t border-brand-border/50 pt-3">${f.a}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>

          <!-- Section 12: Final CTA -->
          <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div class="force-white rounded-3xl bg-gradient-to-r from-[#173366] via-[#1C2740] to-[#261822] border border-brand-blue/40 p-8 sm:p-12 text-center space-y-5 shadow-2xl">
              <h2 class="text-2xl sm:text-4xl font-bold text-white">আজই শুরু করুন আপনার ইংরেজি শেখার নতুন অধ্যায়</h2>
              <p class="text-sm sm:text-base text-brand-light/90 max-w-2xl mx-auto">লাইভ ব্যাচ, রেকর্ডেড কোর্স অথবা ওয়ান-টু-ওয়ান পার্সোনাল কোচিং—আপনার প্রয়োজন অনুযায়ী সঠিক পথটি বেছে নিন।</p>
              <div class="flex flex-wrap justify-center gap-3 pt-1">
                <button type="button" onclick="navigate('courses')" class="px-7 py-3.5 rounded-xl font-semibold btn-primary">কোর্সে ভর্তি হোন</button>
                <button type="button" onclick="navigate('contact')" class="px-7 py-3.5 rounded-xl font-semibold btn-secondary">আমাদের সাথে যোগাযোগ করুন</button>
              </div>
            </div>
          </section>
        </div>
          <!-- Student Success, Achievements & Feedback Section -->
          <section id="student-success" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
            <div class="text-center max-w-2xl mx-auto space-y-2">
              <span class="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold border border-blue-200">আমাদের অর্জন</span>
              <h2 class="text-2xl sm:text-4xl font-bold text-black">শিক্ষার্থীদের সফলতা ও ফিডব্যাক</h2>
              <p class="text-sm sm:text-base text-slate-900">Listening ও Speaking-এ সর্বোচ্চ গুরুত্ব দিয়ে হাজারো শিক্ষার্থীর ইংরেজি শেখার যাত্রা।</p>
            </div>
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div class="glass-card rounded-2xl p-5 text-center space-y-1">
                <div class="text-2xl sm:text-3xl font-bold text-brand-blue">${(getSiteConfig().stats?.students) || '৩,২৮৬'}</div>
                <div class="text-xs font-bold text-black">${(getSiteConfig().stats?.studentsLabel) || 'সফল শিক্ষার্থী'}</div>
              </div>
              <div class="glass-card rounded-2xl p-5 text-center space-y-1">
                <div class="text-2xl sm:text-3xl font-bold text-brand-blue">${(getSiteConfig().stats?.batches) || '৫০+'}</div>
                <div class="text-xs font-bold text-black">${(getSiteConfig().stats?.batchesLabel) || 'রানিং ব্যাচ'}</div>
              </div>
              <div class="glass-card rounded-2xl p-5 text-center space-y-1">
                <div class="text-2xl sm:text-3xl font-bold text-brand-blue">${(getSiteConfig().stats?.rating) || '৪.৯/৫'}</div>
                <div class="text-xs font-bold text-black">${(getSiteConfig().stats?.ratingLabel) || 'শিক্ষার্থী রেটিং'}</div>
              </div>
              <div class="glass-card rounded-2xl p-5 text-center space-y-1">
                <div class="text-2xl sm:text-3xl font-bold text-brand-blue">২৭.৯K+</div>
                <div class="text-xs font-bold text-black">YouTube সাবস্ক্রাইবার</div>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
              ${getStudentReviews().map(r => `
                <div class="glass-card rounded-2xl p-5 space-y-3">
                  <div class="text-amber-500 text-sm tracking-tight">${'★'.repeat(Math.min(5, Math.max(1, Number(r.rating) || 5)))}</div>
                  <p class="text-sm text-black leading-relaxed">${r.text}</p>
                  <div class="text-xs font-bold text-slate-800 pt-2 border-t border-slate-200">— ${r.name}${r.batch ? ' • ' + r.batch : ''}</div>
                </div>`).join('')}
            </div>
          </section>

          <!-- Clean Mission Video Section (Matching Reference Layout) -->
          <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div class="rounded-3xl bg-white/90 border border-brand-border p-6 sm:p-12 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div class="lg:col-span-5 space-y-3">
                <span class="text-xs font-bold text-brand-blue uppercase tracking-wider">আমাদের গল্প</span>
                <h2 class="text-2xl sm:text-4xl font-bold text-slate-900 leading-snug">English Hujur Academy-র মিশন ও ভিশন</h2>
                <p class="text-sm sm:text-base text-slate-600 leading-relaxed">কয়েক মিনিটের এই ভিডিওতে জেনে নিন আমরা কেন এই যাত্রা শুরু করেছি এবং কীভাবে সহজ বাংলায় ইংরেজি শেখার ভয় দূর করছি।</p>
              </div>
              <div class="lg:col-span-7">
                ${renderCleanVideoCard('home-mission', getSiteConfig().missionVideoUrl, ASSETS.hero, 'English Hujur Academy মিশন ও ভিশন')}
              </div>
            </div>
          </section>
      `;
    }

    function viewCourses() {
      const cats = ['সব', 'স্পোকেন ইংলিশ', 'ইংলিশ রিডিং', 'ওয়ান-টু-ওয়ান কোচিং', 'রেকর্ডেড কোর্স'];
      const filtered = state.courseCategory === 'সব' ? COURSES : COURSES.filter(c => c.category === state.courseCategory);
      return `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8 fade-in">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div class="space-y-2">
              <h1 class="text-3xl sm:text-4xl font-bold text-slate-900">${getSiteConfig().pages.courses.title}</h1>
              <p class="text-sm sm:text-base text-brand-muted">${getSiteConfig().pages.courses.subtitle}</p>
            </div>
            
          </div>

          <div class="flex flex-wrap gap-2">
            ${cats.map(cat => `
              <button type="button" onclick="state.courseCategory='${cat}'; render();" class="px-4 py-2 rounded-xl text-sm font-medium border transition ${state.courseCategory === cat ? 'bg-brand-blue text-white border-brand-blue' : 'bg-brand-card text-brand-muted border-brand-border hover:text-white'}">${cat}</button>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${filtered.map(renderCourseCard).join('')}
          </div>
        </section>
      `;
    }

    function viewCoaching() {
      const cfg = getSiteConfig();
      const d = window.vipDays || '৩ দিন';
      const m = window.vipMedium || 'বাংলাদেশ';
      const faqs = [
        ['ডেমো ক্লাস কীভাবে হবে?', 'ফর্ম পূরণের পর আমরা হোয়াটসঅ্যাপে যোগাযোগ করে আপনার সুবিধামতো সময় ঠিক করব। নির্ধারিত সময়ে বাসায় বসেই লাইভ ডেমো ক্লাস করবেন।'],
        ['ফ্রি ক্লাসের পর কি টাকা লাগবে?', 'না, প্রথম ডেমো ক্লাসটি সম্পূর্ণ ফ্রি। ক্লাস ভালো লাগলে তবেই আপনার সুবিধামতো প্যাকেজে ভর্তি হবেন।'],
        ['প্রাইভেট ব্যাচ আর ওয়ান টু ওয়ানের পার্থক্য কী?', 'প্রাইভেট ব্যাচে ছোট গ্রুপে (সর্বোচ্চ ২–৫ জন) শেখানো হয়। ওয়ান টু ওয়ান কোর্সে শিক্ষক শুধু আপনাকেই সময় দেন এবং আপনার লক্ষ্য অনুযায়ী সিলেবাস সাজান।'],
        ['আমি একেবারে নতুন, ইংরেজি বলতে ভয় পাই — পারব কি?', 'হ্যাঁ, আমাদের ক্লাস একদম বেসিক ও সহজ বাংলায় শুরু করা হয় যাতে জড়তা দূর করে দ্রুত আত্মবিশ্বাস তৈরি হয়।'],
        ['প্রবাসীরা কি নিজের দেশের সময় অনুযায়ী ক্লাস করতে পারবেন?', 'অবশ্যই। আপনার সময় অনুযায়ী ফ্লেক্সিবল স্লট নির্ধারণ করে লাইভ ক্লাস পরিচালনা করা হয়।'],
        ['ক্লাসের সময় কি পরে বদলানো যাবে?', 'আগে থেকে জানিয়ে রাখলে শিক্ষকের সাথে সমন্বয় করে ক্লাসের সময় পরিবর্তন করা সম্ভব।']
      ];
      return `
        <div class="space-y-0 fade-in">
          <!-- VIP Hero (Clean Left Copy + Right Embedded Video + 4 Pills) -->
          <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div class="lg:col-span-6 space-y-5">
                <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-brand-border shadow-sm text-xs font-semibold text-slate-700">
                  <span class="w-2 h-2 rounded-full bg-brand-blue"></span> ওয়ান-টু-ওয়ান ভিআইপি কোচিং • নিয়মিত লাইভ ক্লাস
                </span>
                <h1 class="text-3xl sm:text-5xl font-bold text-slate-900 leading-[1.22]">
                  ${cfg.vipTitle || 'ইংরেজি শিখুন সরাসরি ব্যক্তিগত শিক্ষকের তত্ত্বাবধানে'}
                </h1>
                <div class="w-40 h-1.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-red"></div>
                <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  ${cfg.vipSubtitle || 'ঘরে বসে আপনার সুবিধামতো সময়ে লাইভ ক্লাস: Spoken English, Reading, Pronunciation ও Real-Life Conversation।'}
                </p>
                <div class="flex flex-wrap gap-3 pt-2">
                  <a href="#vip-demo-form" class="px-6 py-3.5 rounded-full text-sm font-bold btn-primary inline-flex items-center gap-2">
                    <i data-lucide="calendar" class="w-4 h-4"></i> ফ্রি ক্লাস বুক করুন
                  </a>
                  <a href="#vip-packages" class="px-6 py-3.5 rounded-full text-sm font-semibold btn-secondary inline-flex items-center gap-2">
                    প্যাকেজ দেখুন <i data-lucide="arrow-right" class="w-4 h-4"></i>
                  </a>
                </div>
                <p class="text-xs text-slate-600 flex items-center gap-1.5 pt-1">
                  <i data-lucide="check" class="w-4 h-4 text-emerald-600"></i> প্রথম ক্লাসটি ফ্রি • ভালো লাগলে নিজের সুবিধামতো প্যাকেজে ভর্তি
                </p>
              </div>

              <div class="lg:col-span-6 space-y-4">
                ${renderCleanVideoCard('vip-hero', cfg.vipVideoUrl, ASSETS.coaching, 'ওয়ান-টু-ওয়ান ভিআইপি পরিচিতি ভিডিও')}
                <div class="grid grid-cols-2 gap-3">
                  <div class="bg-white rounded-2xl border border-brand-border p-3.5 flex items-center gap-2.5 shadow-sm text-xs sm:text-sm font-semibold text-slate-800">
                    <span class="w-8 h-8 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center shrink-0"><i data-lucide="video" class="w-4 h-4"></i></span> সব ক্লাস লাইভ
                  </div>
                  <div class="bg-white rounded-2xl border border-brand-border p-3.5 flex items-center gap-2.5 shadow-sm text-xs sm:text-sm font-semibold text-slate-800">
                    <span class="w-8 h-8 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center shrink-0"><i data-lucide="clock" class="w-4 h-4"></i></span> পছন্দমতো সময়
                  </div>
                  <div class="bg-white rounded-2xl border border-brand-border p-3.5 flex items-center gap-2.5 shadow-sm text-xs sm:text-sm font-semibold text-slate-800">
                    <span class="w-8 h-8 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center shrink-0"><i data-lucide="user-check" class="w-4 h-4"></i></span> একক মনোযোগ
                  </div>
                  <div class="bg-white rounded-2xl border border-brand-border p-3.5 flex items-center gap-2.5 shadow-sm text-xs sm:text-sm font-semibold text-slate-800">
                    <span class="w-8 h-8 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center shrink-0"><i data-lucide="message-circle" class="w-4 h-4"></i></span> সরাসরি ফিডব্যাক
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- 3-Step How It Works -->
          <section class="bg-white border-y border-brand-border py-14">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center">
              <div>
                <h2 class="text-2xl sm:text-4xl font-bold text-slate-900">ফ্রি ডেমো ক্লাস কীভাবে নেবেন</h2>
                <p class="text-sm text-slate-600 mt-1">মাত্র তিনটি সহজ ধাপ</p>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                ${[
                  ['১', 'ফর্মটি পূরণ করুন', 'আপনার নাম, পেশা, দেশ আর আপনার হোয়াটসঅ্যাপ নম্বর দিন। এক মিনিটও লাগবে না।'],
                  ['২', 'হোয়াটসঅ্যাপে সময় ঠিক হবে', 'আপনার লক্ষ্য বুঝে আমাদের টিম হোয়াটসঅ্যাপে সুবিধামতো সময় জেনে নেবে।'],
                  ['৩', 'লাইভ ডেমো ক্লাস', 'বাসায় বসে সরাসরি শিক্ষকের সাথে লাইভ ডেমো ক্লাস করুন। ভালো লাগলে ভর্তি।']
                ].map(([num, title, desc]) => `
                  <div class="rounded-3xl bg-[#F6F9FE] border border-brand-border p-6 space-y-3 shadow-sm">
                    <span class="w-10 h-10 rounded-xl bg-brand-blue force-white font-bold text-lg inline-flex items-center justify-center shadow">${num}</span>
                    <h3 class="text-lg font-bold text-slate-900">${title}</h3>
                    <p class="text-sm text-slate-600 leading-relaxed">${desc}</p>
                  </div>`).join('')}
              </div>
              <a href="#vip-demo-form" class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold btn-primary">ফ্রি ক্লাস বুক করুন</a>
            </div>
          </section>

          <!-- What You'll Learn -->
          <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8 text-center">
            <h2 class="text-2xl sm:text-4xl font-bold text-slate-900">এই কোর্সে যা শিখবেন</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
              ${[
                ['mic', 'স্পোকেন ইংলিশ ও ফ্লুয়েন্সি', 'বাস্তব জীবনের কথোপকথনে জড়তা কাটিয়ে সাবলীলভাবে কথা বলা।'],
                ['book-open', 'ইংরেজি রিডিং ও উচ্চারণ', 'সঠিক সাউন্ড ও উচ্চারণে শব্দ ও অনুচ্ছেদ পড়ার অনুশীলন।'],
                ['briefcase', 'কর্মক্ষেত্র ও প্রবাস জীবন', 'অফিস, ইন্টারভিউ ও বিদেশে যোগাযোগের দরকারি ইংরেজি।'],
                ['shield-check', 'ব্যক্তিগত দুর্বলতা সমাধান', 'ভুলগুলো সরাসরি চিহ্নিত করে প্রতিদিন উন্নতির গাইডলাইন।']
              ].map(([ic, t, desc]) => `
                <div class="bg-white rounded-3xl border border-brand-border p-6 space-y-3 shadow-sm">
                  <span class="w-11 h-11 rounded-2xl bg-blue-50 text-brand-blue inline-flex items-center justify-center"><i data-lucide="${ic}" class="w-5 h-5"></i></span>
                  <h3 class="text-base font-bold text-slate-900">${t}</h3>
                  <p class="text-xs text-slate-600 leading-relaxed">${desc}</p>
                </div>`).join('')}
            </div>
          </section>

          <!-- Interactive Package Toggle & Pricing -->
          <section id="vip-packages" class="bg-white border-y border-brand-border py-14">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center">
              <div>
                <h2 class="text-2xl sm:text-4xl font-bold text-slate-900">প্যাকেজ ও কোর্স ফি</h2>
                <p class="text-sm text-slate-600 mt-1">সুবিধামতো অপশন বেছে নিন। প্রথম ক্লাসটি সবার জন্য ফ্রি।</p>
              </div>
              <div class="inline-flex flex-wrap items-center justify-center gap-6 bg-[#F4F7FC] border border-brand-border rounded-3xl px-6 py-4 shadow-inner">
                <div class="space-y-1.5">
                  <div class="text-xs text-slate-600 font-semibold">সপ্তাহে কত দিন?</div>
                  <div class="inline-flex bg-white p-1 rounded-full border border-brand-border">
                    ${['৩ দিন', '৫ দিন'].map(x => `<button type="button" onclick="window.vipDays='${x}'; render();" class="px-4 py-1.5 rounded-full text-xs font-bold transition ${d === x ? 'bg-brand-blue force-white shadow' : 'text-slate-600'}">${x}</button>`).join('')}
                  </div>
                </div>
                <div class="space-y-1.5">
                  <div class="text-xs text-slate-600 font-semibold">আপনি কোথা থেকে যুক্ত হচ্ছেন?</div>
                  <div class="inline-flex bg-white p-1 rounded-full border border-brand-border">
                    ${['বাংলাদেশ', 'প্রবাসী'].map(x => `<button type="button" onclick="window.vipMedium='${x}'; render();" class="px-4 py-1.5 rounded-full text-xs font-bold transition ${m === x ? 'bg-brand-blue force-white shadow' : 'text-slate-600'}">${x}</button>`).join('')}
                  </div>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div class="rounded-3xl bg-[#F8FAFE] border border-brand-border p-7 flex flex-col gap-5 shadow-sm">
                  <div>
                    <h3 class="text-xl font-bold text-slate-900">VIP 5-STAR প্রাইভেট ব্যাচ</h3>
                    <p class="text-xs text-slate-600 mt-1">ছোট গ্রুপে (মাত্র ৫ জন) নিবিড় অনুশীলন</p>
                  </div>
                  <div class="text-3xl font-bold text-slate-900">৳১০,০০০ <span class="text-xs font-normal text-slate-500">/ ৩ মাস</span></div>
                  <ul class="space-y-2.5 text-sm text-slate-700 flex-1">
                    <li class="flex items-center gap-2"><span class="text-emerald-600 font-bold">✓</span> সর্বোচ্চ ৫ জন শিক্ষার্থী</li>
                    <li class="flex items-center gap-2"><span class="text-emerald-600 font-bold">✓</span> ${d === '৫ দিন' ? 'কাস্টম সময়সূচি' : 'রবি, মঙ্গল ও বৃহস্পতিবার (Zoom)'}</li>
                    <li class="flex items-center gap-2"><span class="text-emerald-600 font-bold">✓</span> Speaking Task ও সরাসরি সংশোধন</li>
                    <li class="flex items-center gap-2"><span class="text-emerald-600 font-bold">✓</span> মাধ্যম: ${m}</li>
                  </ul>
                  <a href="#vip-demo-form" class="w-full py-3 rounded-full text-center text-sm font-bold btn-secondary">ফ্রি ক্লাস বুক করুন</a>
                </div>

                <div class="rounded-3xl bg-white border-2 border-brand-blue p-7 flex flex-col gap-5 shadow-xl relative">
                  <span class="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-amber-400 text-slate-950 font-bold text-xs shadow">সবচেয়ে বেশি মনোযোগ</span>
                  <div>
                    <h3 class="text-xl font-bold text-slate-900">ওয়ান টু ওয়ান (প্রবাসী / VIP)</h3>
                    <p class="text-xs text-slate-600 mt-1">শিক্ষক শুধু আপনার জন্য ব্যক্তিগতভাবে</p>
                  </div>
                  <div class="text-3xl font-bold text-brand-blue">৳৩০,০০০ <span class="text-xs font-normal text-slate-500">/ সম্পূর্ণ কোর্স</span></div>
                  <ul class="space-y-2.5 text-sm text-slate-700 flex-1">
                    <li class="flex items-center gap-2"><span class="text-emerald-600 font-bold">✓</span> ক্লাসে শুধু ১ জন শিক্ষার্থী</li>
                    <li class="flex items-center gap-2"><span class="text-emerald-600 font-bold">✓</span> নিজের সুবিধামতো সময়ে (${d})</li>
                    <li class="flex items-center gap-2"><span class="text-emerald-600 font-bold">✓</span> কাস্টম লার্নিং প্ল্যান ও ব্যক্তিগত ফিডব্যাক</li>
                    <li class="flex items-center gap-2"><span class="text-emerald-600 font-bold">✓</span> বিশেষ উপযোগী: ${m}</li>
                  </ul>
                  <a href="#vip-demo-form" class="w-full py-3 rounded-full text-center text-sm font-bold btn-primary">ফ্রি ক্লাস বুক করুন</a>
                </div>
              </div>
            </div>
          </section>

          <!-- Clean Dark Royal-Blue Demo Class Booking Split Band -->
          <section id="vip-demo-form" class="vip-pattern-band py-14 sm:py-16">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div class="lg:col-span-5 space-y-5 force-white">
                <h2 class="text-3xl sm:text-4xl font-bold">ফ্রি ডেমো ক্লাস বুক করুন</h2>
                <p class="text-sm text-blue-100 leading-relaxed">শুধু চারটি তথ্য দিন। আমরা হোয়াটসঅ্যাপে যোগাযোগ করে আপনার সুবিধামতো সময়ে ফ্রি ক্লাস ঠিক করে দেব।</p>
                <ul class="space-y-3 text-sm text-blue-50">
                  <li class="flex items-center gap-2.5"><span class="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-xs">✓</span> প্রথম ক্লাসটি সম্পূর্ণ ফ্রি</li>
                  <li class="flex items-center gap-2.5"><span class="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-xs">✓</span> বাসায় বসে লাইভ ক্লাস</li>
                  <li class="flex items-center gap-2.5"><span class="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-xs">✓</span> সরাসরি শিক্ষকের সাথে কথা বলুন</li>
                  <li class="flex items-center gap-2.5"><span class="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-xs">✓</span> পছন্দ হলে তবেই প্যাকেজে ভর্তি</li>
                </ul>
                <div class="pt-2 flex flex-wrap items-center gap-3 text-xs text-blue-100">
                  <span>ফর্ম পূরণ না করে সরাসরি WhatsApp করুন:</span>
                  <a href="https://wa.me/8801947788556" target="_blank" rel="noopener" class="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 font-bold inline-flex items-center gap-1.5 transition">
                    <i data-lucide="message-circle" class="w-4 h-4"></i> 0194 77 88 556
                  </a>
                </div>
              </div>
              <div class="lg:col-span-7">
                <form onsubmit="event.preventDefault(); submitDemo(this);" class="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div><label class="block text-xs font-bold text-slate-700 mb-1">আপনার নাম</label><input required placeholder="পূর্ণ নাম লিখুন" class="w-full px-4 py-3 rounded-xl input-dark text-sm" /></div>
                    <div><label class="block text-xs font-bold text-slate-700 mb-1">বয়স / পেশা</label><input required placeholder="যেমন: ২৫ বছর, চাকরিজীবী" class="w-full px-4 py-3 rounded-xl input-dark text-sm" /></div>
                  </div>
                  <div><label class="block text-xs font-bold text-slate-700 mb-1">দেশ</label><input required placeholder="আপনি যে দেশে থাকেন" class="w-full px-4 py-3 rounded-xl input-dark text-sm" /></div>
                  <div>
                    <label class="block text-xs font-bold text-slate-700 mb-1">আপনার হোয়াটসঅ্যাপ নম্বর</label>
                    <div class="flex gap-2">
                      <span class="px-3 py-3 rounded-xl bg-slate-100 border border-brand-border text-xs font-bold text-black flex items-center shrink-0">+880</span>
                      <input required type="tel" placeholder="017XXXXXXXX" class="flex-1 w-full min-w-0 px-3.5 py-3 rounded-xl input-dark text-sm" />
                    </div>
                  </div>
                  <button type="submit" class="w-full py-3.5 rounded-full text-sm font-bold btn-primary inline-flex items-center justify-center gap-2">
                    <i data-lucide="calendar" class="w-4 h-4"></i> ফ্রি ক্লাস বুক করুন
                  </button>
                </form>
              </div>
            </div>
          </section>

          <!-- Clean FAQ Accordion -->
          <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
            <h2 class="text-2xl sm:text-4xl font-bold text-slate-900 text-center">সাধারণ প্রশ্নোত্তর</h2>
            <div class="space-y-3">
              ${faqs.map(([q, a], idx) => `
                <div class="bg-white rounded-2xl border border-brand-border shadow-sm overflow-hidden">
                  <button type="button" onclick="toggleVipFaq(${idx})" class="w-full px-6 py-4 flex items-center justify-between gap-4 text-left font-bold text-slate-900 text-sm sm:text-base">
                    <span>${q}</span>
                    <i data-lucide="chevron-down" class="w-4 h-4 text-brand-blue shrink-0"></i>
                  </button>
                  <div id="vip-faq-${idx}" class="${idx === 0 ? '' : 'hidden'} px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">${a}</div>
                </div>`).join('')}
            </div>
          </section>
        </div>
      `;
    }

    function viewReading() {
      return `
        <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10 fade-in">
          <div class="space-y-3 max-w-3xl">
            <span class="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-brand-blue/20 text-blue-300 border border-brand-blue/40">ইংলিশ রিডিং কোর্স সিলেবাস</span>
            <h1 class="text-3xl sm:text-4xl font-bold text-white">শূন্য থেকে ইংরেজি রিডিং শিখুন — ১৫টি সহজ ধাপে</h1>
            <p class="text-brand-muted leading-relaxed">ইংরেজি অক্ষর চেনেন কিন্তু শব্দ বা বাক্য পড়তে আটকে যান? ফনিক্স ও সাউন্ড ব্লেন্ডিং পদ্ধতিতে ধাপে ধাপে সাজানো কাঠামো (চূড়ান্ত সিলেবাস প্রতিষ্ঠাতা কর্তৃক যাচাইযোগ্য)।</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${PHONICS_STEPS.map(s => `
              <div class="glass-card rounded-2xl p-5 flex items-start gap-4">
                <div class="w-10 h-10 rounded-xl icon-gloss flex items-center justify-center font-bold text-blue-300 text-sm shrink-0">${s.n}</div>
                <div>
                  <h3 class="font-bold text-white text-base">${s.t}</h3>
                  <p class="text-xs sm:text-sm text-brand-muted mt-1 leading-relaxed">${s.d}</p>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="flex flex-wrap gap-3">
            <button type="button" onclick="openCourseDetail('c-reading-live')" class="px-6 py-3 rounded-xl font-semibold btn-primary text-sm">রিডিং লাইভ কোর্স (৳২,০০০)</button>
            <button type="button" onclick="openCourseDetail('c-reading-recorded')" class="px-6 py-3 rounded-xl font-semibold btn-secondary text-sm">রিডিং রেকর্ডেড কোর্স (৳১,০০০)</button>
          </div>
        </section>
      `;
    }

    function viewSpeakingClub() {
      return `
        <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8 fade-in">
          <div class="space-y-3 max-w-3xl">
            <span class="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-brand-red/20 text-red-300 border border-brand-red/40">উন্নত পর্যায়ের শিক্ষার্থীদের জন্য</span>
            <h1 class="text-3xl sm:text-4xl font-bold text-white">অ্যাডভান্সড ইংলিশ স্পিকিং ক্লাব</h1>
            <p class="text-brand-muted leading-relaxed">যাদের বেসিক ইংরেজি ধারণা আছে কিন্তু বাস্তব আলোচনায় ফ্লুয়েন্সি ও আত্মবিশ্বাস বাড়াতে চান তাদের জন্য। এখানে সাধারণ Self Introduction-এর বদলে গভীর আলোচনা, Cue Card ও বাস্তব কনভারসেশন চর্চা করা হয়।</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            ${[
              ['message-square-text', 'Advanced Speaking Topics', 'সমসাময়িক বিষয়, ক্যারিয়ার, প্রযুক্তি ও সামাজিক প্রসঙ্গে যুক্তিপূর্ণ আলোচনা।'],
              ['users', 'Discussion Sessions', 'গ্রুপ ডিবেট ও অন্যের মতামতের গঠনমূলক জবাব দেওয়ার অনুশীলন।'],
              ['layers', 'Cue Card Questions', 'নির্দিষ্ট সময়ের মধ্যে গুছিয়ে বক্তব্য উপস্থাপনের বাস্তব চর্চা।'],
              ['sparkles', 'Advanced Vocabulary & Phrases', 'স্বাভাবিক ও মানসম্মত ইংরেজিতে ব্যবহৃত শব্দ ও ফ্রেজ।'],
              ['zap', 'Fluency Development', 'থেমে যাওয়া কমানো, স্পষ্ট উচ্চারণ ও কথার গতি বাড়ানো।'],
              ['calendar', 'সময়সূচি ও ফি', '[মূল ওয়েবসাইটে আলাদা ক্লাব ফি পাওয়া যায়নি — যুক্ত হলে এখানে প্রকাশ হবে।]']
            ].map(([ic, t, d]) => `
              <div class="glass-card rounded-2xl p-6 space-y-2.5">
                <div class="w-11 h-11 rounded-xl icon-gloss flex items-center justify-center"><i data-lucide="${ic}" class="w-5 h-5 text-blue-300"></i></div>
                <h3 class="text-lg font-bold text-white">${t}</h3>
                <p class="text-sm text-brand-muted">${d}</p>
              </div>
            `).join('')}
          </div>
          <button type="button" onclick="navigate('contact')" class="px-6 py-3 rounded-xl font-semibold btn-primary text-sm">ক্লাব সম্পর্কে জানতে যোগাযোগ করুন</button>
        </section>
      `;
    }

    function viewBooks() {
      const cfg = getSiteConfig();
      const b = cfg.bookLanding;
      const hasPrice = Number(b.price) > 0;
      const hasOld = Number(b.oldPrice) > Number(b.price) && hasPrice;
      const cover = b.coverImage || ASSETS.pdf;
      const highlights = Array.isArray(b.highlights) ? b.highlights : DEFAULT_SITE_CONFIG.bookLanding.highlights;
      const chapters = Array.isArray(b.chapters) ? b.chapters : DEFAULT_SITE_CONFIG.bookLanding.chapters;
      const saved = hasOld ? Number(b.oldPrice) - Number(b.price) : 0;
      const pct = hasOld ? Math.round((saved / Number(b.oldPrice)) * 100) : 0;
      return `
        <div class="book-pattern-bg min-h-screen pb-24 fade-in">
          <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <!-- Left: Clean Vertical Book Cover -->
              <div class="lg:col-span-3">
                <div class="bg-white p-3 rounded-2xl border border-brand-border shadow-xl sticky top-28">
                  <div class="rounded-xl overflow-hidden aspect-[3/4] bg-slate-100">
                    <img src="${cover}" alt="${b.title}" class="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              <!-- Center: Crisp Book Info + Spec Pills + About + Chapters -->
              <div class="lg:col-span-5 space-y-6">
                <div class="text-xs text-slate-500">বই / <span class="text-brand-blue font-semibold">English Hujur Academy</span></div>
                <span class="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">${b.badge || 'ছাপা বই'}</span>
                <h1 class="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">${b.title}</h1>
                <p class="text-base text-slate-600 leading-relaxed">${b.subtitle}</p>

                <div class="flex items-center gap-3 pt-1">
                  <span class="w-10 h-10 rounded-full bg-brand-blue force-white font-bold inline-flex items-center justify-center shadow">E</span>
                  <div>
                    <div class="text-[11px] text-slate-500">লেখক</div>
                    <div class="text-sm font-bold text-slate-900">${b.author || 'কাওসার আল মামুন'}</div>
                  </div>
                </div>

                <div class="grid grid-cols-3 gap-3">
                  <div class="bg-white rounded-2xl border border-brand-border p-3.5 text-center shadow-sm">
                    <i data-lucide="file-text" class="w-4 h-4 text-brand-blue mx-auto mb-1"></i>
                    <div class="text-[11px] text-slate-500">পৃষ্ঠা</div>
                    <div class="text-xs sm:text-sm font-bold text-slate-900">${b.pages || '[পৃষ্ঠা সংখ্যা]'}</div>
                  </div>
                  <div class="bg-white rounded-2xl border border-brand-border p-3.5 text-center shadow-sm">
                    <i data-lucide="languages" class="w-4 h-4 text-brand-blue mx-auto mb-1"></i>
                    <div class="text-[11px] text-slate-500">ভাষা</div>
                    <div class="text-xs sm:text-sm font-bold text-slate-900">${b.language || 'বাংলা ও ইংরেজি'}</div>
                  </div>
                  <div class="bg-white rounded-2xl border border-brand-border p-3.5 text-center shadow-sm">
                    <i data-lucide="layers" class="w-4 h-4 text-brand-blue mx-auto mb-1"></i>
                    <div class="text-[11px] text-slate-500">বাঁধাই</div>
                    <div class="text-xs sm:text-sm font-bold text-slate-900">${b.binding || 'হার্ডকভার'}</div>
                  </div>
                </div>

                <ul class="space-y-2.5 text-sm text-slate-800">
                  ${highlights.map(h => `<li class="flex items-start gap-2.5"><span class="text-emerald-600 font-bold">✓</span><span>${h}</span></li>`).join('')}
                </ul>

                <div class="bg-white rounded-3xl border border-brand-border p-6 shadow-sm space-y-3">
                  <h2 class="text-lg font-bold text-slate-900 border-l-4 border-brand-blue pl-3">বইটি সম্পর্কে</h2>
                  <p class="text-sm text-black leading-relaxed">${b.subtitle}</p>
                  <div class="rounded-2xl overflow-hidden border border-brand-border shadow-md mt-3"><img src="/assets/img_e90ea8cac8.jpg" alt="SPOKEN ENGLISH বইয়ের সামনে ও পেছনের কভার" class="w-full h-auto object-cover" /></div>
                </div>

                <div class="bg-white rounded-3xl border border-brand-border p-6 shadow-sm space-y-3">
                  <h2 class="text-lg font-bold text-slate-900 border-l-4 border-brand-blue pl-3">বইয়ের সূচিপত্র ও অধ্যায়সমূহ</h2>
                  <div class="space-y-2">
                    ${chapters.map((ch, idx) => `
                      <div class="p-3.5 rounded-xl bg-[#F6F9FE] border border-brand-border flex items-center gap-3 text-sm text-slate-800 font-medium">
                        <span class="px-2 py-0.5 rounded-lg bg-brand-blue/10 text-brand-blue text-xs font-bold">${idx + 1}</span>
                        <span>${ch}</span>
                      </div>`).join('')}
                  </div>
                </div>
              </div>

              <!-- Right: Clean Sticky Order Card -->
              <div class="lg:col-span-4">
                <div class="bg-white rounded-3xl border-2 border-brand-blue/40 p-6 shadow-xl space-y-4 sticky top-28">
                  <div class="text-xs font-semibold text-slate-500">ছাপা বই • মূল্য</div>
                  ${hasPrice
                    ? `<div class="flex items-baseline gap-2.5"><span class="text-3xl font-bold text-slate-900">${formatBDT(b.price)}</span>${hasOld ? `<span class="text-base text-slate-400 line-through">${formatBDT(b.oldPrice)}</span>` : ''}</div>
                       ${hasOld ? `<span class="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">আপনি বাঁচাচ্ছেন ${formatBDT(saved)} (${pct}% ছাড়)</span>` : ''}`
                    : `<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">বইয়ের মূল্য অ্যাডমিন প্যানেল থেকে যুক্ত করলেই এখানে প্রদর্শিত হবে।</div>`}

                  <div class="rounded-2xl bg-[#F6F9FE] border border-brand-border p-3.5 space-y-1.5 text-xs">
                    <div class="font-bold text-slate-800">ডেলিভারি চার্জ</div>
                    <div class="flex justify-between text-black"><span>ঢাকার ভেতরে</span><strong class="text-emerald-800">${Number(b.dhakaDelivery) === 0 ? 'ফ্রি!' : formatBDT(b.dhakaDelivery)}</strong></div>
                    <div class="flex justify-between text-black"><span>ঢাকার বাইরে</span><strong class="text-emerald-800">${Number(b.outsideDelivery) === 0 ? 'ফ্রি!' : formatBDT(b.outsideDelivery)}</strong></div>
                  </div>

                  <button type="button" onclick="navigate('checkout')" class="w-full py-3.5 rounded-full text-sm font-bold btn-primary">
                    অর্ডার করুন
                  </button>
                  <button type="button" onclick="openSampleReader('${b.title}', ['<h4 class=\'font-bold text-lg mb-2\'>নমুনা পৃষ্ঠা ১ — সূচনা</h4><p>ইংরেজি শেখা কঠিন নয়—সঠিক দিকনির্দেশনা ও নিয়মিত অনুশীলন থাকলে বাংলাভাষী যে কেউ সাবলীলভাবে ইংরেজি বলতে ও পড়তে পারেন।</p><p class=\'text-xs mt-4 opacity-75\'>[আপনার বইয়ের আসল নমুনা পৃষ্ঠা এখানে যুক্ত হবে]</p>', '<h4 class=\'font-bold text-lg mb-2\'>নমুনা পৃষ্ঠা ২ — সূচিপত্র প্রিভিউ</h4><ul class=\'list-disc pl-5 space-y-1\'><li>দৈনন্দিন ইংরেজি বাক্য</li><li>উচ্চারণ ও রিডিং কৌশল</li><li>বাস্তব কথোপকথন অনুশীলন</li></ul>', '<h4 class=\'font-bold text-lg mb-2\'>নমুনা পৃষ্ঠা ৩ — অনুশীলনী</h4><p>নিজের ভাষায় আজকের ৩টি ইংরেজি বাক্য লিখুন এবং উচ্চস্বরে ৫ বার পড়ুন।</p>'])" class="w-full py-2.5 rounded-full text-sm font-bold btn-secondary inline-flex items-center justify-center gap-2">
                    <i data-lucide="book-open" class="w-4 h-4 text-brand-blue"></i> কিছু পৃষ্ঠা পড়ে দেখুন
                  </button>

                  <div class="text-center text-xs space-y-1.5 pt-1">
                    <div class="text-emerald-700 font-bold">ক্যাশ অন ডেলিভারি সুবিধা আছে</div>
                    <p class="text-slate-500 leading-relaxed">পণ্য হাতে পেয়ে মূল্য পরিশোধ করার সুযোগ।</p>
                  </div>

                  <div class="border-t border-slate-100 pt-4 space-y-2.5 text-xs text-slate-600">
                    <div class="flex items-center gap-2"><i data-lucide="shield-check" class="w-4 h-4 text-emerald-600"></i> নিরাপদ অনলাইন পেমেন্ট</div>
                    <div class="flex items-center gap-2"><i data-lucide="truck" class="w-4 h-4 text-brand-blue"></i> সারা বাংলাদেশে হোম ডেলিভারি</div>
                    <div class="flex items-center gap-2"><i data-lucide="package-check" class="w-4 h-4 text-brand-blue"></i> বই হাতে পেয়ে টাকা দেওয়ার সুযোগ</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Sticky Bottom Bar (Desktop & Tablet) -->
          <div class="hidden md:block fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-brand-border shadow-[0_-6px_24px_rgba(15,23,42,0.08)]">
            <div class="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <img src="${cover}" alt="${b.title}" class="w-10 h-12 rounded-lg object-cover border border-brand-border" />
                <div class="font-bold text-slate-900 text-sm">${b.title}</div>
              </div>
              <div class="flex items-center gap-4">
                ${hasPrice ? `<div class="flex items-baseline gap-2"><span class="text-xl font-bold text-slate-900">${formatBDT(b.price)}</span>${hasOld ? `<span class="text-xs text-slate-400 line-through">${formatBDT(b.oldPrice)}</span>` : ''}</div>` : ''}
                <button type="button" onclick="navigate('checkout')" class="px-6 py-2.5 rounded-full text-sm font-bold btn-primary">এখনই কিনুন</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function viewPdf() {
      const cats = ['সব', 'স্টাডি রুটিন', 'ক্লাস নোটস', 'পেশাগত ইংরেজি'];
      const filtered = state.pdfCategory === 'সব' ? PAID_PDFS : PAID_PDFS.filter(p => p.category === state.pdfCategory);
      return `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8 fade-in">
          <div class="space-y-2">
            <h1 class="text-3xl sm:text-4xl font-bold text-slate-900">${getSiteConfig().pages.pdf.title}</h1>
            <p class="text-sm sm:text-base text-brand-muted">${getSiteConfig().pages.pdf.subtitle}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${cats.map(cat => `
              <button type="button" onclick="state.pdfCategory='${cat}'; render();" class="px-4 py-2 rounded-xl text-sm font-medium border transition ${state.pdfCategory === cat ? 'bg-brand-blue text-white border-brand-blue' : 'bg-brand-card text-brand-muted border-brand-border hover:text-white'}">${cat}</button>
            `).join('')}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${filtered.map(renderPdfCard).join('')}
          </div>
        </section>
      `;
    }

    function viewFreeResources() {
      const cats = ['সব', 'ভোকাবুলারি', 'রিডিং প্র্যাকটিস', 'স্পিকিং প্রশ্ন', 'উচ্চারণ'];
      const filtered = state.freeCategory === 'সব' ? FREE_RESOURCES : FREE_RESOURCES.filter(r => r.category === state.freeCategory);
      return `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8 fade-in">
          <div class="space-y-2">
            <h1 class="text-3xl sm:text-4xl font-bold text-slate-900">${getSiteConfig().pages.freeResources.title}</h1>
            <p class="text-sm sm:text-base text-brand-muted">${getSiteConfig().pages.freeResources.subtitle}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${cats.map(cat => `
              <button type="button" onclick="state.freeCategory='${cat}'; render();" class="px-4 py-2 rounded-xl text-sm font-medium border transition ${state.freeCategory === cat ? 'bg-brand-blue text-white border-brand-blue' : 'bg-brand-card text-brand-muted border-brand-border hover:text-white'}">${cat}</button>
            `).join('')}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            ${filtered.map(r => `
              <div class="glass-card rounded-2xl p-5 flex flex-col gap-3">
                <div class="flex items-center justify-between">
                  <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">বিনামূল্যে</span>
                  <span class="text-xs text-brand-muted">${r.format}</span>
                </div>
                <h3 class="text-base font-bold text-white leading-snug">${r.name}</h3>
                <p class="text-xs text-brand-muted leading-relaxed flex-1">${r.desc}</p>
                <button type="button" onclick="downloadFree('${r.id}')" class="w-full py-2.5 rounded-xl text-xs font-semibold btn-secondary flex items-center justify-center gap-1.5">
                  <i data-lucide="download" class="w-3.5 h-3.5"></i> বিনামূল্যে ডাউনলোড করুন
                </button>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    function viewAbout() {
      return `
        <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8 fade-in">
          <div class="space-y-3">
            <h1 class="text-3xl sm:text-4xl font-bold text-white">English Hujur Academy সম্পর্কে</h1>
            <p class="text-brand-light/90 leading-relaxed">বাংলাভাষী মানুষের ইংরেজি শেখার ভয় দূর করা এবং সহজ, কার্যকর ও বাস্তবভিত্তিক পদ্ধতিতে তাদের ইংরেজিতে যোগাযোগ করার আত্মবিশ্বাস তৈরি করাই আমাদের মূল লক্ষ্য।</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div class="glass-card rounded-2xl p-6 space-y-2">
              <h2 class="text-xl font-bold text-white">আমাদের লক্ষ্য (Mission)</h2>
              <p class="text-sm text-brand-muted leading-relaxed">শুধু Grammar মুখস্থ নয়, বরং সহজ বাংলায় Reading, Writing, Listening ও Speaking—এই চারটি দক্ষতা চর্চার মাধ্যমে শিক্ষার্থীদের বাস্তব জীবনে দক্ষ করে তোলা।</p>
            </div>
            <div class="glass-card rounded-2xl p-6 space-y-2">
              <h2 class="text-xl font-bold text-white">আমাদের স্বপ্ন (Vision)</h2>
              <p class="text-sm text-brand-muted leading-relaxed">দেশ ও প্রবাসের বাংলাভাষী শিক্ষার্থীদের জন্য একটি আধুনিক, সুশৃঙ্খল ও নির্ভরযোগ্য অনলাইন লার্নিং প্ল্যাটফর্ম গড়ে তোলা।</p>
            </div>
          </div>
          <div class="glass-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
            <div class="w-20 h-20 rounded-2xl icon-gloss flex items-center justify-center shrink-0"><i data-lucide="user-check" class="w-10 h-10 text-blue-300"></i></div>
            <div class="space-y-2">
              <h2 class="text-2xl font-bold text-white">প্রতিষ্ঠাতা: কাওসার আল মামুন</h2>
              <p class="text-sm text-blue-300 font-medium">ইংরেজি শিক্ষক, হাফেজ ও One-to-One Personal English Coach</p>
              <p class="text-sm text-brand-muted leading-relaxed">তিনি সহজ ও বাস্তবভিত্তিক পদ্ধতিতে ইংরেজি শেখানোর ওপর গুরুত্ব দেন। <span class="text-amber-300/90">[বিস্তারিত শিক্ষাজীবন ও নিশ্চিত অভিজ্ঞতার তথ্য এখানে যুক্ত করা হবে — কোনো ভুয়া ডিগ্রি বা সনদ যোগ করা হয়নি।]</span></p>
            </div>
          </div>
        </section>
      `;
    }

    function viewContact() {
      return `
        <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8 fade-in">
          <div class="space-y-2">
            <h1 class="text-3xl sm:text-4xl font-bold text-white">আমাদের সাথে যোগাযোগ করুন</h1>
            <p class="text-sm text-brand-muted">কোর্স ভর্তি, ওয়ান-টু-ওয়ান কোচিং, বই বা পিডিএফ সম্পর্কে যেকোনো প্রশ্নে আমাদের লিখুন।</p>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div class="lg:col-span-5 glass-card rounded-2xl p-6 space-y-4">
              <h2 class="text-xl font-bold text-white">সরাসরি যোগাযোগ</h2>
              <div class="space-y-3 text-sm text-brand-muted">
                <div class="flex items-start gap-3"><i data-lucide="phone" class="w-4 h-4 text-blue-400 mt-1"></i><div><div class="text-white font-medium">কল / WhatsApp</div><div>0194 77 88 556</div><div>01627-726956</div></div></div>
                <div class="flex items-start gap-3"><i data-lucide="mail" class="w-4 h-4 text-blue-400 mt-1"></i><div><div class="text-white font-medium">ইমেইল</div><div>englishhujuracademy@gmail.com</div></div></div>
                <div class="flex items-start gap-3"><i data-lucide="map-pin" class="w-4 h-4 text-blue-400 mt-1"></i><div><div class="text-white font-medium">ঠিকানা (যাচাইযোগ্য)</div><div>Haji Badsha Mia Road, Meher Khan Market, Demra / Mautail, Dhaka-1362</div></div></div>
              </div>
            </div>
            <div class="lg:col-span-7 glass-card rounded-2xl p-6">
              <form onsubmit="event.preventDefault(); submitContact(this);" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><label class="block text-sm mb-1">পূর্ণ নাম</label><input required placeholder="আপনার নাম লিখুন" class="w-full px-4 py-2.5 rounded-xl input-dark text-sm" /></div>
                  <div><label class="block text-sm mb-1">মোবাইল নম্বর</label><input required placeholder="01XXXXXXXXX" class="w-full px-4 py-2.5 rounded-xl input-dark text-sm" /></div>
                </div>
                <div><label class="block text-sm mb-1">বিষয় নির্বাচন</label>
                  <select class="w-full px-4 py-2.5 rounded-xl input-dark text-sm">
                    <option>কোর্স ভর্তি</option><option>ওয়ান-টু-ওয়ান কোচিং</option><option>বই অর্ডার</option><option>পিডিএফ ডাউনলোড</option><option>অন্যান্য</option>
                  </select>
                </div>
                <div><label class="block text-sm mb-1">বার্তা</label><textarea rows="4" required placeholder="আপনার প্রশ্ন বা বার্তা বিস্তারিত লিখুন" class="w-full px-4 py-2.5 rounded-xl input-dark text-sm"></textarea></div>
                <button type="submit" class="px-6 py-3 rounded-xl font-semibold btn-primary text-sm">বার্তা পাঠান</button>
              </form>
            </div>
          </div>
        </section>
      `;
    }

    function viewCart() {
      const subtotal = state.cart.reduce((s, i) => s + i.price * (i.qty || 1), 0);
      const discount = Math.round(subtotal * (state.couponDiscount / 100));
      const total = Math.max(0, subtotal - discount);
      return `
        <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6 fade-in">
          <h1 class="text-3xl font-bold text-white">আপনার শপিং কার্ট</h1>
          ${state.cart.length === 0 ? `
            <div class="glass-card rounded-2xl p-10 text-center space-y-4">
              <i data-lucide="shopping-cart" class="w-12 h-12 text-brand-muted mx-auto"></i>
              <p class="text-brand-muted">আপনার কার্টটি এখন খালি। কোর্স বা PDF যোগ করে শুরু করুন।</p>
              <div class="flex justify-center gap-3">
                <button type="button" onclick="navigate('courses')" class="px-5 py-2.5 rounded-xl font-semibold btn-primary text-sm">কোর্স দেখুন</button>
                <button type="button" onclick="navigate('pdf')" class="px-5 py-2.5 rounded-xl font-semibold btn-secondary text-sm">পিডিএফ দেখুন</button>
              </div>
            </div>
          ` : `
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div class="lg:col-span-8 space-y-3">
                ${state.cart.map(item => `
                  <div class="glass-card rounded-2xl p-4 flex items-center gap-4">
                    <img src="${item.image}" alt="${item.name}" class="w-20 h-16 rounded-xl object-cover shrink-0 border border-brand-border" />
                    <div class="flex-1 min-w-0">
                      <div class="text-xs text-blue-400">${item.typeLabel}</div>
                      <div class="font-bold text-white text-sm sm:text-base truncate">${item.name}</div>
                      <div class="text-sm text-brand-light font-semibold mt-0.5">${formatBDT(item.price)}</div>
                    </div>
                    <button type="button" onclick="removeFromCart('${item.id}')" class="w-9 h-9 rounded-lg btn-danger flex items-center justify-center shrink-0" aria-label="মুছে ফেলুন"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                  </div>
                `).join('')}
              </div>
              <div class="lg:col-span-4 glass-card rounded-2xl p-5 space-y-4 h-fit">
                <h2 class="text-lg font-bold text-white">অর্ডার সারসংক্ষেপ</h2>
                <div class="flex gap-2">
                  <input id="coupon-input" placeholder="কুপন (যেমন: HUJUR10)" value="${state.couponCode}" class="flex-1 px-3 py-2 rounded-xl input-dark text-xs" />
                  <button type="button" onclick="applyCoupon()" class="px-3.5 py-2 rounded-xl text-xs font-semibold btn-secondary">প্রয়োগ</button>
                </div>
                <div class="space-y-2 text-sm border-t border-brand-border pt-3">
                  <div class="flex justify-between text-brand-muted"><span>উপ-মোট</span><span>${formatBDT(subtotal)}</span></div>
                  <div class="flex justify-between text-brand-muted"><span>ডেলিভারি চার্জ</span><span>${formatBDT(0)}</span></div>
                  ${discount > 0 ? `<div class="flex justify-between text-emerald-400"><span>কুপন ছাড় (${state.couponDiscount}%)</span><span>-${formatBDT(discount)}</span></div>` : ''}
                  <div class="flex justify-between text-white font-bold text-lg border-t border-brand-border pt-2"><span>সর্বমোট</span><span>${formatBDT(total)}</span></div>
                </div>
                <button type="button" onclick="navigate('checkout')" class="w-full py-3 rounded-xl font-semibold btn-primary text-sm">চেকআউটে এগিয়ে যান</button>
              </div>
            </div>
          `}
        </section>
      `;
    }

    function viewCheckout() {
      const cfg = getSiteConfig();
      const b = cfg.bookLanding;
      const qty = window.bookQty || 1;
      const pay = window.bookPayment || 'cod';
      const hasCart = state.cart.length > 0;
      const cartSubtotal = state.cart.reduce((s, x) => s + Number(x.price || 0), 0);
      const itemTitle = hasCart ? state.cart.map(x => x.name).join(', ') : b.title;
      const unitPrice = hasCart ? cartSubtotal : (Number(b.price) || 0);
      const subtotal = hasCart ? cartSubtotal : unitPrice * qty;
      const delivery = hasCart ? 0 : Number(b.dhakaDelivery ?? 0);
      const total = subtotal + delivery;
      const thumb = hasCart ? (state.cart[0].image || ASSETS.pdf) : (b.coverImage || ASSETS.pdf);

      return `
        <section class="book-pattern-bg py-8 sm:py-14 fade-in overflow-x-hidden">
          <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div>
              <h1 class="text-2xl sm:text-4xl font-bold text-black">অর্ডার সম্পন্ন করুন</h1>
              <p class="text-sm text-slate-900 mt-1">
                ${hasCart ? 'নাম, মোবাইল নম্বর ও ইমেইল দিন — অনলাইন পেমেন্ট সম্পন্ন হলেই ইমেইলে PDF ও কোর্সের অ্যাক্সেস চলে যাবে।' : 'কোথায় পাঠাব জানিয়ে দিন। পেমেন্ট অনলাইনে অথবা বই হাতে পেয়ে।'}
              </p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              <!-- Left Clean Checkout Form -->
              <form onsubmit="handleCheckout(event)" class="lg:col-span-7 bg-white rounded-3xl border border-brand-border p-5 sm:p-8 shadow-lg space-y-6 w-full min-w-0 overflow-hidden">
                <div class="space-y-4">
                  <h2 class="text-xl font-bold text-black">আপনার তথ্য</h2>
                  <div>
                    <label class="block text-xs font-bold text-black mb-1">আপনার নাম *</label>
                    <input name="name" required placeholder="যেমন: আব্দুল্লাহ আল মামুন" class="w-full min-w-0 px-4 py-3 rounded-xl input-dark text-sm" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-black mb-1">মোবাইল নম্বর *</label>
                    <div class="flex items-stretch gap-2 w-full min-w-0">
                      <span class="px-3 py-3 rounded-xl bg-slate-100 border border-brand-border text-xs font-bold text-black flex items-center justify-center shrink-0">+880</span>
                      <input name="phone" type="tel" required placeholder="017XXXXXXXX" class="flex-1 w-full min-w-0 px-3.5 py-3 rounded-xl input-dark text-sm" />
                    </div>
                    <p class="text-[11px] text-slate-800 mt-1">এই নম্বর দিয়েই পরে লগইন করে কোর্স ও অর্ডার স্ট্যাটাস পাবেন।</p>
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-black mb-1">ইমেইল ঠিকানা ${hasCart ? '*' : '(ঐচ্ছিক)'}</label>
                    <input name="email" type="email" ${hasCart ? 'required' : ''} placeholder="example@gmail.com" class="w-full min-w-0 px-4 py-3 rounded-xl input-dark text-sm" />
                    ${hasCart ? `<p class="text-[11px] text-blue-800 font-semibold mt-1">পেমেন্ট নিশ্চিত হলেই আপনার এই ইমেইলে PDF / কোর্সের অ্যাক্সেস লিংক পাঠানো হবে।</p>` : ''}
                  </div>
                </div>

                ${!hasCart ? `
                <div class="border-t border-slate-200 pt-6 space-y-4">
                  <h2 class="text-xl font-bold text-black">ডেলিভারির ঠিকানা</h2>
                  <div>
                    <label class="block text-xs font-bold text-black mb-1">পূর্ণ ঠিকানা *</label>
                    <textarea name="address" required rows="3" placeholder="পাড়া/মহল্লা, গ্রাম, থানা, জেলা" class="w-full min-w-0 px-4 py-3 rounded-xl input-dark text-sm"></textarea>
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-black mb-1">বিকল্প মোবাইল নম্বর (ঐচ্ছিক)</label>
                    <input name="altPhone" type="tel" placeholder="01XXXXXXXXX" class="w-full min-w-0 px-4 py-3 rounded-xl input-dark text-sm" />
                  </div>
                  <div>
                    <label class="block text-xs font-bold text-black mb-1.5">কয় কপি</label>
                    <div class="inline-flex items-center gap-2">
                      <button type="button" onclick="window.bookQty=Math.max(1,(window.bookQty||1)-1); render();" class="w-10 h-10 rounded-xl border border-brand-border bg-white font-bold text-lg hover:bg-slate-50">−</button>
                      <span class="w-12 h-10 rounded-xl border border-brand-border bg-white font-bold flex items-center justify-center">${qty}</span>
                      <button type="button" onclick="window.bookQty=(window.bookQty||1)+1; render();" class="w-10 h-10 rounded-xl border border-brand-border bg-white font-bold text-lg hover:bg-slate-50">+</button>
                    </div>
                  </div>
                </div>
                ` : ''}

                <div class="border-t border-slate-200 pt-6 space-y-4">
                  <div class="flex items-center justify-between flex-wrap gap-2">
                    <h2 class="text-xl font-bold text-black">পেমেন্ট পদ্ধতি</h2>
                    ${hasCart ? `<span class="px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold border border-blue-300">শুধুমাত্র অনলাইন পেমেন্ট</span>` : ''}
                  </div>
                  ${hasCart ? `
                    <div class="p-4 rounded-2xl border-2 border-brand-blue bg-blue-50/90">
                      <div class="flex items-center gap-2.5 font-bold text-black text-sm">
                        <span class="w-4 h-4 rounded-full border-2 border-brand-blue bg-brand-blue inline-block shrink-0"></span>
                        অনলাইনে পেমেন্ট (বিকাশ, নগদ, রকেট বা কার্ডে)
                      </div>
                      <p class="text-xs text-black mt-1.5 pl-6">অনলাইন পেমেন্ট নিশ্চিত হলেই আপনার ইমেইল ও ড্যাশবোর্ডে সাথে সাথে অ্যাক্সেস পেয়ে যাবেন।</p>
                    </div>
                  ` : `
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button type="button" onclick="window.bookPayment='cod'; render();" class="p-4 rounded-2xl border-2 text-left transition ${pay === 'cod' ? 'border-brand-blue bg-blue-50/80' : 'border-brand-border bg-white'}">
                        <div class="flex items-center gap-2 font-bold text-black text-sm">
                          <span class="w-4 h-4 rounded-full border-2 ${pay === 'cod' ? 'border-brand-blue bg-brand-blue' : 'border-slate-400'} shrink-0"></span>
                          ক্যাশ অন ডেলিভারি
                        </div>
                        <div class="text-xs text-black mt-1 pl-6">শুধুমাত্র হার্ডকপি বই হাতে পেয়ে টাকা দিন</div>
                      </button>
                      <button type="button" onclick="window.bookPayment='online'; render();" class="p-4 rounded-2xl border-2 text-left transition ${pay === 'online' ? 'border-brand-blue bg-blue-50/80' : 'border-brand-border bg-white'}">
                        <div class="flex items-center gap-2 font-bold text-black text-sm">
                          <span class="w-4 h-4 rounded-full border-2 ${pay === 'online' ? 'border-brand-blue bg-brand-blue' : 'border-slate-400'} shrink-0"></span>
                          অনলাইনে পেমেন্ট
                        </div>
                        <div class="text-xs text-black mt-1 pl-6">বিকাশ, নগদ, রকেট বা কার্ডে</div>
                      </button>
                    </div>
                  `}
                  <button type="submit" class="w-full py-3.5 rounded-full text-base font-bold btn-primary">${hasCart ? 'অনলাইনে পেমেন্ট ও অর্ডার সম্পন্ন করুন' : 'অর্ডার কনফার্ম করুন'}</button>
                  <p class="text-xs text-black">${hasCart ? 'পেমেন্ট নিশ্চিত হলে আপনার ইমেইল ও মোবাইল নম্বরে কনফার্মেশন পাঠানো হবে।' : 'অর্ডারের পর আমাদের টিম ফোন করে কনফার্ম করবে।'}</p>
                </div>
              </form>

              <!-- Right Sticky Order Summary -->
              <aside class="lg:col-span-5 w-full min-w-0">
                <div class="bg-white rounded-3xl border border-brand-border p-5 sm:p-6 shadow-lg space-y-5 sticky top-28">
                  <h2 class="text-xl font-bold text-black">অর্ডারের বিবরণ</h2>
                  <div class="flex items-start gap-3.5">
                    <img src="${thumb}" alt="${itemTitle}" class="w-16 h-20 rounded-xl object-cover border border-brand-border shrink-0" />
                    <div class="space-y-1 min-w-0">
                      <div class="font-bold text-black text-sm leading-snug break-words">${itemTitle}</div>
                      <div class="text-xs text-slate-800">${hasCart ? 'ডিজিটাল অর্ডার (ইমেইল ও ড্যাশবোর্ডে ডেলিভারি)' : `ছাপা বই • ${qty} কপি`}</div>
                    </div>
                  </div>
                  <div class="border-t border-slate-200 pt-4 space-y-2.5 text-sm">
                    <div class="flex justify-between text-black"><span>মূল্য</span><strong class="text-black">${formatBDT(subtotal)}</strong></div>
                    ${!hasCart ? `<div class="flex justify-between text-black"><span>ডেলিভারি চার্জ</span><strong class="text-emerald-800">${delivery === 0 ? 'সারা বাংলাদেশে ফ্রি!' : formatBDT(delivery)}</strong></div>` : ''}
                    <div class="border-t border-dashed border-slate-300 pt-3 flex justify-between items-baseline">
                      <span class="font-bold text-black">মোট</span>
                      <span class="text-2xl font-bold text-brand-blue">${formatBDT(total)}</span>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      `;
    }

        async function handleCheckout(e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const hasCart = state.cart.length > 0;
      const items = hasCart
        ? state.cart.map(i => ({ type: i.type, id: i.id, qty: i.qty || 1 }))
        : [{ type: 'book', id: 'spoken-english-hardcopy', qty: window.bookQty || 1 }];
      const payload = {
        name: fd.get('name') || '',
        phone: fd.get('phone') || '',
        email: fd.get('email') || '',
        altPhone: fd.get('altPhone') || '',
        address: fd.get('address') || '',
        paymentMethod: hasCart ? 'online' : (window.bookPayment || 'cod'),
        couponCode: state.couponDiscount ? state.couponCode : '',
        items
      };
      try {
        const data = await api('/api/orders', { method: 'POST', body: payload });
        state.lastOrder = data.order;
        state.orders.unshift(data.order);
        state.cart = [];
        state.couponDiscount = 0;
        state.couponCode = '';
        window.bookQty = 1;
        saveCart();
        updateHeader();
        showToast(`অর্ডার ${data.order.id} সফলভাবে গ্রহণ করা হয়েছে!`, 'success');
        navigate('order-confirmation');
      } catch (err) {
        showToast(err.message, 'error');
      }
    }

    function viewOrderConfirmation() {
      const o = state.lastOrder;
      return `
        <section class="max-w-2xl mx-auto px-4 py-14 fade-in">
          <div class="glass-card rounded-3xl p-8 text-center space-y-5">
            <div class="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto"><i data-lucide="check-circle-2" class="w-9 h-9 text-emerald-400"></i></div>
            <h1 class="text-2xl sm:text-3xl font-bold text-white">আপনার অর্ডার গ্রহণ করা হয়েছে!</h1>
            ${o ? `<p class="text-sm text-brand-muted">অর্ডার নম্বর: <strong class="text-white">${o.id}</strong> • মোট: <strong class="text-white">${formatBDT(o.total)}</strong> • অবস্থা: <span class="text-amber-300">${o.status}</span></p>` : ''}
            <div class="bg-brand-deep/80 border border-emerald-500/35 rounded-xl p-4 text-xs sm:text-sm text-emerald-200 flex items-center justify-center gap-2">
              <i data-lucide="mail-check" class="w-4 h-4 shrink-0"></i>
              <span>আপনার ইমেইল ও মোবাইলে (SMS) নিশ্চিতকরণ বার্তা ও কোর্স অ্যাক্সেস লিংক পাঠানো হয়েছে (ব্যাকএন্ড সংযুক্ত হলে লাইভ চলবে)।</span>
            </div>
            <div class="flex flex-wrap justify-center gap-3 pt-2">
              <button type="button" onclick="navigate('home')" class="px-5 py-2.5 rounded-xl font-semibold btn-secondary text-sm">হোমে ফিরুন</button>
              <button type="button" onclick="goToDashboard('courses')" class="px-5 py-2.5 rounded-xl font-semibold btn-primary text-sm">কোর্স ড্যাশবোর্ডে যান →</button>
            </div>
          </div>
        </section>
      `;
    }


    state.player = { playing: false, speed: 1, controlsVisible: true, activeClass: 1, openDay: 1, muted: false };
    let _playerHideTimer = null;

    function togglePlayerControls(forceShow) {
      if (typeof forceShow === 'boolean') {
        state.player.controlsVisible = forceShow;
      } else {
        state.player.controlsVisible = !state.player.controlsVisible;
      }
      const ov = document.getElementById('eha-player-controls');
      if (ov) ov.style.opacity = state.player.controlsVisible ? '1' : '0';
      if (ov) ov.style.pointerEvents = state.player.controlsVisible ? 'auto' : 'none';
      clearTimeout(_playerHideTimer);
      if (state.player.playing && state.player.controlsVisible) {
        _playerHideTimer = setTimeout(() => {
          state.player.controlsVisible = false;
          const el = document.getElementById('eha-player-controls');
          if (el) { el.style.opacity = '0'; el.style.pointerEvents = 'none'; }
        }, 1800);
      }
    }

    function togglePlayClass() {
      state.player.playing = !state.player.playing;
      const btnIcon = document.getElementById('eha-play-icon');
      const stateBadge = document.getElementById('eha-play-status');
      if (btnIcon) btnIcon.setAttribute('data-lucide', state.player.playing ? 'pause' : 'play');
      if (stateBadge) stateBadge.textContent = state.player.playing ? 'চলছে (টেনে দেখা বন্ধ)' : 'বিরতি';
      if (window.lucide) lucide.createIcons();
      if (state.player.playing) {
        // Immediately hide frame controls for distraction-free viewing
        state.player.controlsVisible = false;
        const ov = document.getElementById('eha-player-controls');
        if (ov) { ov.style.opacity = '0'; ov.style.pointerEvents = 'none'; }
      } else {
        togglePlayerControls(true);
      }
    }

    function cycleSpeed() {
      const speeds = [0.75, 1, 1.25, 1.5, 2];
      const next = speeds[(speeds.indexOf(state.player.speed) + 1) % speeds.length];
      state.player.speed = next;
      const spEl = document.getElementById('eha-speed-label');
      if (spEl) spEl.textContent = next + 'x';
      showToast(`ভিডিও স্পিড ${next}x করা হয়েছে`, 'info');
    }

    function togglePlayerFullscreen() {
      const wrap = document.getElementById('eha-player-wrap');
      if (!wrap) return;
      if (!document.fullscreenElement) {
        if (wrap.requestFullscreen) {
          wrap.requestFullscreen().then(() => {
            if (screen.orientation && screen.orientation.lock) {
              screen.orientation.lock('landscape').catch(() => {});
            }
          }).catch(() => {});
        }
      } else {
        document.exitFullscreen().catch(() => {});
      }
    }

    function viewStudentDashboard() {
      if (!state.user) {
        return `<section class="max-w-xl mx-auto px-4 py-16 text-center space-y-4 fade-in"><h1 class="text-2xl font-bold text-white">স্টুডেন্ট ড্যাশবোর্ড</h1><p class="text-brand-muted text-sm">আপনার কোর্স, ক্লাস লিংক, হোমওয়ার্ক ও কেনা PDF দেখতে লগইন করুন।</p><button type="button" onclick="openAuthModal('login')" class="px-6 py-3 rounded-xl font-semibold btn-primary">লগইন করুন</button></section>`;
      }
      const tabs = [
        ['overview', 'ওভারভিউ', 'layout-dashboard'],
        ['courses', 'আমার কোর্স', 'book-open'],
        ['schedule', 'ক্লাস সময়সূচি', 'calendar'],
        ['homework', 'হোমওয়ার্ক', 'clipboard-check'],
        ['materials', 'লার্নিং ম্যাটেরিয়ালস', 'file-lock-2'],
        ['payments', 'পেমেন্ট ইতিহাস', 'credit-card']
      ];
      return `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 fade-in">
          <div class="flex flex-col lg:flex-row gap-6">
            <aside class="lg:w-64 shrink-0 glass-card rounded-2xl p-4 h-fit space-y-1.5">
              <div class="px-3 pb-3 mb-2 border-b border-brand-border">
                <div class="text-white font-bold">${state.user.name}</div>
                <div class="text-xs text-brand-muted truncate">${state.user.email}</div>
              </div>
              ${tabs.map(([id, label, ic]) => `
                <button type="button" onclick="state.studentTab='${id}'; render();" class="w-full px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2.5 transition ${state.studentTab === id ? 'bg-brand-blue text-white' : 'text-brand-muted hover:text-white hover:bg-white/5'}">
                  <i data-lucide="${ic}" class="w-4 h-4"></i> ${label}
                </button>
              `).join('')}
            </aside>
            <div class="flex-1 space-y-6">
              ${state.studentTab === 'courses' ? `
                <div class="space-y-5">
                  <div class="glass-card rounded-2xl overflow-hidden">
                    <!-- Custom Branded Distraction-Free Video Player -->
                    <div id="eha-player-wrap" onclick="togglePlayerControls()" class="relative aspect-video bg-[#0C1629] select-none overflow-hidden cursor-pointer group">
                      <img src="${ASSETS.hero}" alt="Class Video" class="w-full h-full object-cover opacity-55" />
                      <!-- Top subtle brand watermark (NO YouTube title / subscribe / share!) -->
                      <div class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-brand-navy/80 border border-white/10 text-[11px] font-semibold text-blue-200 pointer-events-none">
                        English Hujur Academy • ক্লাস ${state.player.activeClass}
                      </div>
                      <div id="eha-play-status" class="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-brand-navy/80 border border-white/10 text-[11px] text-emerald-300 pointer-events-none">
                        ${state.player.playing ? 'চলছে (টেনে দেখা বন্ধ)' : 'বিরতি'}
                      </div>
                      <!-- Custom Controls Overlay (fades out immediately on play/tap) -->
                      <div id="eha-player-controls" onclick="event.stopPropagation()" class="absolute inset-0 bg-black/35 flex flex-col justify-between p-4 transition-opacity duration-200" style="opacity:${state.player.controlsVisible ? '1' : '0'}; pointer-events:${state.player.controlsVisible ? 'auto' : 'none'};">
                        <div></div>
                        <div class="flex items-center justify-center">
                          <button type="button" onclick="togglePlayClass()" class="w-16 h-16 rounded-full btn-primary flex items-center justify-center shadow-2xl" aria-label="প্লে/পজ">
                            <i id="eha-play-icon" data-lucide="${state.player.playing ? 'pause' : 'play'}" class="w-7 h-7"></i>
                          </button>
                        </div>
                        <div class="flex items-center justify-between gap-2 bg-brand-navy/85 backdrop-blur-md border border-white/10 rounded-xl px-3.5 py-2">
                          <div class="text-[11px] text-brand-muted flex items-center gap-1.5">
                            <i data-lucide="shield-check" class="w-3.5 h-3.5 text-blue-400"></i>
                            <span>সিকিউর ক্লাস প্লেয়ার (Seek Disabled)</span>
                          </div>
                          <div class="flex items-center gap-2">
                            <button type="button" onclick="cycleSpeed()" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white" title="স্পিড পরিবর্তন">
                              <span id="eha-speed-label">${state.player.speed}x</span>
                            </button>
                            <button type="button" onclick="togglePlayerFullscreen()" class="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white" title="ফুলস্ক্রিন ও রোটেট">
                              <i data-lucide="maximize" class="w-4 h-4"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="p-5 border-t border-brand-border">
                      <h2 class="text-lg sm:text-xl font-bold text-white">Special Spoken English – Batch-09 (Recorded Course)</h2>
                      <p class="text-xs text-brand-muted mt-1">ক্লাসের ওপর ট্যাপ করলেই কন্ট্রোল ফ্রেম সাথে সাথে হাইড হবে। মোবাইলে ফুলস্ক্রিন বাটনে চাপলে ল্যান্ডস্কেপে রোটেট হবে।</p>
                    </div>
                  </div>

                  <!-- Course Syllabus Accordion (matching user screenshot 84107.jpg) -->
                  <div class="glass-card rounded-2xl p-5 space-y-3">
                    <div class="flex items-center justify-between">
                      <h3 class="font-bold text-white text-base flex items-center gap-2"><i data-lucide="book-open" class="w-4 h-4 text-blue-400"></i> কোর্স সিলেবাস</h3>
                      <span class="px-3 py-1 rounded-full text-xs font-semibold bg-brand-blue/20 text-blue-300 border border-brand-blue/40">২৮টি ক্লাস</span>
                    </div>
                    ${[1, 2, 3, 4, 5].map(day => `
                      <div class="border border-brand-border rounded-xl overflow-hidden bg-brand-deep/50">
                        <button type="button" onclick="state.player.openDay = state.player.openDay === ${day} ? 0 : ${day}; render();" class="w-full px-4 py-3 flex items-center justify-between text-left">
                          <div class="flex items-center gap-2.5">
                            <span class="px-2.5 py-0.5 rounded-md bg-brand-surface text-[11px] font-semibold text-blue-300">Class ${day}</span>
                            <span class="font-semibold text-white text-sm">Day-0${day}</span>
                          </div>
                          <i data-lucide="${state.player.openDay === day ? 'chevron-up' : 'chevron-down'}" class="w-4 h-4 text-brand-muted"></i>
                        </button>
                        ${state.player.openDay === day ? `
                          <div class="px-4 pb-3 space-y-2 border-t border-brand-border/60 pt-3">
                            <button type="button" onclick="state.player.activeClass=${day}; state.player.playing=false; state.player.controlsVisible=true; render(); showToast('Class ${day} প্লেয়ারে লোড হয়েছে।','info');" class="w-full p-3 rounded-xl border ${state.player.activeClass === day ? 'border-brand-blue bg-brand-blue/15' : 'border-brand-border bg-brand-card'} flex items-center justify-between text-left">
                              <span class="flex items-center gap-2.5 text-sm font-medium text-white"><i data-lucide="play-circle" class="w-4 h-4 text-blue-400"></i> ভিডিও লেকচার</span>
                              <span class="text-xs font-semibold text-blue-300">${state.player.activeClass === day ? 'Now Playing' : 'দেখুন'}</span>
                            </button>
                            <button type="button" onclick="showToast('লেকচার শিট PDF নিরাপদ Signed Link-এ খোলা হচ্ছে (ডেমো)।','success')" class="w-full p-3 rounded-xl border border-brand-border bg-brand-card flex items-center justify-between text-left">
                              <span class="flex items-center gap-2.5 text-sm text-brand-light"><i data-lucide="paperclip" class="w-4 h-4 text-brand-muted"></i> লেকচার শিট / PDF</span>
                              <span class="px-2.5 py-0.5 rounded-md bg-brand-surface text-xs text-blue-300">Preview</span>
                            </button>
                          </div>
                        ` : ''}
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : state.studentTab === 'overview' ? `
                <div class="glass-card rounded-2xl p-6"><h1 class="text-xl sm:text-2xl font-bold text-white">আসসালামু আলাইকুম, ${state.user.name}!</h1><p class="text-sm text-brand-muted mt-1">আজ আপনার ইংরেজি অনুশীলনের অগ্রগতি ও ক্লাসের তথ্য নিচে দেওয়া হলো।</p></div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div class="glass-card rounded-2xl p-4"><div class="text-xs text-brand-muted">চলমান কোর্স</div><div class="text-2xl font-bold text-white mt-1">${state.user.enrolled.length}</div></div>
                  <div class="glass-card rounded-2xl p-4"><div class="text-xs text-brand-muted">পরবর্তী ক্লাস</div><div class="text-base font-bold text-blue-300 mt-1.5">রাত ৯:০০টা</div></div>
                  <div class="glass-card rounded-2xl p-4"><div class="text-xs text-brand-muted">বাকি হোমওয়ার্ক</div><div class="text-2xl font-bold text-amber-300 mt-1">${state.user.homeworkSubmitted ? '০' : '১'}</div></div>
                  <div class="glass-card rounded-2xl p-4"><div class="text-xs text-brand-muted">কেনা PDF</div><div class="text-2xl font-bold text-emerald-400 mt-1">${state.user.purchasedPdfs.length}</div></div>
                </div>
              ` : state.studentTab === 'homework' ? `
                <div class="glass-card rounded-2xl p-6 space-y-4">
                  <h2 class="text-xl font-bold text-white">হোমওয়ার্ক সাবমিশন</h2>
                  <div class="bg-brand-deep/80 border border-brand-border rounded-xl p-4 space-y-2">
                    <div class="font-semibold text-white">দৈনন্দিন কথোপকথন অনুশীলন (১০টি বাক্য)</div>
                    <p class="text-xs text-brand-muted">অবস্থা: ${state.user.homeworkSubmitted ? '<span class="text-emerald-400 font-semibold">জমা দেওয়া হয়েছে</span>' : '<span class="text-amber-300 font-semibold">বাকি আছে</span>'}</p>
                    <textarea rows="3" placeholder="আপনার উত্তর এখানে লিখুন..." class="w-full px-3.5 py-2.5 rounded-xl input-dark text-sm"></textarea>
                    <button type="button" onclick="submitHomework()" class="px-5 py-2.5 rounded-xl text-sm font-semibold btn-primary">হোমওয়ার্ক জমা দিন</button>
                  </div>
                </div>
              ` : state.studentTab === 'materials' ? `
                <div class="glass-card rounded-2xl p-6 space-y-4">
                  <h2 class="text-xl font-bold text-white">লার্নিং ম্যাটেরিয়ালস ও কেনা PDF</h2>
                  <div class="bg-brand-deep/80 border border-brand-border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div class="font-semibold text-white">৩০ দিনে ইংরেজি শেখার প্র্যাকটিক্যাল রুটিন | PDF</div>
                      <div class="text-xs text-brand-muted">নিরাপদ Signed Link (Public URL নয়)</div>
                    </div>
                    <button type="button" onclick="downloadPaidPdf('pdf-30day')" class="px-4 py-2 rounded-xl text-xs font-semibold btn-primary">নিরাপদে ডাউনলোড করুন</button>
                  </div>
                </div>
              ` : `
                <div class="glass-card rounded-2xl p-6 space-y-3">
                  <h2 class="text-xl font-bold text-white">${tabs.find(t => t[0] === state.studentTab)[1]}</h2>
                  <p class="text-sm text-brand-muted">আপনার ডেমো অ্যাকাউন্টের ${tabs.find(t => t[0] === state.studentTab)[1]} তথ্য এখানে প্রদর্শিত হচ্ছে। আসল লাইভ সার্ভারে যুক্ত হলে রিয়েল-টাইম ডেটা দেখা যাবে।</p>
                </div>
              `}
            </div>
          </div>
        </section>
      `;
    }

    function viewAdminDashboard() {
      return `
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 fade-in">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 class="text-2xl sm:text-3xl font-bold text-white">অ্যাডমিন কন্ট্রোল প্যানেল (ডেমো ওভারভিউ)</h1>
              <p class="text-xs sm:text-sm text-brand-muted">শিক্ষার্থী, কোর্স, বই, PDF, ফ্রি রিসোর্স ও অর্ডার পরিচালনার কেন্দ্রীয় ড্যাশবোর্ড।</p>
            </div>
            <button type="button" onclick="navigate('home')" class="px-4 py-2 rounded-xl text-xs font-semibold btn-secondary">সাইটে ফিরে যান</button>
          </div>
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="glass-card rounded-2xl p-5"><div class="text-xs text-brand-muted">মোট শিক্ষার্থী (সাইটে প্রকাশিত)</div><div class="text-2xl font-bold text-white mt-1">৩,২৮৬</div></div>
            <div class="glass-card rounded-2xl p-5"><div class="text-xs text-brand-muted">সক্রিয় কোর্স</div><div class="text-2xl font-bold text-blue-300 mt-1">${COURSES.length}</div></div>
            <div class="glass-card rounded-2xl p-5"><div class="text-xs text-brand-muted">পেইড PDF পণ্য</div><div class="text-2xl font-bold text-white mt-1">${PAID_PDFS.length}</div></div>
            <div class="glass-card rounded-2xl p-5"><div class="text-xs text-brand-muted">এই সেশনের অর্ডার</div><div class="text-2xl font-bold text-emerald-400 mt-1">${state.orders.length}</div></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            ${['শিক্ষার্থী ব্যবস্থাপনা', 'কোর্স ব্যবস্থাপনা', 'বই ব্যবস্থাপনা (Hard Copy)', 'PDF ব্যবস্থাপনা (নিরাপদ অ্যাক্সেস)', 'ফ্রি রিসোর্স ব্যবস্থাপনা', 'অর্ডার ও পেমেন্ট যাচাই', 'ক্লাস ও হোমওয়ার্ক', 'হোমপেজ ও CMS', 'রিপোর্ট ও রোল পারমিশন'].map(m => `
              <div class="glass-card rounded-2xl p-5 flex items-center justify-between gap-2">
                <span class="font-semibold text-white">${m}</span>
                <button type="button" onclick="showToast('${m} মডিউলটি পূর্ণাঙ্গ ব্যাকএন্ড সংযুক্ত হলে পরিচালনা করা যাবে।', 'info')" class="px-3 py-1.5 rounded-lg text-xs btn-secondary">খুলুন</button>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    function viewLegal() {
      const titles = {
        privacy: ['গোপনীয়তা নীতি (Privacy Policy)', 'ব্যবহারকারীর নাম, মোবাইল নম্বর, ইমেইল ও অর্ডার তথ্য শুধুমাত্র সেবা প্রদানের কাজে ব্যবহৃত হবে। [চূড়ান্ত আইনি পর্যালোচনার পর প্রকাশযোগ্য]'],
        terms: ['ব্যবহারের শর্তাবলী (Terms & Conditions)', 'কোর্স ভিডিও ও কেনা PDF অনুমতি ছাড়া শেয়ার, কপি বা পুনরায় বিক্রি করা সম্পূর্ণ নিষিদ্ধ। [চূড়ান্ত শর্তাবলী যুক্ত করুন]'],
        refund: ['রিফান্ড ও বাতিলকরণ নীতি', 'কোর্স, অফলাইন হার্ড কপি বই ও ডিজিটাল PDF-এর রিফান্ড নিয়ম আলাদাভাবে প্রযোজ্য হবে। [চূড়ান্ত সময়সীমা ও শর্ত যুক্ত করুন]']
      };
      const cur = titles[state.legalTab] || titles.privacy;
      return `
        <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6 fade-in">
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="state.legalTab='privacy'; render();" class="px-4 py-2 rounded-xl text-sm ${state.legalTab==='privacy' ? 'btn-primary' : 'btn-secondary'}">গোপনীয়তা নীতি</button>
            <button type="button" onclick="state.legalTab='terms'; render();" class="px-4 py-2 rounded-xl text-sm ${state.legalTab==='terms' ? 'btn-primary' : 'btn-secondary'}">শর্তাবলী</button>
            <button type="button" onclick="state.legalTab='refund'; render();" class="px-4 py-2 rounded-xl text-sm ${state.legalTab==='refund' ? 'btn-primary' : 'btn-secondary'}">রিফান্ড ও বাতিল</button>
          </div>
          <div class="glass-card rounded-2xl p-7 space-y-3">
            <h1 class="text-2xl sm:text-3xl font-bold text-white">${cur[0]}</h1>
            <p class="text-sm sm:text-base text-brand-muted leading-relaxed">${cur[1]}</p>
          </div>
        </section>
      `;
    }

    function viewFaq() {
      return `
        <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6 fade-in">
          <h1 class="text-3xl font-bold text-white text-center">সাধারণ জিজ্ঞাসা (FAQ)</h1>
          <div class="space-y-3">
            ${FAQS.map((f, idx) => `
              <div class="glass-card rounded-2xl p-5 space-y-1.5">
                <h3 class="font-bold text-white">${f.q}</h3>
                <p class="text-sm text-brand-muted leading-relaxed">${f.a}</p>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    function viewTrackOrder() {
      return `
        <section class="max-w-xl mx-auto px-4 py-14 fade-in">
          <div class="glass-card rounded-2xl p-7 space-y-4">
            <h1 class="text-2xl font-bold text-white">অর্ডার ট্র্যাকিং</h1>
            <form onsubmit="event.preventDefault(); trackOrder(this);" class="space-y-3">
              <input required placeholder="অর্ডার নম্বর (যেমন: EHA-123456)" class="w-full px-4 py-2.5 rounded-xl input-dark text-sm" />
              <input required placeholder="মোবাইল নম্বর" class="w-full px-4 py-2.5 rounded-xl input-dark text-sm" />
              <button type="submit" class="w-full py-3 rounded-xl font-semibold btn-primary text-sm">অর্ডার খুঁজুন</button>
            </form>
          </div>
        </section>
      `;
    }

    // =========================================================================
    // MAIN RENDER
    // =========================================================================
    
    // Sync contact/location from Admin Panel
    function applyContactAndCms() {
      const cfg = getSiteConfig();
      const ct = cfg.contact || {};
      const fwa1 = document.getElementById('footer-wa1');
      const fwa2 = document.getElementById('footer-wa2');
      const fem = document.getElementById('footer-email');
      const fad = document.getElementById('footer-address');
      if (fwa1 && ct.whatsappPrimary) fwa1.textContent = ct.whatsappPrimary + ' (WhatsApp)';
      if (fwa2 && ct.whatsappSecondary) fwa2.textContent = ct.whatsappSecondary + ' (কল/WhatsApp)';
      if (fem && ct.email) fem.textContent = ct.email;
      if (fad && ct.address) fad.textContent = ct.address;

      // Sync Admin-edited Courses (override by id or append new!)
      try {
        const savedCourses = JSON.parse(localStorage.getItem('eha_courses') || 'null');
        if (Array.isArray(savedCourses) && savedCourses.length) {
          COURSES.length = 0;
          savedCourses.forEach(c => COURSES.push(c));
        }
      } catch (e) {}

      // Sync Admin-edited Paid PDFs
      try {
        const savedPdfs = JSON.parse(localStorage.getItem('eha_pdfs') || 'null');
        if (Array.isArray(savedPdfs) && savedPdfs.length) {
          PAID_PDFS.length = 0;
          savedPdfs.forEach(p => PAID_PDFS.push(p));
        }
      } catch (e) {}

      // Sync Admin-edited Free Resources
      try {
        const savedFree = JSON.parse(localStorage.getItem('eha_free_resources') || 'null');
        if (Array.isArray(savedFree) && savedFree.length) {
          FREE_RESOURCES.length = 0;
          savedFree.forEach(r => FREE_RESOURCES.push(r));
        }
      } catch (e) {}
    }

    function getStudentReviews() {
      try {
        const saved = JSON.parse(localStorage.getItem('eha_reviews') || 'null');
        if (Array.isArray(saved) && saved.length) return saved;
      } catch (e) {}
      return [
        { name: '[শিক্ষার্থীর নাম]', batch: '[ব্যাচ নম্বর]', rating: 5, text: '[শিক্ষার্থী ১-এর আসল ফিডব্যাক বা ভিডিও রিভিউ অ্যাডমিন প্যানেল থেকে যুক্ত করুন]' },
        { name: '[শিক্ষার্থীর নাম]', batch: '[ব্যাচ নম্বর]', rating: 5, text: '[শিক্ষার্থী ২-এর আসল ফিডব্যাক বা ভিডিও রিভিউ অ্যাডমিন প্যানেল থেকে যুক্ত করুন]' },
        { name: '[শিক্ষার্থীর নাম]', batch: '[ব্যাচ নম্বর]', rating: 5, text: '[শিক্ষার্থী ৩-এর আসল ফিডব্যাক বা ভিডিও রিভিউ অ্যাডমিন প্যানেল থেকে যুক্ত করুন]' }
      ];
    }

    function render() {
      applySiteConfig();
      applyContactAndCms();
      const root = document.getElementById('app-root');
      switch (state.route) {
        case 'courses': root.innerHTML = viewCourses(); break;
        case 'course-detail': root.innerHTML = viewCourseDetail(); break;
        case 'bundle': root.innerHTML = viewBundleOffer(); break;
        case 'coaching': root.innerHTML = viewCoaching(); break;
        case 'reading': root.innerHTML = viewReading(); break;
        case 'speaking-club': root.innerHTML = viewSpeakingClub(); break;
        case 'books': root.innerHTML = viewBooks(); break;
        case 'pdf': root.innerHTML = viewPdf(); break;
        case 'free-resources': root.innerHTML = viewFreeResources(); break;
        case 'about': root.innerHTML = viewAbout(); break;
        case 'contact': root.innerHTML = viewContact(); break;
        case 'faq': root.innerHTML = viewFaq(); break;
        case 'cart': root.innerHTML = viewCart(); break;
        case 'checkout': root.innerHTML = viewCheckout(); break;
        case 'order-confirmation': root.innerHTML = viewOrderConfirmation(); break;
        case 'track-order': root.innerHTML = viewTrackOrder(); break;
        case 'student': root.innerHTML = viewStudentDashboard(); break;
        case 'admin': root.innerHTML = viewAdminDashboard(); break;
        case 'legal': root.innerHTML = viewLegal(); break;
        default: root.innerHTML = viewHome(); break;
      }
      if (window.lucide) lucide.createIcons();
    }



  const DEFAULT_BUNDLE_CFG = {
    marqueeEnabled: true,
    marqueeText: 'স্পেশাল বান্ডেল অফার চলছে! ৩টি কোর্স ৳৩,০০০-এর বদলে এখন মাত্র ৳১,২০০ • এখনই এনরোল করুন →',
    popupEnabled: true,
    popupDelaySec: 3,
    popupHeading: 'সীমিত সময়ের অফার!',
    popupBadge: 'স্পেশাল বান্ডেল অফার',
    bundleSlug: 'special-spoken-reading-bundle',
    bundleTitle: 'বেসিক টু অ্যাডভান্সড স্পোকেন ও রিডিং বান্ডেল',
    bundleSubtitle: 'শূন্য থেকে ইংরেজি রিডিং, দৈনন্দিন স্পোকেন এবং প্র্যাকটিস গাইড — এক বান্ডেলে সবকিছু আজীবনের জন্য।',
    bundlePrice: 1200,
    bundleOldPrice: 3000,
    bundleTimerHours: 48,
    bundleCta: 'এনরোল করুন',
    bundleIncludes: [
      'Special Spoken English — Batch-09 (Recorded, ২৮টি ক্লাস)',
      'ইংলিশ রিডিং পারি না — রেকর্ডেড কোর্স (আজীবন অ্যাক্সেস)',
      'ফেসবুক ও ইউটিউব ক্লাসের সকল PDF নোট একসাথে',
      '৩০ দিনে ইংরেজি শেখার প্র্যাকটিক্যাল রুটিন PDF'
    ],
    bundleFreeDemos: [
      { label: 'স্পোকেন ক্লাস ১.১', title: 'শুরুর আগে: ইংরেজি শেখার সহজ রোডম্যাপ' },
      { label: 'রিডিং ক্লাস ১.২', title: 'অক্ষরের সাউন্ড ও উচ্চারণের মূল কৌশল' },
      { label: 'স্পোকেন ক্লাস ২.১', title: 'নিজের পরিচয় ও দৈনন্দিন কথোপকথন' },
      { label: 'রিডিং ক্লাস ২.৩', title: 'কঠিন শব্দ ভেঙে সহজে পড়ার নিয়ম' }
    ]
  };

  function getBundleCfg() {
    try {
      const saved = JSON.parse(localStorage.getItem('eha_offer_bundle') || 'null');
      if (saved && typeof saved === 'object') {
        return { ...DEFAULT_BUNDLE_CFG, ...saved };
      }
    } catch (e) {}
    return { ...DEFAULT_BUNDLE_CFG };
  }

  function getBundleShareUrl(slug) {
    const base = window.location.href.split('?')[0].split('#')[0];
    return `${base}?offer=${encodeURIComponent(slug || getBundleCfg().bundleSlug)}`;
  }

  function copyBundleUrl() {
    const url = getBundleShareUrl();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        showToast('Facebook Ads-এর জন্য বান্ডেল লিংক কপি হয়েছে!', 'success');
      }).catch(() => prompt('এই লিংকটি কপি করুন:', url));
    } else {
      prompt('এই লিংকটি কপি করুন:', url);
    }
  }

  function initMarqueeAndPopup() {
    const cfg = getBundleCfg();
    const strip = document.getElementById('eha-marquee-strip');
    const track = document.getElementById('eha-marquee-track');
    // Move marquee strip to very top of body
    if (strip && document.body.firstElementChild !== strip) {
      document.body.insertBefore(strip, document.body.firstElementChild);
    }
    if (strip && track) {
      strip.classList.toggle('hidden', !cfg.marqueeEnabled);
      const chunk = `<span>${cfg.marqueeText}</span><span class="opacity-70">•</span><span class="px-2 py-0.5 rounded-full bg-amber-300 text-slate-900 text-[11px]">${cfg.popupBadge}</span><span class="opacity-70">•</span>`;
      track.innerHTML = chunk + chunk + chunk + chunk;
    }

    // Hydrate popup text
    const savings = Math.max(0, (Number(cfg.bundleOldPrice) || 0) - (Number(cfg.bundlePrice) || 0));
    const pct = cfg.bundleOldPrice > 0 ? Math.round((savings / cfg.bundleOldPrice) * 100) : 0;
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('pop-heading', cfg.popupHeading);
    setTxt('pop-subtitle', cfg.bundleTitle);
    setTxt('pop-price', formatBDT(cfg.bundlePrice));
    setTxt('pop-old-price', formatBDT(cfg.bundleOldPrice));
    setTxt('pop-savings', `আপনি বাঁচাচ্ছেন ${formatBDT(savings)} (${pct}% ছাড়)`);
    setTxt('pop-badge', cfg.popupBadge);
    setTxt('pop-cta', cfg.bundleCta);

    // Check direct Facebook Ads URL parameter (?offer=... or #bundle)
    const params = new URLSearchParams(window.location.search);
    if (params.get('offer') || window.location.hash === '#bundle' || window.location.hash.startsWith('#offer')) {
      setTimeout(() => { openBundleOffer(); }, 80);
    } else if (cfg.popupEnabled && !sessionStorage.getItem('eha_popup_seen')) {
      const delayMs = Math.max(1, Number(cfg.popupDelaySec || 3)) * 1000;
      setTimeout(() => {
        if (!sessionStorage.getItem('eha_popup_seen')) {
          openOfferPopup();
        }
      }, delayMs);
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  function openOfferPopup() {
    const el = document.getElementById('eha-offer-popup');
    if (el) {
      el.classList.remove('hidden');
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }
  }

  function closeOfferPopup() {
    const el = document.getElementById('eha-offer-popup');
    if (el) el.classList.add('hidden');
    sessionStorage.setItem('eha_popup_seen', '1');
  }

  function openBundleOffer() {
    state.route = 'bundle';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateHeader();
    render();
  }

  function enrollBundleDirect() {
    const cfg = getBundleCfg();
    const item = {
      type: 'bundle',
      id: cfg.bundleSlug || 'special-bundle',
      name: cfg.bundleTitle,
      price: Number(cfg.bundlePrice) || 1200,
      qty: 1,
      image: COURSES[0] ? COURSES[0].image : ''
    };
    state.cart = [item];
    updateHeader();
    if (typeof saveCart === 'function') saveCart();
    navigate('checkout');
  }

  function viewBundleOffer() {
    const cfg = getBundleCfg();
    const savings = Math.max(0, (Number(cfg.bundleOldPrice) || 0) - (Number(cfg.bundlePrice) || 0));
    const pct = cfg.bundleOldPrice > 0 ? Math.round((savings / cfg.bundleOldPrice) * 100) : 0;
    const shareUrl = getBundleShareUrl(cfg.bundleSlug);
    const includes = Array.isArray(cfg.bundleIncludes) ? cfg.bundleIncludes : DEFAULT_BUNDLE_CFG.bundleIncludes;
    const demos = Array.isArray(cfg.bundleFreeDemos) ? cfg.bundleFreeDemos : DEFAULT_BUNDLE_CFG.bundleFreeDemos;
    const bannerImg = COURSES[0] ? COURSES[0].image : '';

    return `
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-28 sm:pt-8 sm:pb-24 fade-in">
        <div class="mb-5 flex flex-wrap items-center justify-between gap-2">
          <button type="button" onclick="navigate('courses')" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-brand-border text-sm font-semibold text-slate-800 hover:border-brand-blue hover:text-brand-blue transition shadow-sm">
            <i data-lucide="arrow-left" class="w-4 h-4"></i>সকল কোর্স
          </button>
          <button type="button" onclick="copyBundleUrl()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-xs sm:text-sm font-bold text-brand-blue hover:bg-blue-100 transition">
            <i data-lucide="share-2" class="w-4 h-4"></i>Facebook Ads লিংক কপি করুন
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          <!-- LEFT 2 COLUMNS -->
          <div class="lg:col-span-2 space-y-6">
            <div class="rounded-3xl overflow-hidden bg-white border border-brand-border shadow-md p-2 sm:p-3">
              <div class="rounded-2xl overflow-hidden">
                ${renderCleanVideoCard('bundle-hero-vid', (getSiteConfig().homeHeroVideoUrl || ''), bannerImg, cfg.bundleTitle)}
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1 text-xs sm:text-sm text-slate-700">
                <div class="flex items-center gap-2.5 flex-wrap">
                  <span class="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 font-bold text-xs">বান্ডেল প্যাকেজ</span>
                  <span class="font-semibold text-slate-800">একবার পেমেন্টেই সব কোর্স আজীবনের জন্য</span>
                </div>
                <span class="px-3 py-1 rounded-full bg-red-50 text-brand-red border border-red-200 font-bold text-xs">${pct}% ছাড়</span>
              </div>
            </div>

            <div class="rounded-3xl bg-white border border-brand-border shadow-sm p-6 sm:p-8 space-y-4">
              <h1 class="text-2xl sm:text-4xl font-bold text-slate-900 leading-snug">${cfg.bundleTitle}</h1>
              <p class="text-base text-slate-700 leading-relaxed">${cfg.bundleSubtitle}</p>
              <div class="pt-3 border-t border-slate-100 space-y-2.5">
                <h2 class="text-lg sm:text-xl font-bold text-slate-900">বান্ডেলের সাথে যা যা পাচ্ছেন</h2>
                <ul class="space-y-2.5">
                  ${includes.map(item => `
                    <li class="flex items-start gap-2.5 text-sm sm:text-base text-slate-800">
                      <span class="mt-0.5 w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0"><i data-lucide="check" class="w-3.5 h-3.5"></i></span>
                      <span>${item}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>
            </div>

            <!-- Free Demo Classes Grid -->
            <div class="rounded-3xl bg-white border border-brand-border shadow-sm p-6 sm:p-8 space-y-4">
              <div>
                <h2 class="text-xl sm:text-2xl font-bold text-slate-900">ফ্রি ক্লাস দেখুন</h2>
                <p class="text-sm text-slate-600 mt-1">ভর্তির আগে ডেমো ক্লাস দেখে নিন, কেমন করে পড়ানো হয়।</p>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${demos.map(d => `
                  <button type="button" onclick="window.scrollTo({top:0, behavior:'smooth'})" class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-blue-50/70 hover:border-brand-blue/40 transition flex items-center justify-between gap-3 text-left">
                    <div class="flex items-center gap-3 min-w-0">
                      <span class="w-10 h-10 rounded-full bg-brand-blue force-white flex items-center justify-center shrink-0 shadow-sm"><i data-lucide="play" class="w-4 h-4"></i></span>
                      <div class="min-w-0">
                        <div class="text-[11px] font-bold text-amber-800">${d.label}</div>
                        <div class="text-sm font-bold text-slate-900 leading-snug">${d.title}</div>
                      </div>
                    </div>
                    <span class="text-xs font-bold text-brand-blue whitespace-nowrap shrink-0">ফ্রি দেখুন</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Direct Ads URL Box -->
            <div class="rounded-3xl bg-blue-50/70 border border-dashed border-brand-blue/50 p-5 sm:p-6 space-y-2.5">
              <div class="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2"><i data-lucide="link" class="w-4 h-4 text-brand-blue"></i>Facebook Ads ডাইরেক্ট লিংক</div>
              <div class="flex flex-col sm:flex-row gap-2">
                <input type="text" readonly value="${shareUrl}" class="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white border border-blue-200 text-xs sm:text-sm text-slate-800" />
                <button type="button" onclick="copyBundleUrl()" class="px-5 py-2 rounded-xl btn-primary font-bold text-xs sm:text-sm whitespace-nowrap">লিংক কপি করুন</button>
              </div>
            </div>
          </div>

          <!-- RIGHT STICKY BUNDLE SIDEBAR -->
          <aside class="lg:col-span-1">
            <div class="lg:sticky lg:top-28 eha-bundle-sidebar rounded-3xl shadow-xl p-6 space-y-5">
              <!-- Live Countdown Box -->
              <div class="eha-timer-box-warm rounded-2xl p-4 space-y-2.5">
                <div class="flex items-center justify-between gap-2 text-xs font-bold">
                  <span class="px-2.5 py-0.5 rounded-full bg-amber-300 text-slate-900">${cfg.popupBadge}</span>
                  <span style="color:#FFEDD5 !important;">অফার শেষ হতে বাকি</span>
                </div>
                <div class="grid grid-cols-3 gap-2">
                  <div class="eha-timer-tile"><div id="bun-cd-hrs" class="text-2xl font-bold" style="color:#FFFFFF !important;">47</div><div class="text-[11px]" style="color:#FFEDD5 !important;">ঘণ্টা</div></div>
                  <div class="eha-timer-tile"><div id="bun-cd-min" class="text-2xl font-bold" style="color:#FFFFFF !important;">59</div><div class="text-[11px]" style="color:#FFEDD5 !important;">মিনিট</div></div>
                  <div class="eha-timer-tile"><div id="bun-cd-sec" class="text-2xl font-bold" style="color:#FFFFFF !important;">59</div><div class="text-[11px]" style="color:#FFEDD5 !important;">সেকেন্ড</div></div>
                </div>
              </div>

              <div class="space-y-1.5">
                <div class="text-xs font-bold text-slate-600">বান্ডেলের মূল্য</div>
                <div class="flex items-baseline gap-2.5 flex-wrap">
                  <span class="text-4xl font-bold" style="color:#9A3412 !important;">${formatBDT(cfg.bundlePrice)}</span>
                  <span class="text-lg text-slate-400 line-through">${formatBDT(cfg.bundleOldPrice)}</span>
                </div>
                ${savings > 0 ? `<div class="inline-block px-3.5 py-1 rounded-full bg-orange-100 border border-orange-300 text-xs font-bold" style="color:#9A3412 !important;">আপনি বাঁচাচ্ছেন ${formatBDT(savings)} (${pct}% ছাড়)</div>` : ''}
              </div>

              <button type="button" onclick="enrollBundleDirect()" class="w-full py-3.5 rounded-full btn-primary font-bold text-base shadow-lg">
                ${cfg.bundleCta}
              </button>

              <p class="text-xs text-center text-slate-600">একবার পেমেন্ট করলেই সব কোর্স আজীবনের জন্য আপনার। বিকাশ, নগদ, রকেট বা কার্ডে নিরাপদ পেমেন্ট।</p>

              <button type="button" onclick="window.scrollTo({top:0, behavior:'smooth'})" class="w-full py-2.5 rounded-full btn-secondary text-sm font-bold flex items-center justify-center gap-2">
                <i data-lucide="play" class="w-4 h-4"></i>ফ্রি ডেমো ক্লাস দেখুন
              </button>

              <ul class="pt-4 border-t border-orange-200/70 space-y-2 text-sm text-slate-800">
                ${includes.slice(0, 4).map(it => `<li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"></i><span>${it}</span></li>`).join('')}
              </ul>
            </div>
          </aside>
        </div>

        <!-- Bottom Floating Sticky Bundle Pill -->
        <div class="fixed left-3 right-3 bottom-[78px] md:bottom-4 max-w-4xl mx-auto z-30 rounded-full eha-bundle-sticky-pill px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3">
          <div class="min-w-0">
            <div class="font-bold text-slate-900 text-xs sm:text-base truncate">${cfg.bundleTitle}</div>
            <div class="flex items-center gap-2 text-[11px] sm:text-xs font-bold" style="color:#9A3412 !important;">
              <span>${formatBDT(cfg.bundlePrice)}</span>
              <span class="text-slate-400 line-through">${formatBDT(cfg.bundleOldPrice)}</span>
              <span id="bun-pill-timer" class="hidden sm:inline">• অফার শেষ হতে বাকি 47:59:59</span>
            </div>
          </div>
          <button type="button" onclick="enrollBundleDirect()" class="px-5 sm:px-6 py-2 sm:py-2.5 rounded-full btn-primary font-bold text-xs sm:text-sm whitespace-nowrap shrink-0">${cfg.bundleCta}</button>
        </div>
      </section>
    `;
  }

  // Sync ticking countdown to popup + bundle sidebar + sticky pill
  setInterval(() => {
    const cfg = getBundleCfg();
    const totalSec = Math.max(3600, (Number(cfg.bundleTimerHours) || 48) * 3600);
    let endTs = Number(localStorage.getItem('eha_bundle_end_ts') || 0);
    if (!endTs || endTs < Date.now()) {
      endTs = Date.now() + totalSec * 1000;
      localStorage.setItem('eha_bundle_end_ts', String(endTs));
    }
    const left = Math.max(0, Math.floor((endTs - Date.now()) / 1000));
    const h = String(Math.floor(left / 3600)).padStart(2, '0');
    const m = String(Math.floor((left % 3600) / 60)).padStart(2, '0');
    const s = String(left % 60).padStart(2, '0');
    const put = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    put('pop-cd-hrs', h); put('pop-cd-min', m); put('pop-cd-sec', s);
    put('bun-cd-hrs', h); put('bun-cd-min', m); put('bun-cd-sec', s);
    const pill = document.getElementById('bun-pill-timer');
    if (pill) pill.textContent = `• অফার শেষ হতে বাকি ${h}:${m}:${s}`;
  }, 1000);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMarqueeAndPopup);
  } else {
    setTimeout(initMarqueeAndPopup, 120);
  }

  // =========================================================================
  // BACKEND INTEGRATION (Next.js API routes + Prisma/SQLite)
  // =========================================================================
  async function api(path, opts = {}) {
    const init = { method: opts.method || 'GET', credentials: 'same-origin', headers: {} };
    if (opts.body !== undefined) {
      init.headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(opts.body);
    }
    const res = await fetch(path, init);
    let data = {};
    try { data = await res.json(); } catch (e) {}
    if (!res.ok) throw new Error(data.error || 'সার্ভার থেকে উত্তর পাওয়া যায়নি। আবার চেষ্টা করুন।');
    return data;
  }

  function escapeHtml(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  async function loadCatalog() {
    try {
      const d = await api('/api/catalog');
      COURSES = d.courses || [];
      PAID_PDFS = d.paidPdfs || [];
      FREE_RESOURCES = d.freeResources || [];
      PHONICS_STEPS = d.phonicsSteps || [];
      FAQS = d.faqs || [];
      BOOKS_HARDCOPY = d.books || [];
    } catch (e) {
      showToast('কোর্সের তথ্য লোড করা যায়নি: ' + e.message, 'error');
    }
  }

  async function loadSession() {
    try {
      const d = await api('/api/auth/me');
      state.user = d.user || null;
    } catch (e) {
      state.user = null;
    }
  }

  function goToDashboard(tab) {
    if (!state.user) { openAuthModal('login'); return; }
    state.studentTab = tab;
    navigate('student');
  }

  async function submitHomework() {
    try {
      await api('/api/student/homework', { method: 'POST' });
      state.user.homeworkSubmitted = true;
      showToast('হোমওয়ার্ক সফলভাবে জমা দেওয়া হয়েছে!', 'success');
      render();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function downloadPaidPdf(pdfId) {
    if (!state.user) { openAuthModal('login'); return; }
    try {
      const d = await api('/api/pdfs/download', { method: 'POST', body: { pdfId } });
      showToast('নিরাপদ ডাউনলোড শুরু হচ্ছে...', 'success');
      window.location.href = d.url;
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  function downloadFree(id) {
    window.location.href = '/api/free-resources/' + encodeURIComponent(id) + '/download';
  }

  async function submitContact(form) {
    const inputs = form.querySelectorAll('input');
    try {
      await api('/api/contact', {
        method: 'POST',
        body: {
          name: inputs[0].value.trim(),
          phone: inputs[1].value.trim(),
          subject: form.querySelector('select').value,
          message: form.querySelector('textarea').value.trim()
        }
      });
      showToast('আপনার বার্তা পাঠানো হয়েছে। শীঘ্রই আমাদের টিম যোগাযোগ করবে।', 'success');
      form.reset();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function submitDemo(form) {
    const inputs = form.querySelectorAll('input');
    try {
      await api('/api/coaching', {
        method: 'POST',
        body: {
          name: inputs[0].value.trim(),
          occupation: inputs[1].value.trim(),
          country: inputs[2].value.trim(),
          whatsapp: inputs[3].value.trim()
        }
      });
      showToast('আপনার ফ্রি ডেমো ক্লাসের অনুরোধ গৃহীত হয়েছে! আমাদের টিম শীঘ্রই WhatsApp-এ যোগাযোগ করবে।', 'success');
      form.reset();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function trackOrder(form) {
    const inputs = form.querySelectorAll('input');
    try {
      const d = await api('/api/orders?code=' + encodeURIComponent(inputs[0].value.trim()) +
                          '&phone=' + encodeURIComponent(inputs[1].value.trim()));
      const o = d.order;
      openModal(`
        <div class="space-y-4">
          <h2 class="text-2xl font-bold text-white">অর্ডার: ${escapeHtml(o.id)}</h2>
          <p class="text-sm text-brand-muted">নাম: <strong class="text-white">${escapeHtml(o.name)}</strong> • মোট: <strong class="text-white">${formatBDT(o.total)}</strong></p>
          <p class="text-sm text-brand-muted">অবস্থা: <span class="text-amber-300">${escapeHtml(o.status)}</span></p>
          <ul class="text-sm text-brand-muted list-disc pl-5 space-y-1">
            ${o.items.map(i => `<li>${escapeHtml(i.name)} × ${i.qty} — ${formatBDT(i.price * i.qty)}</li>`).join('')}
          </ul>
        </div>
      `);
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  // অ্যাডমিন প্যানেলের সেটিংস/রিভিউ/বান্ডেল (সার্ভার-স্টোর) → সাইটের localStorage কী-তে কপি
  const SITE_STORE_KEYS = ['eha_site_config', 'eha_courses', 'eha_pdfs', 'eha_free_resources', 'eha_reviews', 'eha_offer_bundle', 'eha_bundle_end_ts'];
  async function loadStore() {
    try {
      const d = await api('/api/store');
      const values = d.values || {};
      SITE_STORE_KEYS.forEach(k => {
        if (Object.prototype.hasOwnProperty.call(values, k)) {
          localStorage.setItem(k, JSON.stringify(values[k]));
        } else {
          localStorage.removeItem(k);
        }
      });
    } catch (e) { /* সার্ভার না পেলে শেষ সেভ করা ডেটাই ব্যবহার হবে */ }
  }

  async function bootstrap() {
    await loadStore();
    await loadCatalog();
    await loadSession();
    updateHeader();
    render();
  }

  bootstrap();
