'use client'

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  LuSearch, 
  LuClock, 
  LuUser, 
  LuArrowLeft, 
  LuSparkles, 
  LuBookOpen, 
  LuUsers, 
  LuNewspaper, 
  LuFolderOpen, 
  LuClock3, 
  LuTags, 
  LuRocket, 
  LuChevronLeft,
  LuLayers
} from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { WHATSAPP_URL } from "@/components/landing/site";

// Mock data reflecting the blog structure and reference layout
const categories = [
  { name: "جميع المقالات", slug: "all", count: 6, active: true },
  { name: "أتمتة المبيعات والـ CRM", slug: "sales-automation", count: 1 },
  { name: "واتساب وحماية الأرقام Anti-Ban", slug: "whatsapp-anti-ban", count: 1 },
  { name: "صائد العملاء B2B Scraper", slug: "lead-generation-b2b", count: 1 },
  { name: "غرف الصفقات والذكاء الاصطناعي", slug: "ai-deal-rooms", count: 1 },
  { name: "استراتيجيات وإدارة فرق البيع", slug: "sales-closing", count: 1 },
];

const featuredPost = {
  title: "دليلك الشامل لزيادة مبيعات B2B عبر الواتساب في 2026 دون التعرض للحظر",
  slug: "b2b-whatsapp-sales-guide-2026",
  category: "أتمتة المبيعات والـ CRM",
  readTime: "6 دقائق قراءة",
  date: "2026-11-07",
  excerpt: "تعرف على المعادلة الذهبية لمراسلة آلاف العملاء المحتملين عبر الواتساب، وأتمتة مسارات التحويل باستخدام روبوتات الذكاء الاصطناعي مع ضمان سلامة أرقام الشركة.",
  image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  author: "فريق استشارات سيلزواي",
  authorTitle: "مستشار التحول الرقمي وأتمتة المبيعات",
};

const articles = [
  {
    title: "كيف تربط رقم واتساب واحد بأكثر من موظف؟",
    slug: "how-to-connect-one-whatsapp-to-multiple-agents",
    category: "واتساب وحماية الأرقام",
    readTime: "6 دقيقة",
    date: "2026-11-15",
    excerpt: "يمكنك ربط رقم واتساب واحد بأكثر من موظف بطريقتين: الأجهزة المرتبطة في تطبيق واتساب بزنس المجاني أو عبر منصة سيلزواي الموحدة...",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    author: "فريق سيلزواي",
  },
  {
    title: "نظام مكافحة الحظر (Anti-Ban) للأرقام: كيف ترسل آلاف الرسائل بأمان تام؟",
    slug: "whatsapp-anti-ban-strategy-guide",
    category: "واتساب وحماية الأرقام Anti-Ban",
    readTime: "5 دقيقة",
    date: "2026-11-05",
    excerpt: "دليل تفصيلي يشرح خوارزميات رصد السلوك المريب في واتساب وكيفية تطبيق نظام التدوير الآلي والفواصل الزمنية العشوائية لتفادي الحظر نهائياً.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    author: "فريق هندسة الأنظمة في سيلزواي",
  },
  {
    title: "صائد الشركات B2B Scraper: كيف تستخرج 5,000 عميل محتمل يومياً من خرائط جوجل؟",
    slug: "b2b-leads-scraper-google-maps",
    category: "صائد العملاء B2B Scraper",
    readTime: "5 دقيقة",
    date: "2026-11-03",
    excerpt: "شرح تفصيلي لكيفية استخدام محرك البحث وصائد الأنشطة التجارية لاستخراج بيانات الشركات وأرقام الهواتف وتوجيهها مباشرة لفرق المبيعات.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    author: "فريق سيلزواي",
  },
  {
    title: "غرف الصفقات التفاعلية (AI Deal Rooms): سر إغلاق الصفقات الكبرى في 48 ساعة",
    slug: "ai-deal-rooms-sales-closing",
    category: "غرف الصفقات والذكاء الاصطناعي",
    readTime: "4 دقيقة",
    date: "2026-11-01",
    excerpt: "وداعاً لملفات الـ PDF الصامتة. كيف تحول عروض الأسعار إلى تجربة رقمية تفاعلية تتتبع سلوك العميل وتغلق الصفقات بأسرع وقت.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80",
    author: "فريق سيلزواي",
  },
  {
    title: "لماذا تفشل أنظمة الـ CRM التقليدية في إرضاء مدراء المبيعات بالشركات العربية؟",
    slug: "why-traditional-crm-fails-arab-businesses",
    category: "استراتيجيات وإدارة فرق البيع",
    readTime: "5 دقيقة",
    date: "2026-10-30",
    excerpt: "تحليل عميق للفجوة بين برامج إدارة العملاء الغربية المعقدة وطبيعة السوق العربي القائم على المحادثات الفورية والواتساب وسرعة القرار.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
    author: "فريق سيلزواي",
  },
];

