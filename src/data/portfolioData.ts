export type Language = 'en' | 'fa';

export type SkillId =
  | 'product-design'
  | 'user-research'
  | 'design-systems'
  | 'ui-ux'
  | 'wireframing'
  | 'prototyping'
  | 'react-vite'
  | 'tailwind'
  | 'ia'
  | 'user-flow';

export interface SkillItem {
  id: SkillId;
  label: string;
}

export interface TranslationDict {
  brand: string;
  navWork: string;
  navAbout: string;
  navResume: string;
  navContact: string;
  heroNativePrefix: string;
  heroRoleBadge: string;
  heroManifestoTail: string;
  heroCreative: string;
  heroWordOne: string;
  heroWordTwo: string;
  heroAccentToggle: string;
  heroAccentNames: [string, string, string];
  heroFootnote: string;
  partnerPrefix: string;
  partnerRole: string;
  partnerSuffix: string;
  bioHi: string;
  bioName: string;
  bioSince: string;
  bioSinceYear: string;
  bioFocused: string;
  bioAndBuilding: string;
  bioBrands: string;
  bioExperiences: string;
  bioEnding: string;
  skillsLead: string;
  featuredWorkTitle: string;
  viewCaseStudy: string;
  liveWebsite: string;
  livePreviewLabel: string;
  soundLabel: string;
  soundPlayingLabel: string;
  insightsLabel: string;
  timelineTitle: string;
  colProject: string;
  colYear: string;
  colType: string;
  footerHeadline: string;
  footerSubtext: string;
  contactMeLabel: string;
  backToTop: string;
  copyrightLineOne: string;
  copyrightLineTwo: string;
  linkedinLabel: string;
  githubLabel: string;
  telegramLabel: string;
  instagramLabel: string;
  modalRoleLabel: string;
  modalOutcomeLabel: string;
  modalHighlightsLabel: string;
  modalClose: string;
  caseStudyLabel: string;
  archiveProjectLabel: string;
  closeModalAria: string;
  copyEmailAria: string;
  emailCopied: string;
  skills: SkillItem[];
}

export const PARTNER_BRANDS = [
  'Varniko AI',
  'TradersMaverick',
  'Newmaaw',
  'Xtudio AI',
  'RIRAVEX',
  'Joorabchian Group',
  'Arkacoin',
];

