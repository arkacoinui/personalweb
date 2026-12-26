export type Language = 'en' | 'fa';

export interface TranslationDict {
  brand: string;
  navWork: string;
  navAbout: string;
  navResume: string;
  navContact: string;
  heroEyebrow: string;
  heroCreative: string;
  heroTitle: string;
  heroIntro: string;
  viewCaseStudy: string;
  liveWebsite: string;
  timelineEyebrow: string;
  timelineTitle: string;
  timelineSpan: string;
  colProject: string;
  colYear: string;
  colType: string;
  footerEyebrow: string;
  footerHeading: string;
  backToTop: string;
  copyright: string;
  modalRoleLabel: string;
  modalOutcomeLabel: string;
  modalHighlightsLabel: string;
  modalUrlLabel: string;
  modalClose: string;
  modalJumpWork: string;
  caseStudyLabel: string;
  archiveProjectLabel: string;
  prevSlideAria: string;
  nextSlideAria: string;
  closeModalAria: string;
  copyEmailAria: string;
  emailCopied: string;
  skills: string[];
}

export const i18n: Record<Language, TranslationDict> = {
  en: {
    brand: 'KOUROSH KARAMI',
    navWork: 'WORK',
    navAbout: 'ABOUT',
    navResume: 'RESUME',
    navContact: 'CONTACT',
    heroEyebrow: 'KOUROSHKARAMI.COM — 6+ YEARS EXPERIENCE',
    heroCreative: 'Creative',
    heroTitle: 'PRODUCT DESIGNER & DESIGN ENGINEER',
    heroIntro:
      'Bridging product strategy and production-ready code with 6+ years in UI/UX and hands-on React, Vite & Tailwind CSS.',
    viewCaseStudy: 'View Case Study',
    liveWebsite: 'Live Website',
    timelineEyebrow: 'ARCHIVE & SELECTED WORKS',
    timelineTitle: 'Projects Timeline',
    timelineSpan: '2023 — 2026',
    colProject: 'PROJECT',
    colYear: 'YEAR',
    colType: 'TYPE',
    footerEyebrow: 'OPEN FOR SELECTIVE PRODUCT & DESIGN ENGINEERING ROLES',
    footerHeading: 'INTERESTED IN WORKING TOGETHER?',
    backToTop: 'Back to top',
    copyright: '© 2026 — Designed & Developed by Kourosh Karami',
    modalRoleLabel: 'ROLE & SCOPE',
    modalOutcomeLabel: 'KEY OUTCOME',
    modalHighlightsLabel: 'DELIVERABLES & FOCUS',
    modalUrlLabel: 'PREVIEW DOMAIN',
    modalClose: 'Close Preview',
    modalJumpWork: 'Open Interactive Preview',
    caseStudyLabel: 'CASE STUDY',
    archiveProjectLabel: 'SELECTED ARCHIVE',
    prevSlideAria: 'Previous case study',
    nextSlideAria: 'Next case study',
    closeModalAria: 'Close modal',
    copyEmailAria: 'Copy email address',
    emailCopied: 'Copied',
    skills: [
      'Product Design',
      'User Research',
      'Design Systems',
      'UI/UX',
      'Wireframing',
      'Prototyping',
      'React & Vite',
      'Tailwind CSS',
      'Information Architecture',
      'User Flow',
    ],
  },
  fa: {
    brand: 'کوروش کرمی',
    navWork: 'نمونه‌کارها',
    navAbout: 'درباره من',
    navResume: 'رزومه',
    navContact: 'تماس',
    heroEyebrow: 'KOUROSHKARAMI.COM — بیش از ۶ سال تجربه',
    heroCreative: 'خلاقیت در',
    heroTitle: 'طراح محصول و مهندس طراحی رابط',
    heroIntro:
      'پیوند استراتژی محصول و کدنویسی آماده تولید با بیش از ۶ سال تجربه UI/UX و تسلط عملی بر React، Vite و Tailwind CSS.',
    viewCaseStudy: 'مشاهده مطالعه موردی',
    liveWebsite: 'وب‌سایت زنده',
    timelineEyebrow: 'آرشیو و پروژه‌های منتخب',
    timelineTitle: 'جدول زمانی پروژه‌ها',
    timelineSpan: '۲۰۲۳ — ۲۰۲۶',
    colProject: 'پروژه',
    colYear: 'سال',
    colType: 'نوع',
    footerEyebrow: 'آماده همکاری در پروژه‌های منتخب طراحی محصول و فرانت‌اند',
    footerHeading: 'آماده همکاری با هم هستیم؟',
    backToTop: 'بازگشت به بالا',
    copyright: '© ۲۰۲۶ — طراحی و توسعه توسط کوروش کرمی',
    modalRoleLabel: 'نقش و دامنه کار',
    modalOutcomeLabel: 'دستاورد کلیدی',
    modalHighlightsLabel: 'خروجی‌ها و تمرکز پروژه',
    modalUrlLabel: 'دامنه پیش‌نمایش',
    modalClose: 'بستن پیش‌نمایش',
    modalJumpWork: 'باز کردن پیش‌نمایش تعاملی',
    caseStudyLabel: 'مطالعه موردی',
    archiveProjectLabel: 'آرشیو منتخب',
    prevSlideAria: 'مطالعه موردی قبلی',
    nextSlideAria: 'مطالعه موردی بعدی',
    closeModalAria: 'بستن پنجره',
    copyEmailAria: 'کپی کردن نشانی ایمیل',
    emailCopied: 'کپی شد',
    skills: [
      'طراحی محصول',
      'پژوهش کاربر',
      'دیزاین سیستم',
      'UI/UX',
      'وایرفریمینگ',
      'پروتوتایپینگ',
      'React و Vite',
      'Tailwind CSS',
      'معماری اطلاعات',
      'جریان کاربر',
    ],
  },
};

