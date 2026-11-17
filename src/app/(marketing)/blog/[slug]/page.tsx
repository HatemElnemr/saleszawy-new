'use client'

import { useState, Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { 
  LuClock, 
  LuCalendar, 
  LuEye, 
  LuUser, 
  LuLink, 
  LuCheck, 
  LuListOrdered, 
  LuChevronLeft 
} from "react-icons/lu";



// 1. Move your main component logic here
function ArticleContent() {
  const params = useParams();
  const slug = params?.slug as string;
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumb UI */}
      <nav aria-label="breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-muted-foreground overflow-x-auto whitespace-nowrap pb-1">
        <Link href="/" className="hover:text-heading transition-colors">الرئيسية</Link>
        <LuChevronLeft className="text-[10px] rtl:rotate-180" />
        <Link href="/blog" className="hover:text-heading transition-colors">المدونة</Link>
        <LuChevronLeft className="text-[10px] rtl:rotate-180" />
        <Link href="/blog/category/sales-automation" className="hover:text-heading transition-colors">أتمتة المبيعات والـ CRM</Link>
        <LuChevronLeft className="text-[10px] rtl:rotate-180" />
        <span className="text-primary font-bold truncate max-w-xs">دليلك الشامل لزيادة مبيعات B2B عبر الواتساب في 2026 دون التعرض للحظر</span>
      </nav>

      {/* Article Header */}
      <header className="mb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <Link href="/blog/category/sales-automation" className="px-3.5 py-1 rounded-full font-bold bg-primary-soft text-primary border border-primary/20 hover:opacity-80 transition-colors">
            أتمتة المبيعات والـ CRM
          </Link>
          <span className="text-muted-foreground flex items-center gap-1.5">
            <LuClock className="text-xs text-primary" />
            6 دقائق قراءة
          </span>
          <span className="text-muted-foreground">•</span>
          <span className="text-muted-foreground flex items-center gap-1.5">
            <LuCalendar className="text-xs" />
            2026-11-07
          </span>
          <span className="text-muted-foreground">•</span>
          <span className="text-muted-foreground flex items-center gap-1.5">
            <LuEye className="text-xs" />
            104 مشاهدة
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-heading leading-tight">
          دليلك الشامل لزيادة مبيعات B2B عبر الواتساب في 2026 دون التعرض للحظر
        </h1>

        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed pt-2 font-medium">
          تعرف على المعادلة الذهبية لمراسلة آلاف العملاء المحتملين عبر الواتساب، وأتمتة مسارات التحويل باستخدام روبوتات الذكاء الاصطناعي مع ضمان سلامة أرقام الشركة.
        </p>
        
        {/* Author Pill */}
        <div className="pt-4 border-t border-border flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-brand flex items-center justify-center text-primary-foreground font-bold text-base shadow-glow-primary">
              <LuUser />
            </div>
            <div>
              <div className="text-sm font-bold text-heading">فريق استشارات سيلزواي</div>
              <div className="text-xs text-muted-foreground">مستشار التحول الرقمي وأتمتة المبيعات</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="px-3 py-2 rounded-xl text-xs font-bold bg-card hover:bg-muted text-muted-foreground hover:text-heading border border-border flex items-center gap-1.5 transition-all shadow-card"
            >
              {copied ? <LuCheck className="text-teal text-xs" /> : <LuLink className="text-xs" />}
              <span className="hidden sm:inline">{copied ? "تم النسخ!" : "نسخ الرابط"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="mb-10 rounded-3xl overflow-hidden aspect-[16/9] bg-muted border border-border shadow-float relative">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
          alt="استراتيجية زيادة مبيعات الشركات B2B عبر الواتساب"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <div className="space-y-6 text-muted-foreground leading-relaxed text-base article-content">
            <h2 className="text-2xl font-black text-heading pt-4 pb-2 border-b border-border">
              لماذا أصبح الواتساب القناة البيعية الأولى للشركات في 2026؟
            </h2>
            <p>
              تشير دراسات السوق الحديثة في منطقة الشرق الأوسط وشمال أفريقيا إلى أن نسبة فتح رسائل الواتساب تتجاوز <strong className="text-heading">98%</strong>، مقارنة بـ 18% فقط للبريد الإلكتروني التقليدي.
            </p>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="sticky top-28 space-y-6">
            <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
              <h3 className="text-sm font-bold text-heading mb-3 flex items-center gap-2 pb-2 border-b border-border">
                <LuListOrdered className="text-primary" />
                فهرس محتويات المقال
              </h3>
              <nav className="space-y-2 text-xs text-muted-foreground">
                <a href="#section-1" className="block py-1 hover:text-primary transition-colors">لماذا أصبح الواتساب القناة البيعية الأولى؟</a>
              </nav>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// 2. Wrap it with Suspense in the default export
export default function ArticlePage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-24 pb-20 relative overflow-hidden">
      <div className="absolute inset-x-0 top-16 -z-10 h-[500px] bg-sky pointer-events-none" />
      <Suspense fallback={<div className="text-center py-20 text-muted-foreground">جاري تحميل المقال...</div>}>
        <ArticleContent />
      </Suspense>
    </div>
  );
}