export const i18n: Record<Language, TranslationDict> = {
  en: {
    brand: 'KOUROSH KARAMI',
    navWork: 'WORK',
    navAbout: 'ABOUT',
    navResume: 'RESUME',
    navContact: 'CONTACT',
    heroNativePrefix: '',
    heroRoleBadge: 'PRODUCT DESIGNER',
    heroManifestoTail:
      'crafting thoughtful human experiences and production-ready React interfaces.',
    heroCreative: 'Creative',
    heroWordOne: 'PRODUCT',
    heroWordTwo: 'DESIGNER',
    heroAccentToggle: 'Switch accent',
    heroAccentNames: ['Tangerine', 'Violet', 'Emerald'],
    heroFootnote: '6+ YEARS • PRODUCT DESIGN • DESIGN SYSTEMS • FRONTEND',
    partnerPrefix: 'Partnering as a',
    partnerRole: 'Senior Product Designer & Design Engineer',
    partnerSuffix: 'with teams at',
    bioHi: 'Hi, I am',
    bioName: 'Kourosh',
    bioSince: ', practicing design since',
    bioSinceYear: '2020',
    bioFocused: 'focused on designing',
    bioAndBuilding: 'and building digital products',
    bioBrands: ', design systems',
    bioExperiences: 'and experiences',
    bioEnding: '.',
    skillsLead: 'with my skills in:',
    featuredWorkTitle: 'Featured Work',
    viewCaseStudy: 'View Case Study',
    liveWebsite: 'Live Website',
    livePreviewLabel: 'Live Preview',
    soundLabel: 'Sound',
    soundPlayingLabel: 'Playing',
    insightsLabel: 'INSIGHTS',
    timelineTitle: 'Timeline',
    colProject: 'PROJECTS',
    colYear: 'YEAR',
    colType: 'TYPE',
    footerHeadline: 'Let’s build something meaningful together.',
    footerSubtext:
      'Available for senior product design roles, design engineering collaborations, and select freelance projects.',
    contactMeLabel: 'Contact me:',
    backToTop: 'Back to top',
    copyrightLineOne: '© 2026 - All Rights Reserved',
    copyrightLineTwo: 'Designed & Developed by Kourosh Karami',
    linkedinLabel: 'LINKEDIN',
    githubLabel: 'GITHUB',
    telegramLabel: 'TELEGRAM',
    instagramLabel: 'INSTAGRAM',
    modalRoleLabel: 'ROLE & SCOPE',
    modalOutcomeLabel: 'KEY OUTCOME',
    modalHighlightsLabel: 'DELIVERABLES & FOCUS',
    modalClose: 'Close Preview',
    caseStudyLabel: 'CASE STUDY',
    archiveProjectLabel: 'ARCHIVE PROJECT',
    closeModalAria: 'Close modal',
    copyEmailAria: 'Copy email address',
    emailCopied: 'Copied',
    skills: [
      { id: 'product-design', label: 'Product Design' },
      { id: 'user-research', label: 'User Research' },
      { id: 'design-systems', label: 'Design Systems' },
      { id: 'ui-ux', label: 'UI/UX' },
      { id: 'wireframing', label: 'Wireframing' },
      { id: 'prototyping', label: 'Prototyping' },
      { id: 'react-vite', label: 'React & Vite' },
      { id: 'tailwind', label: 'Tailwind CSS' },
      { id: 'ia', label: 'Information Architecture' },
      { id: 'user-flow', label: 'User Flow' },
    ],
  },
  fa: {
    brand: 'کورش کرمی',
    navWork: 'نمونه‌کارها',
    navAbout: 'درباره من',
    navResume: 'رزومه',
    navContact: 'تماس',
    heroNativePrefix: '',
    heroRoleBadge: 'طراح ارشد محصول',
    heroManifestoTail:
      'متمرکز بر خلق تجربه‌های انسانی ماندگار و پیاده‌سازی رابط‌های کاربری React آماده تولید.',
    heroCreative: 'طراحی خلاقانه',
    heroWordOne: 'طراح ارشد محصول',
    heroWordTwo: 'و مهندس فرانت‌اند',
    heroAccentToggle: 'تغییر رنگ تاکیدی',
    heroAccentNames: ['نارنجی', 'بنفش', 'زمردی'],
    heroFootnote: 'بیش از ۶ سال تجربه • طراحی محصول • دیزاین سیستم • فرانت‌اند',
    partnerPrefix: 'همکاری به‌عنوان',
    partnerRole: 'طراح ارشد محصول و مهندس فرانت‌اند',
    partnerSuffix: 'با تیم‌های',
    bioHi: 'سلام، من',
    bioName: 'کورش',
    bioSince: 'هستم؛ از سال',
    bioSinceYear: '۲۰۲۰',
    bioFocused: 'در حوزه طراحی',
    bioAndBuilding: 'و ساخت محصولات دیجیتال',
    bioBrands: '، دیزاین سیستم‌ها',
    bioExperiences: 'و تجربه‌های کاربری',
    bioEnding: ' فعالیت می‌کنم.',
    skillsLead: 'با تخصص و مهارت در:',
    featuredWorkTitle: 'پروژه‌های منتخب',
    viewCaseStudy: 'مشاهده مطالعه موردی',
    liveWebsite: 'وب‌سایت زنده',
    livePreviewLabel: 'پیش‌نمایش زنده',
    soundLabel: 'صدا',
    soundPlayingLabel: 'در حال پخش',
    insightsLabel: 'دستاوردها',
    timelineTitle: 'جدول زمانی',
    colProject: 'پروژه‌ها',
    colYear: 'سال',
    colType: 'نوع',
    footerHeadline: 'بیایید محصولی ماندگار و اثرگذار بسازیم.',
    footerSubtext:
      'آماده همکاری برای موقعیت‌های ارشد طراحی محصول، مهندسی طراحی و پروژه‌های منتخب فریلنسری.',
    contactMeLabel: 'راه‌های ارتباطی:',
    backToTop: 'بازگشت به بالا',
    copyrightLineOne: '© ۲۰۲۶ — تمامی حقوق محفوظ است',
    copyrightLineTwo: 'طراحی و توسعه توسط کورش کرمی',
    linkedinLabel: 'لینکدین',
    githubLabel: 'گیت‌هاب',
    telegramLabel: 'تلگرام',
    instagramLabel: 'اینستاگرام',
    modalRoleLabel: 'نقش و دامنه کار',
    modalOutcomeLabel: 'نتیجه کلیدی',
    modalHighlightsLabel: 'خروجی‌ها و تمرکز پروژه',
    modalClose: 'بستن پیش‌نمایش',
    caseStudyLabel: 'مطالعه موردی',
    archiveProjectLabel: 'پروژه آرشیو',
    closeModalAria: 'بستن پنجره',
    copyEmailAria: 'کپی نشانی ایمیل',
    emailCopied: 'کپی شد',
    skills: [
      { id: 'product-design', label: 'طراحی محصول' },
      { id: 'user-research', label: 'پژوهش کاربر' },
      { id: 'design-systems', label: 'دیزاین سیستم' },
      { id: 'ui-ux', label: 'طراحی UI/UX' },
      { id: 'wireframing', label: 'وایرفریمینگ' },
      { id: 'prototyping', label: 'پروتوتایپینگ' },
      { id: 'react-vite', label: 'React و Vite' },
      { id: 'tailwind', label: 'Tailwind CSS' },
      { id: 'ia', label: 'معماری اطلاعات' },
      { id: 'user-flow', label: 'جریان کاربر' },
    ],
  },
};