export type CaseStudyId = 'varniko' | 'tradersmaverick' | 'newmaaw' | 'xtudio';

export interface CaseStudyCopy {
  tags: string;
  readTime: string;
  title: string;
  desc: string;
  metricValue: string;
  metricLabel: string;
  role: string;
  summary: string;
  highlights: string[];
}

export interface CaseStudy {
  id: CaseStudyId;
  num: string;
  glowClass: string;
  accentTextClass: string;
  url: string;
  en: CaseStudyCopy;
  fa: CaseStudyCopy;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'varniko',
    num: '01',
    glowClass: 'bg-accent-indigo/15',
    accentTextClass: 'text-accent-indigo',
    url: 'app.varniko.ai',
    en: {
      tags: 'WEB • AI SAAS • PRODUCT MANAGEMENT',
      readTime: '6 min Read',
      title: 'Varniko AI',
      desc: 'End-to-end product design, roadmap, and full React frontend implementation.',
      metricValue: '+42% Faster Shipping',
      metricLabel:
        'From PRD ideation to production React components in one unified workspace.',
      role: 'Lead Product Designer & Frontend Engineer (React, Vite, Tailwind)',
      summary:
        'Architected Varniko AI from zero to production: defined the product roadmap, built a token-driven Design System, and shipped the interactive React workspace.',
      highlights: [
        'Token-driven component system with 128 production React primitives',
        'Roadmap-to-codegen workflow eliminating handoff drift across sprints',
        'Interactive prompt-to-UI canvas with sub-2s preview feedback loops',
      ],
    },
    fa: {
      tags: 'وب • هوش مصنوعی SAAS • مدیریت محصول',
      readTime: '۶ دقیقه مطالعه',
      title: 'Varniko AI',
      desc: 'طراحی جامع محصول، تدوین نقشه راه و پیاده‌سازی کامل فرانت‌اند با React.',
      metricValue: '۴۲٪ سرعت بیشتر در انتشار',
      metricLabel:
        'از ایده‌پردازی PRD تا کامپوننت‌های آماده تولید React در یک فضای کاری یکپارچه.',
      role: 'طراح ارشد محصول و مهندس فرانت‌اند (React، Vite، Tailwind)',
      summary:
        'طراحی و توسعه Varniko AI از صفر تا تولید: تدوین نقشه راه محصول، ساخت دیزاین سیستم مبتنی بر توکن و پیاده‌سازی محیط کاربری تعاملی.',
      highlights: [
        'دیزاین سیستم مبتنی بر توکن با ۱۲۸ کامپوننت آماده تولید در React',
        'یکپارچه‌سازی نقشه راه تا تولید کد برای حذف خطای انتقال طراحی',
        'بوم تعاملی تبدیل پرامپت به رابط کاربری با پیش‌نمایش زیر ۲ ثانیه',
      ],
    },
  },
  {
    id: 'tradersmaverick',
    num: '02',
    glowClass: 'bg-accent-emerald/15',
    accentTextClass: 'text-accent-emerald',
    url: 'desk.tradersmaverick.es',
    en: {
      tags: 'WEB • FINTECH • SPAIN',
      readTime: '7 min Read',
      title: 'TradersMaverick',
      desc: 'Zero-to-one product and trading interface design for an international Spanish team.',
      metricValue: '0→1 Launch in 10 Weeks',
      metricLabel:
        'High-density order execution & risk analytics interface built for active traders.',
      role: 'Senior Product Designer (Remote, Spain)',
      summary:
        'Designed a zero-to-one multi-asset trading desk with real-time order books, instant position sizing, and distraction-free dark mode ergonomics.',
      highlights: [
        'Low-fatigue dark trading ergonomics tuned for multi-hour desk sessions',
        'Live order book layout with tabular numerals and clear spread framing',
        'Streamlined execution controls balancing speed with risk confirmation',
      ],
    },
    fa: {
      tags: 'وب • فین‌تک • اسپانیا',
      readTime: '۷ دقیقه مطالعه',
      title: 'TradersMaverick',
      desc: 'طراحی محصول از صفر تا یک و رابط معاملاتی برای یک تیم بین‌المللی در اسپانیا.',
      metricValue: 'انتشار از صفر تا یک در ۱۰ هفته',
      metricLabel:
        'رابط اجرای سریع سفارش‌ها و تحلیل ریسک برای معامله‌گران حرفه‌ای.',
      role: 'طراح ارشد محصول (همکاری ریموت با تیم اسپانیا)',
      summary:
        'طراحی پلتفرم معاملاتی چنددارایی با دفتر سفارش لحظه‌ای، محاسبه سریع حجم معامله و ارگونومی دارک‌مود بدون حواس‌پرتی.',
      highlights: [
        'ارگونومی دارک‌مود کم‌خستگی مناسب جلسات طولانی معاملاتی',
        'چیدمان دفتر سفارش لحظه‌ای با اعداد هم‌عرض و نمایش شفاف اسپرد',
        'کنترل‌های اجرای سریع سفارش با تعادل میان سرعت و مدیریت ریسک',
      ],
    },
  },
  {
    id: 'newmaaw',
    num: '03',
    glowClass: 'bg-accent-amber/15',
    accentTextClass: 'text-accent-amber',
    url: 'portal.newmaaw.com',
    en: {
      tags: 'WEB • UX AUDIT • PERSONA MODELING',
      readTime: '5 min Read',
      title: 'Newmaaw',
      desc: 'UX redesign and persona modeling for 45–70 y/o livestock industry operators.',
      metricValue: '68% Task Completion Lift',
      metricLabel:
        'High-contrast typography & simplified field workflows tailored for senior operators.',
      role: 'Lead UX Researcher & Product Designer',
      summary:
        'Conducted field interviews and persona modeling for 45–70 y/o livestock managers, eliminating nested menus and boosting daily log completion by 68%.',
      highlights: [
        'On-site qualitative interviews & persona modeling across senior operators',
        'Oversized touch targets designed for one-handed field tablet logging',
        'Flat high-contrast navigation eliminating deep nested operational menus',
      ],
    },
    fa: {
      tags: 'وب • ممیزی UX • مدلسازی پرسونا',
      readTime: '۵ دقیقه مطالعه',
      title: 'Newmaaw',
      desc: 'بازطراحی تجربه کاربری و مدلسازی پرسونا برای بهره‌برداران ۴۵ تا ۷۰ ساله صنعت دامپروری.',
      metricValue: '۶۸٪ بهبود نرخ تکمیل کارها',
      metricLabel:
        'تایپوگرافی پرکنتراست و جریان‌های کاری ساده متناسب با کاربران باسابقه.',
      role: 'پژوهشگر ارشد UX و طراح محصول',
      summary:
        'انجام مصاحبه‌های میدانی و مدلسازی پرسونا برای مدیران ۴۵ تا ۷۰ ساله دامپروری، حذف منوهای تودرتو و افزایش ۶۸ درصدی ثبت گزارش‌های روزانه.',
      highlights: [
        'مصاحبه‌های میدانی کیفی و مدلسازی پرسونا برای کاربران باسابقه',
        'طراحی نواحی لمسی بزرگ متناسب با ثبت گزارش روی تبلت‌های میدانی',
        'ناوبری مسطح و پرکنتراست با حذف منوهای تودرتوی عملیاتی',
      ],
    },
  },
  {
    id: 'xtudio',
    num: '04',
    glowClass: 'bg-accent-violet/15',
    accentTextClass: 'text-accent-violet',
    url: 'studio.xtudio.ai',
    en: {
      tags: 'WEB • AI MEDIA • PRODUCT DESIGN',
      readTime: '6 min Read',
      title: 'Xtudio AI',
      desc: 'Workspace and workflow redesign for an AI media generation web app.',
      metricValue: '3.2x Faster Generation Loop',
      metricLabel:
        'Unified prompt composer, model parameters, and real-time render gallery.',
      role: 'Senior Product Designer',
      summary:
        'Redesigned Xtudio AI’s fragmented modal workflow into a fluid dark-room canvas with instant parameter presets and non-blocking render queues.',
      highlights: [
        'Single-pane dark-room canvas replacing fragmented parameter modals',
        'Non-blocking 4x generation queue with instant seed comparison',
        'Reusable aspect ratio and model version presets for rapid iteration',
      ],
    },
    fa: {
      tags: 'وب • رسانه هوش مصنوعی • طراحی محصول',
      readTime: '۶ دقیقه مطالعه',
      title: 'Xtudio AI',
      desc: 'بازطراحی محیط کار و جریان تولید محتوا برای یک وب‌اپلیکیشن تولید رسانه با هوش مصنوعی.',
      metricValue: '۳.۲ برابر چرخه تولید سریع‌تر',
      metricLabel:
        'یکپارچه‌سازی پرامپت‌نویس، تنظیمات مدل و گالری رندر لحظه‌ای.',
      role: 'طراح ارشد محصول',
      summary:
        'بازطراحی جریان پراکنده مودال‌های Xtudio AI به یک بوم کاری یکپارچه با پیش‌تنظیم‌های فوری و صف رندر غیرمسدودکننده.',
      highlights: [
        'بوم کاری یکپارچه دارک‌روم به جای مودال‌های پراکنده تنظیمات',
        'صف رندر غیرمسدودکننده ۴تایی با مقایسه فوری Seedها',
        'پیش‌تنظیم‌های آماده نسبت تصویر و نسخه مدل برای تکرار سریع',
      ],
    },
  },
];

