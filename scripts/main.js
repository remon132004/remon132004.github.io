// Studio Portfolio Interactions, Bilingual EN/AR, Word Reveal & GSAP Motion

const translations = {
  en: {
    nav_about: "About",
    nav_experience: "Experience",
    nav_work: "Work",
    nav_skills: "Skills",
    nav_contact: "Contact",
    hero_pill: "Remon Zarif • Flutter Developer",
    hero_h1_1: "Build Mobile",
    hero_h1_2: "Experiences",
    hero_cta_work: "View My Work",
    hero_cta_wa: "Chat on WhatsApp",
    hero_stat_1_label: "Grad Project",
    hero_stat_1_val: "A+ Grade",
    hero_stat_2_label: "Based in Egypt",
    hero_stat_2_val: "Flutter & CS/AI",
    hero_trusted: "PROGRAMS & COMMUNITIES",
    hero_avail: "Available for work",
    hero_hi: "Hi, I’m ",
    hero_sub: "I build scalable mobile apps for ",
    hero_sub_hl: "Android, iOS & AI-powered products.",
    disc_1: "Flutter & Dart Development",
    disc_2: "Clean Architecture (Bloc / Cubit)",
    disc_3: "Firebase & RESTful APIs",
    hero_quote: "“Passionate about building reliable mobile solutions, clean architecture, and intuitive user interfaces.”",
    about_tag: "01 — ABOUT ME",
    about_headline: "I BUILD MOBILE APPS THAT RUN FAST, SCALE CLEANLY & SOLVE REAL PROBLEMS.",
    about_copy: "Flutter Developer with a degree in Computer Science and Artificial Intelligence (Sadat City University, 2023–2026), specializing in building scalable, high-performance cross-platform mobile applications. Proficient in Flutter and Dart, with hands-on experience in state management (Bloc/Cubit, Provider), RESTful API integration, Firebase, and database management.",
    stat_1_num: "A+",
    stat_1_lbl: "Sayartii Grad Project",
    stat_2_num: "4+",
    stat_2_lbl: "Shipped Flutter Apps",
    stat_3_num: "CS & AI",
    stat_3_lbl: "Sadat City University",
    about_cta_cv_view: "View CV",
    about_cta_cv_dl: "Download CV",
    about_cta_exp: "View Experience",
    about_cta_copy: "Copy Email",
    exp_tag: "02 — EXPERIENCE",
    exp_headline: "EVERY BADGE I'VE WORN",
    exp_sub: "Different teams & programs. Same passion.",
    edu_title: "Bachelor of Computer Science & Artificial Intelligence",
    edu_school: "Sadat City University · Menoufia, Egypt",
    edu_grad: "Graduation Project: Sayartii",
    edu_desc: "AI-powered system that predicts car faults from OBD diagnostic data using an AI model and displays live vehicle data in real time.",
    swipe_badges: "← Swipe badges →",
    swipe_services: "← Swipe services →",
    swipe_projects: "← Swipe projects →",
    swipe_skills: "← Swipe skills →",
    view_grid: "GRID",
    view_list: "LIST",
    filter_all: "All",
    filter_ai: "AI & Mobile",
    filter_api: "REST API",
    filter_ui: "UI & Utility",
    proj_1_desc: "AI-powered app that predicts car faults using OBD diagnostic data and displays live vehicle data in real time. Graded A+.",
    proj_2_desc: "Online bookstore app that works like a digital library, allowing users to browse and buy books online.",
    proj_3_desc: "App for browsing movies, fetching data from a REST API, and displaying categories and detailed info with smooth state management.",
    proj_4_desc: "Body Mass Index calculator with a clean, responsive UI and instant results.",
    play_soon: "Google Play · Soon",
    lang_ar: "Arabic: Native",
    lang_en: "English: Very Good",
    khamsat_tag: "KHAMSAT SERVICES",
    khamsat_headline: "FEATURED SERVICES ON KHAMSAT",
    khamsat_order: "Order on Khamsat",
    khamsat_1_title: "Google Play Closed Testing (12+ Testers)",
    khamsat_1_desc: "Complete 14-day Google Play closed testing compliance with real testers and daily feedback to unlock production access.",
    khamsat_2_title: "Full Flutter & Firebase Integration",
    khamsat_2_desc: "End-to-end Firebase setup for your Flutter app: Authentication, Firestore, Storage, and Cloud Messaging.",
    khamsat_3_title: "Modern Flutter Mobile UI Design",
    khamsat_3_desc: "Clean, responsive Flutter screens built with custom widgets, smooth animations, and pixel-accurate layouts.",
    khamsat_4_title: "Publish Your App on Google Play",
    khamsat_4_desc: "Professional app bundle preparation, store listing optimization, and full submission to Google Play Console.",
    khamsat_5_title: "ATS-Friendly Professional CV Design",
    khamsat_5_desc: "Modern, structured, ATS-optimized resume tailored to pass applicant tracking systems and stand out to recruiters.",
    work_tag: "03 — SELECTED WORK",
    work_headline: "SELECTED WORK",
    skills_tag: "04 — CAPABILITIES",
    skills_headline: "SKILLS & TECH STACK",
    footer_headline: "ALWAYS OPEN FOR WHAT'S NEXT.",
    footer_pages: "PAGES",
    footer_connect: "CONNECT",
    footer_cta: "LET'S TALK",
  },
  ar: {
    nav_about: "عنّي",
    nav_experience: "الخبرات",
    nav_work: "الأعمال",
    nav_skills: "المهارات",
    nav_contact: "تواصل",
    hero_pill: "ريمون ظريف • مطوّر تطبيقات Flutter",
    hero_h1_1: "نصمّم ونطوّر",
    hero_h1_2: "تطبيقات موبايل",
    hero_cta_work: "استعرض أعمالي",
    hero_cta_wa: "تواصل واتساب",
    hero_stat_1_label: "مشروع التخرج",
    hero_stat_1_val: "امتياز A+",
    hero_stat_2_label: "مصر · مدينة السادات",
    hero_stat_2_val: "Flutter وذكاء اصطناعي",
    hero_trusted: "مبادرات وبرامج تقنية",
    hero_avail: "متاح لمشاريع جديدة",
    hero_hi: "أهلاً، أنا ",
    hero_sub: "أطوّر تطبيقات موبايل سريعة ومتكاملة لـ ",
    hero_sub_hl: "Android و iOS والأنظمة الذكية.",
    disc_1: "تطوير تطبيقات Flutter و Dart",
    disc_2: "معمارية نظيفة مع Bloc و Cubit",
    disc_3: "ربط Firebase و RESTful APIs",
    hero_quote: "«أركّز على بناء تطبيقات موبايل مستقرة بكود نظيف قابل للتوسع وتجربة استخدام مريحة وسلسة.»",
    about_tag: "01 — نبذة عني",
    about_headline: "أحوّل الأفكار إلى تطبيقات موبايل سريعة، منظّمة، وجاهزة للنمو.",
    about_copy: "مطوّر Flutter خريج كلية الحاسبات والذكاء الاصطناعي (جامعة مدينة السادات 2023–2026)، متخصص في بناء تطبيقات موبايل متعددة المنصات بأداء عالٍ ومعمارية نظيفة. أمتلك خبرة عملية في إدارة الحالة (Bloc/Cubit, Provider)، ربط واجهات برمجة التطبيقات REST APIs، وخدمات Firebase وقواعد البيانات.",
    stat_1_num: "A+",
    stat_1_lbl: "تقدير مشروع التخرج",
    stat_2_num: "4+",
    stat_2_lbl: "تطبيقات موبايل منجزة",
    stat_3_num: "CS & AI",
    stat_3_lbl: "جامعة مدينة السادات",
    about_cta_cv_view: "عرض الـ CV",
    about_cta_cv_dl: "تحميل الـ CV",
    about_cta_exp: "استعرض الخبرات",
    about_cta_copy: "نسخ البريد الإلكتروني",
    exp_tag: "02 — المسار العملي",
    exp_headline: "محطات وتجارب عملية",
    exp_sub: "مبادرات وفرق مختلفة.. بنفس الشغف والالتزام.",
    edu_title: "بكالوريوس علوم الحاسب والذكاء الاصطناعي",
    edu_school: "جامعة مدينة السادات · المنوفية، مصر",
    edu_grad: "مشروع التخرج: سيارتي (Sayartii)",
    edu_desc: "نظام ذكي يتنبأ بأعطال السيارات من بيانات OBD باستخدام نموذج ذكاء اصطناعي ويعرض قراءات السيارة لحظياً.",
    swipe_badges: "← اسحب البطاقات →",
    swipe_services: "← اسحب الخدمات →",
    swipe_projects: "← اسحب المشاريع →",
    swipe_skills: "← اسحب المهارات →",
    view_grid: "شبكة",
    view_list: "قائمة",
    filter_all: "الكل",
    filter_ai: "ذكاء اصطناعي",
    filter_api: "REST API",
    filter_ui: "واجهات وأدوات",
    proj_1_desc: "تطبيق ذكي يتنبأ بأعطال السيارات من بيانات OBD ويعرض حالة المركبة لحظياً. حاصل على تقدير امتياز A+.",
    proj_2_desc: "متجر كتب إلكتروني يعمل كمكتبة رقمية تتيح للمستخدمين تصفح الكتب وشراءها بسهولة.",
    proj_3_desc: "تطبيق لاستعراض الأفلام وجلب البيانات من REST API مع تصنيفات وتفاصيل وإدارة حالة سلسة.",
    proj_4_desc: "حاسبة مؤشر كتلة الجسم (BMI) بواجهة متجاوبة ونظيفة ونتائج فورية.",
    play_soon: "قريباً على Google Play",
    lang_ar: "العربية: اللغة الأم",
    lang_en: "الإنجليزية: جيد جداً",
    khamsat_tag: "خدمات خمسات",
    khamsat_headline: "خدماتي المميزة على خمسات",
    khamsat_order: "اطلب الخدمة الآن",
    khamsat_1_title: "اختبار تطبيقات Google Play (اختبار مغلق)",
    khamsat_1_desc: "تنفيذ متطلبات الاختبار المغلق لمدة 14 يوماً بمختبرين حقيقيين لضمان جاهزية التطبيق للنشر الرسمي.",
    khamsat_2_title: "ربط تطبيق Flutter بـ Firebase بالكامل",
    khamsat_2_desc: "إعداد وربط خدمات Firebase لتطبيقك: تسجيل الدخول، Firestore، التخزين السحابي، والإشعارات.",
    khamsat_3_title: "تصميم وتنفيذ واجهات Flutter احترافية",
    khamsat_3_desc: "بناء شاشات Flutter عصرية متجاوبة مع جميع المقاسات وحركات تفاعلية ناعمة.",
    khamsat_4_title: "نشر ورفع تطبيقك على Google Play باحترافية",
    khamsat_4_desc: "تجهيز حزمة التطبيق وإعداد صفحة المتجر ومتابعة المراجعة حتى اعتماد النشر.",
    khamsat_5_title: "تصميم سيرة ذاتية احترافية بنظام ATS",
    khamsat_5_desc: "إعداد سيرة ذاتية منظمة ومتوافقة مع أنظمة الفرز الآلي لإبراز خبراتك بأفضل صورة.",
    work_tag: "03 — أبرز الأعمال",
    work_headline: "مشاريع مختارة",
    skills_tag: "04 — المهارات والتقنيات",
    skills_headline: "الأدوات والتقنيات التي أتقنها",
    footer_headline: "جاهز دائماً للتحدي والمشروع القادم.",
    footer_pages: "الأقسام",
    footer_connect: "روابط التواصل",
    footer_cta: "تواصل معي",
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentLang = "en";

  // 0. Dark / Light Theme Toggle (UI/UX Pro Max Dark Violet Palette)
  const themeBtns = document.querySelectorAll("[data-theme-toggle]");
  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    localStorage.setItem("rz_theme", theme);
    document.querySelectorAll(".theme-icon-moon").forEach((el) => el.classList.toggle("hidden", theme === "dark"));
    document.querySelectorAll(".theme-icon-sun").forEach((el) => el.classList.toggle("hidden", theme !== "dark"));
    document.querySelectorAll(".khamsat-embed").forEach((el) => {
      el.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    });
  }

  const savedTheme = localStorage.getItem("rz_theme") || "light";
  applyTheme(savedTheme);

  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      applyTheme(isDark ? "light" : "dark");
    });
  });

  // Word-by-word highlight builder for About Figma Frame
  const aboutHeadlineEl = document.getElementById("about-typewriter");
  let aboutLit = false;

  function renderAboutWords(text, instantLit = false) {
    if (!aboutHeadlineEl) return;
    const words = text.split(" ");
    aboutHeadlineEl.innerHTML = words
      .map((w, idx) => {
        const isAccent = idx >= words.length - 3;
        return `<span class="word-span ${isAccent ? "is-accent" : ""} ${instantLit || prefersReducedMotion ? "is-lit" : ""}">${w}</span>`;
      })
      .join(" ");
  }

  function triggerWordReveal() {
    if (!aboutHeadlineEl || prefersReducedMotion) return;
    aboutLit = true;
    const spans = aboutHeadlineEl.querySelectorAll(".word-span");
    spans.forEach((sp, i) => {
      setTimeout(() => sp.classList.add("is-lit"), i * 65);
    });
  }

  renderAboutWords(translations.en.about_headline, false);

  if (aboutHeadlineEl && !prefersReducedMotion) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !aboutLit) {
            triggerWordReveal();
            obs.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );
    obs.observe(aboutHeadlineEl);
  }

  // 1. Language Toggle (EN / AR) with localStorage persistence
  const langButtons = document.querySelectorAll("[data-lang-toggle]");
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("rz_lang", lang);
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (el.id === "about-typewriter") {
        renderAboutWords(dict.about_headline, aboutLit);
        return;
      }
      const key = el.getAttribute("data-i18n");
      if (!dict[key]) return;
      if (key === "footer_headline") {
        const lines = el.querySelectorAll(".line-mask-inner");
        if (lines.length === 2) {
          const parts = dict[key].split(" ");
          const mid = Math.ceil(parts.length / 2);
          lines[0].textContent = parts.slice(0, mid).join(" ");
          lines[1].textContent = parts.slice(mid).join(" ");
          return;
        }
      }
      el.textContent = dict[key];
    });

    langButtons.forEach((btn) => {
      const btnLang = btn.getAttribute("data-lang-toggle");
      if (btnLang === lang) {
        btn.classList.add("bg-white", "shadow-sm", "opacity-100");
        btn.classList.remove("opacity-55");
      } else {
        btn.classList.remove("bg-white", "shadow-sm", "opacity-100");
        btn.classList.add("opacity-55");
      }
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang-toggle");
      if (targetLang) applyLanguage(targetLang);
    });
  });

  // Restore saved language on reload
  const savedLang = localStorage.getItem("rz_lang");
  if (savedLang === "ar" || savedLang === "en") {
    applyLanguage(savedLang);
  }

  // 2. Floating Pill Navbar on Scroll + Active Section Scroll-Spy
  const floatingNav = document.getElementById("floating-nav");
  const navLinks = document.querySelectorAll("[data-nav-target]");
  const trackedIds = ["top", "about", "experience", "projects", "skills", "contact"];

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("data-nav-target") === id;
      if (isMatch) {
        link.classList.add("bg-[#EDE9FE]", "text-[#6D28D9]", "font-semibold");
      } else {
        link.classList.remove("bg-[#EDE9FE]", "text-[#6D28D9]", "font-semibold");
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const target = link.getAttribute("data-nav-target");
      if (target) setActiveNav(target);
    });
  });

  if (floatingNav) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 420) {
        floatingNav.classList.remove("opacity-0", "-translate-y-4", "pointer-events-none");
        floatingNav.classList.add("opacity-100", "translate-y-0");
      } else {
        floatingNav.classList.add("opacity-0", "-translate-y-4", "pointer-events-none");
        floatingNav.classList.remove("opacity-100", "translate-y-0");
      }

      // Scroll-spy active section
      const scrollPos = window.scrollY + 180;
      let currentId = "top";
      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          currentId = id;
        }
      }
      // If scrolled near bottom of page, highlight contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        currentId = "contact";
      }
      setActiveNav(currentId);
    }, { passive: true });
  }

  // 3. Studio Full-Screen Menu Drawer (opens on all viewports)
  const menuDrawer = document.getElementById("studio-menu-drawer");
  const openMenuBtns = document.querySelectorAll("[data-open-menu]");
  const closeMenuBtns = document.querySelectorAll("[data-close-menu]");

  function openDrawer() {
    if (!menuDrawer) return;
    menuDrawer.classList.remove("opacity-0", "pointer-events-none");
    menuDrawer.classList.add("opacity-100");
    openMenuBtns.forEach((b) => b.setAttribute("aria-expanded", "true"));
  }

  function closeDrawer() {
    if (!menuDrawer) return;
    menuDrawer.classList.add("opacity-0", "pointer-events-none");
    menuDrawer.classList.remove("opacity-100");
    openMenuBtns.forEach((b) => b.setAttribute("aria-expanded", "false"));
  }

  openMenuBtns.forEach((btn) => btn.addEventListener("click", openDrawer));
  closeMenuBtns.forEach((btn) => btn.addEventListener("click", closeDrawer));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  // 4. Copy to Clipboard + Toast
  const toast = document.getElementById("copy-toast");
  const toastText = document.getElementById("copy-toast-text");
  let toastTimer;

  function showToast(msg) {
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.classList.remove("opacity-0", "translate-y-3", "pointer-events-none");
    toast.classList.add("opacity-100", "translate-y-0");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add("opacity-0", "translate-y-3", "pointer-events-none");
      toast.classList.remove("opacity-100", "translate-y-0");
    }, 2400);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy");
      const label = btn.getAttribute("data-copy-label") || "Value";
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        showToast(currentLang === "ar" ? `تم نسخ ${label}` : `${label} copied to clipboard`);
      } catch {
        showToast(val);
      }
    });
  });

  // Coming soon on Google Play toast for project launch buttons
  document.querySelectorAll("[data-coming-soon]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const appName = btn.getAttribute("data-coming-soon") || "App";
      showToast(
        currentLang === "ar"
          ? `${appName} — قريباً على Google Play`
          : `${appName} — Launching soon on Google Play!`
      );
    });
  });

  // Interactive Mobile Swipe Dot Indicators
  document.querySelectorAll("[data-swipe-carousel]").forEach((track) => {
    const items = Array.from(track.children);
    if (items.length < 2) return;

    const dotsWrap = document.createElement("div");
    dotsWrap.className = "sm:hidden flex items-center justify-center gap-1.5 -mt-2 mb-6";
    dotsWrap.setAttribute("aria-hidden", "true");

    const dots = items.map((_, i) => {
      const dot = document.createElement("span");
      dot.className = i === 0
        ? "h-1.5 w-5 rounded-full bg-[#6D28D9] transition-all duration-300"
        : "h-1.5 w-1.5 rounded-full bg-[#CBD5E1] transition-all duration-300";
      dotsWrap.appendChild(dot);
      return dot;
    });

    track.insertAdjacentElement("afterend", dotsWrap);

    track.addEventListener("scroll", () => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let activeIdx = 0;
      let minDist = Infinity;
      items.forEach((item, idx) => {
        const itemCenter = item.offsetLeft + item.offsetWidth / 2;
        const dist = Math.abs(center - itemCenter);
        if (dist < minDist) {
          minDist = dist;
          activeIdx = idx;
        }
      });
      dots.forEach((dot, idx) => {
        if (idx === activeIdx) {
          dot.className = "h-1.5 w-5 rounded-full bg-[#6D28D9] transition-all duration-300";
        } else {
          dot.className = "h-1.5 w-1.5 rounded-full bg-[#CBD5E1] transition-all duration-300";
        }
      });
    }, { passive: true });
  });

  // 5. Project Category Filter
  const filterBtns = document.querySelectorAll("[data-filter]");
  const workCards = document.querySelectorAll("[data-category]");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.setAttribute("aria-pressed", String(active));
        if (active) {
          b.classList.add("bg-[#6D28D9]", "text-white", "border-[#6D28D9]");
          b.classList.remove("bg-white", "text-[#64748B]", "border-[#E2E8F0]");
        } else {
          b.classList.remove("bg-[#6D28D9]", "text-white", "border-[#6D28D9]");
          b.classList.add("bg-white", "text-[#64748B]", "border-[#E2E8F0]");
        }
      });

      workCards.forEach((card) => {
        const cats = (card.getAttribute("data-category") || "").split(" ");
        card.classList.toggle("hidden", filter !== "all" && !cats.includes(filter));
      });
    });
  });

  // 6. LIST | GRID View Toggle
  const viewBtns = document.querySelectorAll("[data-view-mode]");
  const workContainer = document.getElementById("work-container");

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-view-mode");
      if (!workContainer) return;

      viewBtns.forEach((b) => {
        const active = b === btn;
        b.setAttribute("aria-pressed", String(active));
        if (active) {
          b.classList.add("bg-[#6D28D9]", "text-white");
          b.classList.remove("text-[#64748B]");
        } else {
          b.classList.remove("bg-[#6D28D9]", "text-white");
          b.classList.add("text-[#64748B]");
        }
      });

      if (mode === "list") {
        workContainer.classList.remove("md:grid-cols-2");
        workContainer.classList.add("grid-cols-1");
        workCards.forEach((c) => c.classList.add("md:flex-row", "md:items-center"));
      } else {
        workContainer.classList.add("md:grid-cols-2");
        workCards.forEach((c) => c.classList.remove("md:flex-row", "md:items-center"));
      }
    });
  });

  // 7. Exact Studio Opening / Refresh Animation (Always plays on load & refresh)
  const preloader = document.getElementById("page-preloader");
  const preloaderCount = document.getElementById("preloader-count");
  const preloaderWords = document.querySelectorAll("#preloader-words li");

  function prepareHeroLayers() {
    const hide = (sel, tx = 0, ty = 20, sc = 1) => {
      document.querySelectorAll(sel).forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${sc})`;
        el.style.transition = "none";
      });
    };
    hide(".hero-shell", 0, 0, 0.97);
    hide(".hero-white-card", 28, 0, 1);
    hide(".hero-cutout-anim", 0, 44, 0.96);
    hide(".hero-stagger", 0, 18, 1);
    hide(".hero-card-pop", 0, 22, 0.9);
    hide(".tool-pop", 0, 12, 0.35);
  }

  function revealEl(el, delayMs, durationMs = 1050, easing = "cubic-bezier(0.22, 1, 0.36, 1)") {
    setTimeout(() => {
      el.style.transition = `opacity ${durationMs}ms ${easing}, transform ${durationMs}ms ${easing}`;
      el.style.opacity = "1";
      el.style.transform = "translate3d(0, 0, 0) scale(1)";
    }, delayMs);
  }

  function runHeroEntrance() {
    let t = 0;

    document.querySelectorAll(".hero-shell").forEach((el) => revealEl(el, t, 950));
    t += 380;

    document.querySelectorAll(".hero-white-card").forEach((el) => revealEl(el, t, 980));
    t += 380;

    document.querySelectorAll(".hero-cutout-anim").forEach((el) => revealEl(el, t, 1150));
    t += 340;

    document.querySelectorAll(".hero-stagger").forEach((el, idx) => {
      revealEl(el, t + idx * 210, 900, "cubic-bezier(0.05, 0.7, 0.1, 1)");
    });
    // Trigger masked line-by-line slide-up on Hero H1 using WAAPI (never leaves H1 hidden)
    document.querySelectorAll("#top .line-mask-inner").forEach((line, idx) => {
      if (line.animate) {
        line.animate(
          [
            { transform: "translateY(105%)", opacity: 0 },
            { transform: "translateY(0%)", opacity: 1 }
          ],
          {
            duration: 1150,
            delay: t + 200 + idx * 240,
            easing: "cubic-bezier(0.05, 0.7, 0.1, 1)",
            fill: "both"
          }
        );
      }
    });
    t += 680;

    document.querySelectorAll(".hero-card-pop").forEach((el, idx) => {
      revealEl(el, t + idx * 280, 950, "cubic-bezier(0.34, 1.56, 0.64, 1)");
    });
    t += 450;

    document.querySelectorAll(".tool-pop").forEach((el, idx) => {
      revealEl(el, t + idx * 210, 860, "cubic-bezier(0.34, 1.56, 0.64, 1)");
    });
  }

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  prepareHeroLayers();

  const hasVisited = sessionStorage.getItem("rz_visited") === "1";

  if (!hasVisited && preloader && preloaderCount) {
    sessionStorage.setItem("rz_visited", "1");
    const durationMs = 1400;
    const startTime = performance.now();

    function tickCounter(now) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      const val = Math.round(eased * 100);
      preloaderCount.textContent = String(val);

      const activeIdx = Math.min(3, Math.floor(val / 26));
      preloaderWords.forEach((li, i) => {
        li.classList.toggle("text-white", i <= activeIdx);
      });

      if (progress < 1) {
        requestAnimationFrame(tickCounter);
      } else {
        preloader.style.transition = "transform 750ms cubic-bezier(0.77, 0, 0.175, 1)";
        preloader.style.transform = "translateY(-100%)";
        setTimeout(() => {
          runHeroEntrance();
        }, 220);
        setTimeout(() => {
          preloader.style.display = "none";
        }, 800);
      }
    }

    requestAnimationFrame(tickCounter);
  } else {
    // On refresh: skip 0->100% preloader and build Hero element-by-element
    if (preloader) preloader.style.display = "none";
    requestAnimationFrame(() => {
      runHeroEntrance();
    });
  }

  // 8. Scroll Progress Bar + LottieFiles Motion Design WAAPI Choreography (Headings ALWAYS visible)
  const scrollProgress = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    if (!scrollProgress) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
    scrollProgress.style.width = `${pct}%`;
  }, { passive: true });

  const MD3_EMPHASIZED = "cubic-bezier(0.05, 0.7, 0.1, 1)";
  const BOUNCE_SETTLE = "cubic-bezier(0.175, 0.885, 0.32, 1.275)";

  if ("IntersectionObserver" in window) {
    // Section card / item choreography (unhurried editorial pace)
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const parent = el.closest(".stagger-section");
          const siblings = parent ? Array.from(parent.querySelectorAll(".grid-item")) : [el];
          const idx = Math.max(0, siblings.indexOf(el));
          const delay = Math.min(720, idx * 170);

          if (el.animate) {
            el.animate(
              [
                { opacity: 0.12, transform: "translate3d(0, 32px, 0) scale(0.95)" },
                { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" }
              ],
              { duration: 1050, delay, easing: MD3_EMPHASIZED, fill: "backwards" }
            );
          }
          revealObs.unobserve(el);
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".stagger-section .grid-item").forEach((el) => revealObs.observe(el));

    // Selection frame "mouse-drag pull" reveal + divider scale-X + Footer masked headline
    const frameObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          if (el.classList.contains("clip-reveal") && el.animate) {
            const isRtl = document.documentElement.dir === "rtl";
            el.animate(
              [
                {
                  clipPath: isRtl ? "inset(-34px -20px -20px 86%)" : "inset(-34px 86% -20px -18px)",
                  transform: "scale(0.90)",
                  transformOrigin: isRtl ? "100% 0%" : "0% 0%"
                },
                {
                  clipPath: "inset(-34px -20px -20px -18px)",
                  transform: "scale(1)",
                  transformOrigin: isRtl ? "100% 0%" : "0% 0%"
                }
              ],
              { duration: 1650, easing: MD3_EMPHASIZED, fill: "forwards" }
            );
          } else if (el.classList.contains("divider-scale") && el.animate) {
            const isRtl = document.documentElement.dir === "rtl";
            el.style.transformOrigin = isRtl ? "100% 50%" : "0% 50%";
            el.animate(
              [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
              { duration: 1350, easing: MD3_EMPHASIZED, fill: "forwards" }
            );
          } else if (el.classList.contains("line-mask-inner") && el.animate) {
            el.animate(
              [
                { transform: "translateY(105%)", opacity: 0 },
                { transform: "translateY(0%)", opacity: 1 }
              ],
              { duration: 1150, easing: BOUNCE_SETTLE, fill: "backwards" }
            );
          }
          frameObs.unobserve(el);
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".clip-reveal, .divider-scale, footer .line-mask-inner").forEach((el) => frameObs.observe(el));

    // About.widget mouse-drag pull: cursor drags from top-left (120x66) to bottom-right (725x398)
    const aboutDims = document.getElementById("about-frame-dims");
    const aboutCursor = document.getElementById("about-figma-cursor");
    if (aboutDims) {
      let dimsDone = false;
      const dimsObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !dimsDone) {
            dimsDone = true;
            if (aboutCursor && aboutCursor.animate) {
              const isRtl = document.documentElement.dir === "rtl";
              aboutCursor.animate(
                [
                  { transform: `translate(${isRtl ? "240px" : "-240px"}, -105px) scale(0.88)`, opacity: 1 },
                  { transform: "translate(0px, 0px) scale(1)", opacity: 1 }
                ],
                { duration: 1650, easing: MD3_EMPHASIZED, fill: "forwards" }
              );
            }
            const start = performance.now();
            const dur = 1650;
            function stepDims(now) {
              const p = Math.min(1, (now - start) / dur);
              const e = 1 - Math.pow(1 - p, 3);
              const w = Math.round(120 + (725 - 120) * e);
              const h = Math.round(66 + (398 - 66) * e);
              aboutDims.textContent = `About.widget · ${w} × ${h}`;
              if (p < 1) requestAnimationFrame(stepDims);
            }
            requestAnimationFrame(stepDims);
            dimsObs.disconnect();
          }
        });
      }, { threshold: 0.25 });
      dimsObs.observe(aboutDims);
    }
  }

  // 9. Mouse-Move Animations: Hero/Footer Spotlight + 3D Card Tilt + Tool Icon Magnetism
  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".hero-gradient").forEach((panel) => {
      panel.addEventListener("mousemove", (e) => {
        const rect = panel.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        panel.style.setProperty("--mx", `${x.toFixed(1)}%`);
        panel.style.setProperty("--my", `${y.toFixed(1)}%`);
      });
    });

    // Subtle 3D tilt on Work Cards
    document.querySelectorAll(".work-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });

    // Magnetic micro-pull on circular tool badges
    document.querySelectorAll(".tool-pop").forEach((badge) => {
      badge.addEventListener("mousemove", (e) => {
        const r = badge.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
        badge.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(1.08)`;
      });
      badge.addEventListener("mouseleave", () => {
        badge.style.transform = "";
      });
    });
  }

  // 10. Tactile Click Ripple on Buttons & Pill Links
  document.querySelectorAll("button, a.rounded-full, a.rounded-2xl").forEach((el) => {
    el.classList.add("ripple-host");
    el.addEventListener("click", (e) => {
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      el.appendChild(ripple);
      setTimeout(() => ripple.remove(), 580);
    });
  });
});