export type CaseStudyId = 'varniko' | 'joorabchian' | 'newmaaw' | 'xtudio';

export interface CaseStudyInsight {
  value: string;
  label: string;
}

export interface CaseStudyCopy {
  tags: string;
  readTime: string;
  headlineBold: string;
  headlineLight: string;
  metricValue: string;
  metricLabel: string;
  role: string;
  summary: string;
  highlights: string[];
  insights?: CaseStudyInsight[];
}

export interface CaseStudy {
  id: CaseStudyId;
  num: string;
  numFa: string;
  layout: 'full' | 'half';
  stageBgClass: string;
  url: string;
  liveUrl?: string;
  videoSrc?: string;
  hasLiveWebsite: boolean;
  skillIds: SkillId[];
  en: CaseStudyCopy;
  fa: CaseStudyCopy;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'varniko',
    num: '01',
    numFa: '۰۱',
    layout: 'full',
    stageBgClass: 'bg-butter',
    url: 'varnikoai.ir',
    liveUrl: 'https://varnikoai.ir',
    videoSrc: '/projects/varniko.mp4',
    hasLiveWebsite: true,
    skillIds: ['product-design', 'design-systems', 'react-vite', 'tailwind', 'prototyping'],
    en: {
      tags: '• WEB   • AI SAAS   • +42% FASTER SHIPPING',
      readTime: '6 min Read',
      headlineBold: 'Varniko AI : an AI Product Workspace',
      headlineLight:
        'with end-to-end product design, roadmap architecture, and full React frontend implementation.',
      metricValue: '+42% Faster Shipping',
      metricLabel:
        'From PRD ideation to production React components in one unified workspace.',
      role: 'Lead Product Designer & Frontend Engineer (React, Vite, Tailwind)',
      summary:
        'Architected Varniko AI from zero to production: defined the product roadmap, built a token-driven Design System, and shipped the interactive React workspace.',
      highlights: [
        'Token-driven component system with 128 production React primitives',
        'Roadmap-to-codegen workflow eliminating handoff drift across sprints',
        'Interactive prompt-to-UI canvas with 1.4s build feedback loops',
      ],
    },
    fa: {
      tags: 'وب  •  هوش مصنوعی SaaS  •  ۴۲٪ انتشار سریع‌تر',
      readTime: '۶ دقیقه مطالعه',
      headlineBold: 'Varniko AI — فضای کاری هوشمند محصول',
      headlineLight:
        'طراحی جامع محصول، تدوین نقشه راه و پیاده‌سازی کامل فرانت‌اند با React از ایده تا انتشار.',
      metricValue: '۴۲٪ سرعت بیشتر در انتشار',
      metricLabel:
        'از ایده‌پردازی PRD تا کامپوننت‌های آماده تولید React در یک محیط کاری یکپارچه.',
      role: 'طراح ارشد محصول و مهندس فرانت‌اند (React، Vite، Tailwind)',
      summary:
        'طراحی و توسعه Varniko AI از صفر تا تولید: تدوین نقشه راه محصول، ساخت دیزاین سیستم مبتنی بر توکن و پیاده‌سازی فضای کار تعاملی در React.',
      highlights: [
        'دیزاین سیستم مبتنی بر توکن با ۱۲۸ کامپوننت آماده تولید در React',
        'یکپارچه‌سازی نقشه راه تا تولید کد برای حذف خطای انتقال میان طراحی و توسعه',
        'بوم تعاملی تبدیل پرامپت به رابط کاربری با زمان بیلد ۱.۴ ثانیه',
      ],
    },
  },
  {
    id: 'joorabchian',
    num: '02',
    numFa: '۰۲',
    layout: 'half',
    stageBgClass: 'bg-mint',
    url: 'joorabchian.com',
    liveUrl: 'https://joorabchian.com',
    videoSrc: '/projects/joorabchian.mp4',
    hasLiveWebsite: true,
    skillIds: ['product-design', 'ui-ux', 'react-vite', 'tailwind', 'design-systems'],
    en: {
      tags: '• WEB   • FULL-STACK   • PRODUCT DESIGN',
      readTime: '6 min Read',
      headlineBold: 'Joorabchian Group : End-to-End Platform',
      headlineLight:
        'designed and engineered across product, frontend, and backend.',
      metricValue: 'Full-Stack Production Launch',
      metricLabel:
        'End-to-end UX architecture, responsive frontend, and backend deployed live on joorabchian.com.',
      role: 'Product Designer & Full-Stack Developer (Frontend & Backend)',
      summary:
        'Led the complete product lifecycle—from UX architecture and responsive UI design to full frontend and backend implementation and deployment.',
      highlights: [
        'End-to-end ownership from product discovery and UI/UX design to full-stack engineering.',
        'Custom responsive frontend built for speed, visual clarity, and seamless mobile/desktop usability.',
        'Complete backend implementation, data handling, and production deployment.',
      ],
    },
    fa: {
      tags: '• وب   • طراحی محصول   • فول‌استک',
      readTime: '۶ دقیقه مطالعه',
      headlineBold: 'گروه جورابچیان :',
      headlineLight: 'طراحی محصول و پیاده‌سازی کامل فرانت‌اند و بک‌اند.',
      metricValue: 'استقرار کامل روی joorabchian.com',
      metricLabel:
        'معماری تجربه کاربری، فرانت‌اند واکنش‌گرا و توسعه کامل بک‌اند تا استقرار نهایی.',
      role: 'طراح محصول و توسعه‌دهنده فول‌استک (فرانت‌اند و بک‌اند)',
      summary:
        'اجرای صفر تا صد پروژه شامل معماری تجربه کاربری، طراحی رابط کاربری واکنش‌گرا، توسعه کامل فرانت‌اند و بک‌اند و استقرار نهایی روی دامنه joorabchian.com.',
      highlights: [
        'مالکیت کامل پروژه از کشف محصول و طراحی UI/UX تا مهندسی فول‌استک.',
        'توسعه فرانت‌اند اختصاصی و واکنش‌گرا با تمرکز بر سرعت، وضوح بصری و تجربه یکپارچه موبایل و دسکتاپ.',
        'پیاده‌سازی کامل بک‌اند، مدیریت داده‌ها و استقرار نهایی در محیط تولید.',
      ],
    },
  },
  {
    id: 'newmaaw',
    num: '03',
    numFa: '۰۳',
    layout: 'half',
    stageBgClass: 'bg-apricot',
    url: 'newmaaw.ir',
    liveUrl: 'https://newmaaw.ir',
    videoSrc: '/projects/newmaaw.mp4',
    hasLiveWebsite: true,
    skillIds: ['user-research', 'ia', 'wireframing', 'user-flow'],
    en: {
      tags: '• WEB   • UX AUDIT   • +68% COMPLETION',
      readTime: '5 min Read',
      headlineBold: "Redesigned Newmaaw's Accessibility",
      headlineLight:
        'through persona modeling for 45–70 y/o livestock industry operators.',
      metricValue: '+68% Task Completion Lift',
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
      tags: 'وب  •  ممیزی UX  •  ۶۸٪ بهبود نرخ تکمیل',
      readTime: '۵ دقیقه مطالعه',
      headlineBold: 'بازطراحی تجربه کاربری و دسترس‌پذیری Newmaaw',
      headlineLight:
        'از طریق پژوهش میدانی و مدلسازی پرسونا برای بهره‌برداران ۴۵ تا ۷۰ ساله صنعت دامپروری.',
      metricValue: '۶۸٪ بهبود نرخ تکمیل کارها',
      metricLabel:
        'تایپوگرافی پرکنتراست و جریان‌های کاری ساده متناسب با کاربران باسابقه در محیط میدانی.',
      role: 'پژوهشگر ارشد UX و طراح محصول',
      summary:
        'انجام مصاحبه‌های میدانی و مدلسازی پرسونا برای مدیران ۴۵ تا ۷۰ ساله دامپروری، حذف منوهای تودرتو و افزایش ۶۸ درصدی ثبت گزارش‌های روزانه.',
      highlights: [
        'مصاحبه‌های کیفی میدانی و مدلسازی دقیق پرسونا برای کاربران باسابقه',
        'طراحی نواحی لمسی بزرگ متناسب با ثبت گزارش روی تبلت‌های میدانی',
        'ناوبری مسطح و پرکنتراست با حذف منوهای تودرتوی عملیاتی',
      ],
    },
  },
  {
    id: 'xtudio',
    num: '04',
    numFa: '۰۴',
    layout: 'full',
    stageBgClass: 'bg-lavender',
    url: 'xtudioai.com',
    liveUrl: 'https://xtudioai.com',
    videoSrc: '/projects/xtudio.mp4',
    hasLiveWebsite: true,
    skillIds: ['product-design', 'ui-ux', 'prototyping', 'ia'],
    en: {
      tags: '• WEB   • AI MEDIA   • 3.2X FASTER LOOP',
      readTime: '6 min Read',
      headlineBold: 'Xtudio AI : Generative Media Studio',
      headlineLight:
        'workspace and workflow redesign delivering a unified prompt composer and non-blocking render canvas.',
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
      tags: 'وب  •  رسانه هوش مصنوعی  •  ۳.۲ برابر سریع‌تر',
      readTime: '۶ دقیقه مطالعه',
      headlineBold: 'Xtudio AI — استودیوی تولید رسانه با هوش مصنوعی',
      headlineLight:
        'بازطراحی فضای کار و جریان تولید محتوا با پرامپت‌نویس یکپارچه و گالری رندر لحظه‌ای.',
      metricValue: '۳.۲ برابر چرخه تولید سریع‌تر',
      metricLabel:
        'یکپارچه‌سازی پرامپت‌نویس، تنظیمات مدل و گالری رندر لحظه‌ای در یک بوم واحد.',
      role: 'طراح ارشد محصول',
      summary:
        'بازطراحی جریان پراکنده مودال‌های Xtudio AI به یک بوم کاری یکپارچه با پیش‌تنظیم‌های فوری و صف رندر غیرمسدودکننده.',
      highlights: [
        'بوم کاری یکپارچه به جای پنجره‌های پراکنده تنظیمات مدل',
        'صف رندر غیرمسدودکننده چهارگانه با امکان مقایسه فوری خروجی‌ها',
        'پیش‌تنظیم‌های آماده نسبت تصویر و پارامترها برای تکرار سریع ایده‌ها',
      ],
    },
  },
];