const popularTags = [
  "#سيلزواي", "#مبيعات_B2B", "#Anti_Ban", "#ذكاء_اصطناعي", 
  "#أتمتة_الواتساب", "#حظر_الواتساب", "#CRM_عربي", "#إغلاق_الصفقات", 
  "#صائد_العملاء", "#خرائط_جوجل", "#عروض_الأسعار", "#إدارة_العملاء"
];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground pt-24 pb-20 relative overflow-hidden">
      {/* Background glow decoration */}
      <div className="absolute inset-x-0 top-16 -z-10 h-[500px] bg-sky pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       
        {/* Header Section */}
        <div className="mb-10 text-center md:text-right flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-primary-soft text-primary border border-primary/20 mb-3">
              <LuBookOpen className="text-teal" />
              بنك المعرفة واستراتيجيات المبيعات
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-heading tracking-tight">
              مدونة <span className="text-gradient-brand">سيلزواي للمبيعات الحديثة</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base mt-2.5 max-w-2xl leading-relaxed">
              أحدث المقالات، دراسات الحالة، وتكتيكات أتمتة المبيعات والذكاء الاصطناعي لمساعدتك في بناء منظومة بيع لا تتوقف.
            </p>
          </div>

          {/* Quick Stats Badge */}
          <div className="flex items-center justify-center md:justify-end gap-3 text-xs">
            <div className="bg-card border border-border px-4 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-card">
              <LuNewspaper className="text-primary text-base" />
              <div>
                <div className="font-black text-heading text-sm">6</div>
                <div className="text-[10px] text-muted-foreground">مقال متخصص</div>
              </div>
            </div>
            <div className="bg-card border border-border px-4 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-card">
              <LuUsers className="text-teal text-base" />
              <div>
                <div className="font-black text-heading text-sm">+25,000</div>
                <div className="text-[10px] text-muted-foreground">قارئ شهرياً</div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Tabs Navigation */}
        <div className="mb-10 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeCategory === cat.slug
                  ? "bg-primary text-primary-foreground shadow-glow-primary"
                  : "bg-card border border-border text-muted-foreground hover:text-heading hover:bg-muted"
              }`}
            >
              <LuLayers className="size-3.5" />
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* 1. HERO FEATURED POST (Spotlight) */}
        <article className="mb-14 bg-card rounded-3xl p-6 sm:p-8 lg:p-10 border border-primary/30 hover:border-primary/60 transition-all shadow-xl relative overflow-hidden group">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary-soft rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Image */}
            <div className="lg:col-span-7 overflow-hidden rounded-2xl relative aspect-[16/9] bg-muted border border-border">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>

              <span className="absolute top-4 right-4 px-3 py-1.5 rounded-xl text-xs font-black bg-amber-500 text-white shadow-lg flex items-center gap-1.5">
                <LuSparkles className="text-xs" />
                مقال مميز (Spotlight)
              </span>
            </div>

            {/* Text Content */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs">
                  <span className="px-3 py-1 rounded-full font-bold bg-primary-soft text-primary border border-primary/20">
                    {featuredPost.category}
                  </span>
                  <span className="text-muted-foreground flex items-center gap-1">
                    <LuClock3 className="text-xs" />
                    {featuredPost.readTime}
                  </span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{featuredPost.date}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-heading group-hover:text-primary transition-colors leading-snug">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-brand flex items-center justify-center text-primary-foreground font-bold text-sm shadow">
                    <LuUser />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-heading">{featuredPost.author}</div>
                    <div className="text-[11px] text-muted-foreground">{featuredPost.authorTitle}</div>
                  </div>
                </div>

                <Link 
                  href={`/blog/${featuredPost.slug}`} 
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black text-primary-foreground bg-primary hover:opacity-95 transition-all shadow-glow-primary"
                >
                  اقرأ المقال كاملاً
                  <LuArrowLeft className="text-[11px] rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* 2. MAIN ARTICLES GRID & SIDEBAR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Articles Grid (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.map((art, idx) => (
                <article 
                  key={idx}
                  className="bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/40 transition-all shadow-card flex flex-col justify-between group"
                >
                  {/* Card Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent"></div>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-background/80 backdrop-blur-md text-primary border border-border">
                      {art.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center gap-2.5 text-[11px] text-muted-foreground mb-2">
                        <span className="flex items-center gap-1">
                          <LuClock className="text-[10px]" />
                          {art.readTime}
                        </span>
                        <span>•</span>
                        <span>{art.date}</span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-heading group-hover:text-primary transition-colors leading-snug line-clamp-2 mb-2">
                        <Link href={`/blog/${art.slug}`}>
                          {art.title}
                        </Link>
                      </h3>

                      <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3">
                        {art.excerpt}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-border flex items-center justify-between text-xs">
                      <span className="text-muted-foreground font-medium text-[11px] flex items-center gap-1.5">
                        <LuUser className="text-muted-foreground text-[10px]" />
                        {art.author}
                      </span>

                      <Link 
                        href={`/blog/${art.slug}`} 
                        className="text-primary group-hover:text-primary-light font-bold inline-flex items-center gap-1 text-xs"
                      >
                        قراءة المقال
                        <LuArrowLeft className="text-[10px] rtl:rotate-180" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-6">
            
            {/* Search Widget */}
            <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
              <h3 className="text-sm font-bold text-heading mb-3 flex items-center gap-2">
                <LuSearch className="text-primary" />
                بحث في المدونة
              </h3>
              <div className="relative">
                <Input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="اكتب كلمة البحث..."
                  className="w-full bg-background border-border rounded-xl px-3.5 py-2.5 text-xs text-heading placeholder-muted-foreground pr-9 h-11"
                />
                <button type="button" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-heading">
                  <LuArrowLeft className="text-xs rtl:rotate-180" />
                </button>
              </div>
            </div>

            {/* Categories Widget */}
            <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
              <h3 className="text-sm font-bold text-heading mb-4 flex items-center gap-2">
                <LuFolderOpen className="text-primary" />
                أقسام وتصنيفات المدونة
              </h3>
              <div className="space-y-1.5">
                {categories.slice(1).map((cat, idx) => (
                  <Link 
                    key={idx} 
                    href={`/blog/category/${cat.slug}`} 
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-muted transition-colors text-xs text-muted-foreground hover:text-heading group"
                  >
                    <span className="flex items-center gap-2">
                      <LuChevronLeft className="text-[9px] text-muted-foreground group-hover:text-primary transition-colors rtl:rotate-180" />
                      <span>{cat.name}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-muted group-hover:bg-primary-soft text-muted-foreground group-hover:text-primary text-[10px] font-bold">
                      {cat.count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Free Trial SaaS CTA Widget */}
            <div className="bg-card rounded-2xl p-6 border border-primary/30 bg-gradient-brand-soft text-center relative overflow-hidden shadow-card">
              <div className="w-12 h-12 rounded-2xl bg-gradient-brand text-primary-foreground flex items-center justify-center text-xl mx-auto mb-3 shadow-glow-primary">
                <LuRocket />
              </div>
              <h3 className="text-base font-black text-heading mb-2">جرب سيلزواي مجاناً</h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                ضاعف مبيعات شركتك مع صائد العملاء B2B ومساعد الواتساب الذكي Soli AI.
              </p>
              <Button asChild variant="brand" size="lg" className="w-full">
                <Link href="/register">ابدأ تجربتك المجانية (3 أيام)</Link>
              </Button>
            </div>

            {/* Recent Posts Widget */}
            <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
              <h3 className="text-sm font-bold text-heading mb-4 flex items-center gap-2">
                <LuClock3 className="text-primary" />
                أحدث المقالات
              </h3>
              <div className="space-y-3">
                {articles.slice(0, 4).map((art, idx) => (
                  <Link key={idx} href={`/blog/${art.slug}`} className="flex items-center gap-3 group">
                    <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-muted border border-border">
                      <img
                        src={art.image}
                        alt={art.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <div className="grow">
                      <h4 className="text-xs font-bold text-heading group-hover:text-primary line-clamp-2 leading-relaxed transition-colors">
                        {art.title}
                      </h4>
                      <div className="text-[10px] text-muted-foreground mt-1">
                        {art.date}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Popular Tags Widget */}
            <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
              <h3 className="text-sm font-bold text-heading mb-3 flex items-center gap-2">
                <LuTags className="text-primary" />
                الوسوم الأكثر بحثاً
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {popularTags.map((tag, idx) => (
                  <Link 
                    key={idx} 
                    href={`/blog/tag/${tag.replace('#', '')}`} 
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-muted hover:bg-primary-soft text-muted-foreground hover:text-primary border border-border transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </div>

      {/* Conversion Banner Section */}
      <section className="relative z-10 border-t border-border bg-gradient-brand-soft py-16 px-4 sm:px-6 lg:px-8 mt-24">
        <div className="max-w-5xl mx-auto bg-card rounded-3xl p-8 md:p-12 text-center relative overflow-hidden border border-primary/20 shadow-float">
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary-soft rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -left-20 -top-20 w-64 h-64 bg-teal-soft rounded-full blur-3xl pointer-events-none"></div>

          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-primary-soft text-primary border border-primary/20 mb-4">
            <LuSparkles className="text-teal" />
            نظام تشغيل المبيعات المتكامل
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-heading mb-4">
            هل أنت مستعد لمضاعفة مبيعات شركتك وأتمتة محادثات الواتساب؟
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base leading-relaxed mb-8">
            انضم لمئات الشركات الرائدة التي تستخدم سيلزواي (Saleszawy) لصيد العملاء المستهدفين، إسنادهم لمساعد Soli AI الذكي، وإغلاق الصفقات بأعلى معدل تحويل.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild variant="brand" size="xl" className="w-full sm:w-auto">
              <Link href="/register">
                <LuRocket /> ابدأ تجربتك المجانية الآن (3 أيام مجاناً)
              </Link>
            </Button>
            <Button asChild variant="soft" size="xl" className="w-full sm:w-auto">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                تحدث مع مستشار مبيعات
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}