import type { BlogCategory, BlogPost } from "../types";

export const CATEGORIES: BlogCategory[] = [
  { name: "جميع المقالات", slug: "all", count: 6, active: true },
  { name: "أتمتة المبيعات والـ CRM", slug: "sales-automation", count: 1 },
  { name: "واتساب وحماية الأرقام Anti-Ban", slug: "whatsapp-anti-ban", count: 1 },
  { name: "صائد العملاء B2B Scraper", slug: "lead-generation-b2b", count: 1 },
  { name: "غرف الصفقات والذكاء الاصطناعي", slug: "ai-deal-rooms", count: 1 },
  { name: "استراتيجيات وإدارة فرق البيع", slug: "sales-closing", count: 1 },
];

export const FEATURED_POST: BlogPost = {
  title: "دليلك الشامل لزيادة مبيعات B2B عبر الواتساب في 2026 دون التعرض للحظر",
  slug: "b2b-whatsapp-sales-guide-2026",
  category: "أتمتة المبيعات والـ CRM",
  categorySlug: "sales-automation",
  readTime: "6 دقائق قراءة",
  date: "2026-11-07",
  views: 104,
  excerpt:
    "تعرف على المعادلة الذهبية لمراسلة آلاف العملاء المحتملين عبر الواتساب، وأتمتة مسارات التحويل باستخدام روبوتات الذكاء الاصطناعي مع ضمان سلامة أرقام الشركة.",
  image:
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  author: "فريق استشارات سيلزواي",
  authorTitle: "مستشار التحول الرقمي وأتمتة المبيعات",
  sections: [
    {
      id: "section-1",
      title: "لماذا أصبح الواتساب القناة البيعية الأولى للشركات في 2026؟",
      body: "تشير دراسات السوق الحديثة في منطقة الشرق الأوسط وشمال أفريقيا إلى أن نسبة فتح رسائل الواتساب تتجاوز 98%، مقارنة بـ 18% فقط للبريد الإلكتروني التقليدي.",
    },
  ],
};

export const ARTICLES: BlogPost[] = [
  {
    title: "كيف تربط رقم واتساب واحد بأكثر من موظف؟",
    slug: "how-to-connect-one-whatsapp-to-multiple-agents",
    category: "واتساب وحماية الأرقام",
    categorySlug: "whatsapp-anti-ban",
    readTime: "6 دقيقة",
    date: "2026-11-15",
    views: 89,
    excerpt:
      "يمكنك ربط رقم واتساب واحد بأكثر من موظف بطريقتين: الأجهزة المرتبطة في تطبيق واتساب بزنس المجاني أو عبر منصة سيلزواي الموحدة...",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    author: "فريق سيلزواي",
    authorTitle: "فريق الدعم الفني وتكامل الأنظمة",
  },
  {
    title: "نظام مكافحة الحظر (Anti-Ban) للأرقام: كيف ترسل آلاف الرسائل بأمان تام؟",
    slug: "whatsapp-anti-ban-strategy-guide",
    category: "واتساب وحماية الأرقام Anti-Ban",
    categorySlug: "whatsapp-anti-ban",
    readTime: "5 دقيقة",
    date: "2026-11-05",
    views: 215,
    excerpt:
      "دليل تفصيلي يشرح خوارزميات رصد السلوك المريب في واتساب وكيفية تطبيق نظام التدوير الآلي والفواصل الزمنية العشوائية لتفادي الحظر نهائياً.",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    author: "فريق هندسة الأنظمة في سيلزواي",
    authorTitle: "مهندس بنية تحتية وأمان اتصالات",
  },
  {
    title: "صائد الشركات B2B Scraper: كيف تستخرج 5,000 عميل محتمل يومياً من خرائط جوجل؟",
    slug: "b2b-leads-scraper-google-maps",
    category: "صائد العملاء B2B Scraper",
    categorySlug: "lead-generation-b2b",
    readTime: "5 دقيقة",
    date: "2026-11-03",
    views: 178,
    excerpt:
      "شرح تفصيلي لكيفية استخدام محرك البحث وصائد الأنشطة التجارية لاستخراج بيانات الشركات وأرقام الهواتف وتوجيهها مباشرة لفرق المبيعات.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    author: "فريق سيلزواي",
    authorTitle: "فريق تطوير البيانات والتنقيب التجاري",
  },
  {
    title: "غرف الصفقات التفاعلية (AI Deal Rooms): سر إغلاق الصفقات الكبرى في 48 ساعة",
    slug: "ai-deal-rooms-sales-closing",
    category: "غرف الصفقات والذكاء الاصطناعي",
    categorySlug: "ai-deal-rooms",
    readTime: "4 دقيقة",
    date: "2026-11-01",
    views: 142,
    excerpt:
      "وداعاً لملفات الـ PDF الصامتة. كيف تحول عروض الأسعار إلى تجربة رقمية تفاعلية تتتبع سلوك العميل وتغلق الصفقات بأسرع وقت.",
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80",
    author: "فريق سيلزواي",
    authorTitle: "استشاري مبيعات وحلول الذكاء الاصطناعي",
  },
  {
    title: "لماذا تفشل أنظمة الـ CRM التقليدية في إرضاء مدراء المبيعات بالشركات العربية؟",
    slug: "why-traditional-crm-fails-arab-businesses",
    category: "استراتيجيات وإدارة فرق البيع",
    categorySlug: "sales-closing",
    readTime: "5 دقيقة",
    date: "2026-10-30",
    views: 196,
    excerpt:
      "تحليل عميق للفجوة بين برامج إدارة العملاء الغربية المعقدة وطبيعة السوق العربي القائم على المحادثات الفورية والواتساب وسرعة القرار.",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
    author: "فريق سيلزواي",
    authorTitle: "مستشار التحول الرقمي وإدارة فرق المبيعات",
  },
];

export const POPULAR_TAGS: string[] = [
  "#سيلزواي",
  "#مبيعات_B2B",
  "#Anti_Ban",
  "#ذكاء_اصطناعي",
  "#أتمتة_الواتساب",
  "#حظر_الواتساب",
  "#CRM_عربي",
  "#إغلاق_الصفقات",
  "#صائد_العملاء",
  "#خرائط_جوجل",
  "#عروض_الأسعار",
  "#إدارة_العملاء",
];

export function getAllPosts(): BlogPost[] {
  return [FEATURED_POST, ...ARTICLES];
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