export interface ArchiveProjectDetail {
  id: string;
  url: string;
  liveUrl?: string;
  year: string;
  yearFa: string;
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
  yearFa: string;
  typeEn: string;
  typeFa: string;
  liveUrl?: string;
  caseStudyIndex: number | null;
  archiveDetail?: ArchiveProjectDetail;
}

export const timelineRows: TimelineRow[] = [
  {
    id: 'varniko',
    name: 'Varniko AI',
    year: '2026',
    yearFa: '۲۰۲۶',
    typeEn: 'Case Study',
    typeFa: 'مطالعه موردی',
    caseStudyIndex: 0,
  },
  {
    id: 'joorabchian',
    name: 'Joorabchian Group',
    year: '2025 – 2026',
    yearFa: '۲۰۲۵ – ۲۰۲۶',
    typeEn: 'Case Study',
    typeFa: 'مطالعه موردی',
    caseStudyIndex: 1,
  },
  {
    id: 'newmaaw',
    name: 'Newmaaw',
    year: '2025 – 2026',
    yearFa: '۲۰۲۵ – ۲۰۲۶',
    typeEn: 'Case Study',
    typeFa: 'مطالعه موردی',
    caseStudyIndex: 2,
  },
  {
    id: 'xtudio',
    name: 'Xtudio AI',
    year: '2025 – 2026',
    yearFa: '۲۰۲۵ – ۲۰۲۶',
    typeEn: 'Case Study',
    typeFa: 'مطالعه موردی',
    caseStudyIndex: 3,
  },
  {
    id: 'tradersmaverick',
    name: 'TradersMaverick',
    year: '2026',
    yearFa: '۱۴۰۵',
    typeEn: 'Website Live',
    typeFa: 'مشاهده سایت',
    liveUrl: 'https://tradersmavricks.com',
    caseStudyIndex: null,
    archiveDetail: {
      id: 'tradersmaverick',
      url: 'tradersmavricks.com',
      liveUrl: 'https://tradersmavricks.com',
      year: '2026',
      yearFa: '۱۴۰۵',
      en: {
        title: 'TradersMaverick',
        role: 'Senior Product Designer (Remote, Spain)',
        outcome: '0→1 Trading Platform Live',
        summary:
          'Zero-to-one product and trading interface design for an international Spanish fintech team, focused on clarity, execution speed, and risk ergonomics.',
        highlights: [
          'Low-fatigue trading interface designed for multi-hour active desk sessions.',
          'Structured order execution and portfolio workflows with crisp tabular hierarchy.',
          'Delivered end-to-end UI architecture live at tradersmavricks.com.',
        ],
      },
      fa: {
        title: 'TradersMaverick',
        role: 'طراح ارشد محصول (همکاری ریموت با تیم اسپانیا)',
        outcome: 'انتشار نسخه اول پلتفرم معاملاتی',
        summary:
          'طراحی محصول از صفر تا یک و رابط معاملاتی برای یک تیم بین‌المللی در اسپانیا با تمرکز بر سرعت اجرا، وضوح اطلاعات و مدیریت ریسک.',
        highlights: [
          'طراحی ارگونومی بصری کم‌خستگی متناسب با جلسات طولانی معاملاتی.',
          'ساختاردهی جریان ثبت سفارش و مدیریت پورتفولیو با سلسله‌مراتب دقیق عددی.',
          'تحویل کامل معماری رابط کاربری و انتشار زنده روی tradersmavricks.com.',
        ],
      },
    },
  },
  {
    id: 'riravex',
    name: 'RIRAVEX',
    year: '2025',
    yearFa: '۲۰۲۵',
    typeEn: 'Website Live',
    typeFa: 'وب‌سایت زنده',
    liveUrl: 'https://riravex.com',
    caseStudyIndex: null,
    archiveDetail: {
      id: 'riravex',
      url: 'riravex.com',
      liveUrl: 'https://riravex.com',
      year: '2025',
      yearFa: '۲۰۲۵',
      en: {
        title: 'RIRAVEX',
        role: 'Product Designer & Frontend Developer',
        outcome: 'Launched Responsive Web Platform',
        summary:
          'Designed and built the brand identity, editorial product pages, and responsive frontend architecture for RIRAVEX.',
        highlights: [
          'Editorial web typography & structured service narrative',
          'Responsive multi-breakpoint layout built with Tailwind CSS',
          'Performance-focused asset delivery and crisp motion polish',
        ],
      },
      fa: {
        title: 'RIRAVEX',
        role: 'طراح محصول و توسعه‌دهنده فرانت‌اند',
        outcome: 'راه‌اندازی پلتفرم وب واکنش‌گرا',
        summary:
          'طراحی و پیاده‌سازی هویت دیجیتال، صفحات معرفی محصول و ساختار واکنش‌گرای فرانت‌اند برای پلتفرم RIRAVEX.',
        highlights: [
          'تایپوگرافی ادیتوریال و روایت ساختاریافته خدمات',
          'چیدمان واکنش‌گرا در تمام ابعاد نمایشگر با Tailwind CSS',
          'بهینه‌سازی سرعت بارگذاری و ریزتعامل‌های نرم و دقیق',
        ],
      },
    },
  },
  {
    id: 'arkacoin',
    name: 'Arkacoin',
    year: '2023 – 2025',
    yearFa: '۲۰۲۳ – ۲۰۲۵',
    typeEn: 'View Gallery',
    typeFa: 'مشاهده گالری',
    liveUrl: 'https://arkacoin.com',
    caseStudyIndex: null,
    archiveDetail: {
      id: 'arkacoin',
      url: 'arkacoin.com',
      liveUrl: 'https://arkacoin.com',
      year: '2023 – 2025',
      yearFa: '۲۰۲۳ – ۲۰۲۵',
      en: {
        title: 'Arkacoin',
        role: 'Senior UI/UX Designer & System Architect',
        outcome: '2-Year Multi-Surface Design Evolution',
        summary:
          'Led visual design direction, component systems, and web3/fintech interface exploration across multiple Arkacoin product iterations.',
        highlights: [
          'Unified visual language spanning web and mobile screens',
          'Comprehensive Figma token kit mirrored in frontend implementation',
          'Iterative usability improvements on wallet and portfolio flows',
        ],
      },
      fa: {
        title: 'Arkacoin',
        role: 'طراح ارشد UI/UX و معمار دیزاین سیستم',
        outcome: 'تکامل دوساله طراحی در چندین پلتفرم',
        summary:
          'هدایت بصری، طراحی دیزاین سیستم و بازطراحی رابط‌های کاربری وب و موبایل برای نسل‌های مختلف محصول Arkacoin.',
        highlights: [
          'زبان بصری یکپارچه در تمام صفحات وب و موبایل',
          'کیت جامع توکن‌های Figma هماهنگ با پیاده‌سازی فرانت‌اند',
          'بهبودهای پیوسته کاربردپذیری در جریان‌های کیف‌پول و پورتفولیو',
        ],
      },
    },
  },
];
