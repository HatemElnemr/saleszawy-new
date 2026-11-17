'use client'
import { motion } from "framer-motion";
import { 
  LuArrowUp, 
  LuLock, 
  LuMessageCircle, 
  LuRocket, 
  LuShieldCheck 
} from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { Reveal } from "./primitives";
import { WHATSAPP_URL } from "./site";
import Link from "next/link";

export function FinalCta() {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
  <Reveal className="grain relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-brand px-6 py-12 text-center shadow-glow-primary sm:px-12 sm:py-16">
    <div className="absolute inset-0 bg-grid opacity-25 [mask-image:none]" />
    
    {/* Scaled-down decorative rotating circles */}
    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 60, ease: "linear" }} className="absolute -right-24 -top-24 size-[20rem] rounded-full border border-primary-foreground/15" />
    <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 80, ease: "linear" }} className="absolute -bottom-32 -left-24 size-[24rem] rounded-full border border-primary-foreground/15" />
    
    <div className="relative">
      <h2 className="mx-auto max-w-3xl text-3xl font-black leading-[1.3] text-primary-foreground sm:text-4xl md:text-5xl">جاهز تنقل مبيعاتك لمستوى آخر؟</h2>
      <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-primary-foreground/90 sm:text-lg">أنشئ حساب شركتك في أقل من 60 ثانية، وجرّب المنظومة كاملة مجاناً لمدة 3 أيام.</p>
      
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button asChild size="lg" variant="inverse" className="w-full sm:w-auto">
          <Link href="/register"><LuRocket /> ابدأ شركتك مجاناً الآن</Link>
        </Button>
        <Button asChild size="lg" variant="ghost" className="w-full rounded-full border border-primary-foreground/30 font-bold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground sm:w-auto">
          <Link href={WHATSAPP_URL} target="_blank" rel="noreferrer"><LuMessageCircle /> تحدث مع مستشار المبيعات</Link>
        </Button>
      </div>
    </div>
  </Reveal>
</section>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-card/60 px-4 pt-16 pb-8 backdrop-blur sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-4 text-sm leading-7 text-muted-foreground">نظام تشغيل المبيعات الأذكى للشركات لإدارة مسارات العملاء، أتمتة الواتساب، والتحليلات اللحظية.</p>
        </div>
        <div>
          <h4 className="text-sm font-black">روابط المنظومة</h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
            {[["#about", "عن سيلزواي"], ["#features", "المميزات والحلول"], ["#pbx", "ربط السنترال"], ["#pricing", "باقات الأسعار"]].map(([h, l]) => (
              <li key={h}><a href={h} className="transition-colors hover:text-primary">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-black">حسابات وبوابات</h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
            <li><a href="/login" className="hover:text-primary">تسجيل دخول المشتركين</a></li>
            <li><a href="/register" className="hover:text-primary">تسجيل شركة جديدة</a></li>
            <li><a href="#faq" className="hover:text-primary">الأسئلة الشائعة</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-black">الأمان والاعتمادية</h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><LuLock className="size-4 text-teal" /> تشفير بيانات 256-bit SSL</li>
            <li className="flex items-center gap-2"><LuShieldCheck className="size-4 text-teal" /> بنية سحابية معزولة Multi-Tenant</li>
            <li className="font-en text-xs">Saleszawy Engine v2.0</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
        <p>© 2026 سيلزواي Saleszawy. جميع الحقوق محفوظة.</p>
        <a href="#top" className="flex items-center gap-1.5 font-bold hover:text-primary">العودة للأعلى <LuArrowUp className="size-3.5" /></a>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, type: "spring" }}
      className="group fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full bg-success p-3.5 text-primary-foreground shadow-glow-teal transition-all hover:pe-5"
      aria-label="تواصل مع مستشار المبيعات"
    >
      <span className="absolute inset-0 -z-10 animate-ping-soft rounded-full bg-success/40" />
      <LuMessageCircle className="size-6" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-500 group-hover:max-w-56">تواصل مع مستشار المبيعات</span>
    </motion.a>
  );
}