export interface ArchiveProjectDetail {
  id: string;
  url: string;
  year: string;
  en: {
    title: string;
    role: string;
    outcome: string;
    summary: string;
    highlights: string[];
  };
  fa: {
    title: string;
    role: string;
    outcome: string;
    summary: string;
    highlights: string[];
  };
}

export interface TimelineRow {
  id: string;
  name: string;
  year: string;
  typeEn: string;
  typeFa: string;
  slideIndex: number | null;
  archiveDetail?: ArchiveProjectDetail;
}

export const timelineRows: TimelineRow[] = [
  {
    id: 'varniko',
    name: 'Varniko AI',
    year: '2026',
    typeEn: 'Case Study',
    typeFa: 'مطالعه موردی',
    slideIndex: 0,
  },
  {
    id: 'tradersmaverick',
    name: 'TradersMaverick',
    year: '2026',
    typeEn: 'Case Study',
    typeFa: 'مطالعه موردی',
    slideIndex: 1,
  },
  {
    id: 'newmaaw',
    name: 'Newmaaw',
    year: '2025–2026',
    typeEn: 'Case Study',
    typeFa: 'مطالعه موردی',
    slideIndex: 2,
  },
  {
    id: 'xtudio',
    name: 'Xtudio AI',
    year: '2025–2026',
    typeEn: 'Case Study',
    typeFa: 'مطالعه موردی',
    slideIndex: 3,
  },
  {
    id: 'ravirex',
    name: 'Ravirex',
    year: '2025',
    typeEn: 'Website Live',
    typeFa: 'وب‌سایت زنده',
    slideIndex: null,
    archiveDetail: {
      id: 'ravirex',
      url: 'ravirex.com',
      year: '2025',
      en: {
        title: 'Ravirex',
        role: 'Product Designer & Frontend Developer',
        outcome: 'Launched Responsive Web Platform',
        summary:
          'Designed and built the brand identity, editorial product pages, and responsive frontend architecture for Ravirex.',
        highlights: [
          'Editorial web typography & structured service narrative',
          'Responsive multi-breakpoint layout built with Tailwind CSS',
          'Performance-focused asset delivery and crisp motion polish',
        ],
      },
      fa: {
        title: 'Ravirex',
        role: 'طراح محصول و توسعه‌دهنده فرانت‌اند',
        outcome: 'راه‌اندازی پلتفرم وب واکنش‌گرا',
        summary:
          'طراحی و پیاده‌سازی هویت دیجیتال، صفحات معرفی محصول و ساختار واکنش‌گرای فرانت‌اند برای پلتفرم Ravirex.',
        highlights: [
          'تایپوگرافی ادیتوریال و روایت ساختاریافته خدمات',
          'چیدمان واکنش‌گرا در تمام ابعاد نمایشگر با Tailwind CSS',
          'بهینه‌سازی سرعت بارگذاری و ریزتعامل‌های نرم',
        ],
      },
    },
  },
  {
    id: 'joorabchian',
    name: 'Joorabchian Group',
    year: '2025',
    typeEn: 'Website Live',
    typeFa: 'وب‌سایت زنده',
    slideIndex: null,
    archiveDetail: {
      id: 'joorabchian',
      url: 'joorabchiangroup.com',
      year: '2025',
      en: {
        title: 'Joorabchian Group',
        role: 'UI/UX Designer & Design Engineer',
        outcome: 'Corporate Digital Flagship Delivered',
        summary:
          'Crafted a refined corporate digital presence for Joorabchian Group with bilingual content architecture and restrained monochrome styling.',
        highlights: [
          'Bilingual Persian/English information architecture with RTL fidelity',
          'Executive presentation layout emphasizing clarity and trust',
          'Clean modular component library for ongoing content updates',
        ],
      },
      fa: {
        title: 'Joorabchian Group',
        role: 'طراح UI/UX و مهندس طراحی رابط',
        outcome: 'تحویل وب‌سایت رسمی گروه',
        summary:
          'طراحی و اجرای حضور دیجیتال رسمی گروه جورابچیان با معماری محتوای دوزبانه و زیبایی‌شناسی مینیمال و ماندگار.',
        highlights: [
          'معماری اطلاعات دوزبانه فارسی و انگلیسی با پشتیبانی دقیق RTL',
          'چیدمان رسمی با تمرکز بر خوانایی و اعتمادسازمانی',
          'کتابخانه کامپوننت ماژولار برای توسعه آسان محتوا',
        ],
      },
    },
  },
  {
    id: 'arkacoin',
    name: 'Arkacoin',
    year: '2023–2025',
    typeEn: 'View Gallery',
    typeFa: 'مشاهده گالری',
    slideIndex: null,
    archiveDetail: {
      id: 'arkacoin',
      url: 'arkacoin.ui',
      year: '2023–2025',
      en: {
        title: 'Arkacoin',
        role: 'Senior UI/UX Designer & System Architect',
        outcome: '2-Year Multi-Surface Design Evolution',
        summary:
          'Led visual design direction, component systems, and web3/fintech interface exploration across multiple Arkacoin product iterations.',
        highlights: [
          'Unified dark-mode visual language spanning web and mobile screens',
          'Comprehensive Figma token kit mirrored in frontend implementation',
          'Iterative usability improvements on wallet and portfolio flows',
        ],
      },
      fa: {
        title: 'Arkacoin',
        role: 'طراح ارشد UI/UX و معمار سیستم طراحی',
        outcome: 'تکامل دوساله طراحی در چندین پلتفرم',
        summary:
          'هدایت بصری، طراحی دیزاین سیستم و بازطراحی رابط‌های کاربری وب و موبایل برای نسل‌های مختلف محصول Arkacoin.',
        highlights: [
          'زبان بصری یکپارچه دارک‌مود در تمام صفحات وب و موبایل',
          'کیت جامع توکن‌های Figma هماهنگ با پیاده‌سازی فرانت‌اند',
          'بهبودهای پیوسته کاربردپذیری در جریان‌های کیف‌پول و پورتفولیو',
        ],
      },
    },
  },
];
