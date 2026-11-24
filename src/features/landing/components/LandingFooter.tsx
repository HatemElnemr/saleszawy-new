import { LuArrowUp, LuCpu, LuLock, LuShieldCheck } from "react-icons/lu";
import { Logo } from "@/components/shared/Logo";

const PLATFORM_LINKS = [
  ["#about", "عن سيلزواي"],
  ["#features", "المميزات والحلول"],
  ["#pbx", "ربط السنترال"],
  ["#pricing", "باقات الأسعار"],
] as const;

const ACCOUNT_LINKS = [
  ["/login", "تسجيل دخول المشتركين"],
  ["/register", "تسجيل شركة جديدة"],
  ["#faq", "الأسئلة الشائعة"],
] as const;

export function LandingFooter() {
  return (
    <footer className="relative border-t border-border/80 bg-card/65 px-4 pt-14 pb-8 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Subtle top gradient highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {/* Brand Column */}
        <div className="md:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            نظام تشغيل المبيعات الأذكى للشركات لإدارة مسارات العملاء، أتمتة
            الواتساب، والتحليلات اللحظية.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-soft/70 px-3 py-1 text-xs font-bold text-teal">
            <span className="size-2 rounded-full bg-teal" />
            جاهز لفرق المبيعات والفروع
          </div>
        </div>

        {/* Platform Links */}
        <div>
          <h4 className="flex items-center gap-2 text-sm font-black text-heading">
            <span className="h-3.5 w-1 rounded-full bg-primary" />
            روابط المنظومة
          </h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
            {PLATFORM_LINKS.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="group inline-flex items-center gap-1.5 transition-colors duration-200 hover:font-semibold hover:text-primary"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary/0 transition-all duration-200 group-hover:bg-primary" />
                  <span className="transition-transform duration-200 group-hover:-translate-x-0.5">
                    {label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Accounts & Portals */}
        <div>
          <h4 className="flex items-center gap-2 text-sm font-black text-heading">
            <span className="h-3.5 w-1 rounded-full bg-teal" />
            حسابات وبوابات
          </h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
            {ACCOUNT_LINKS.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="group inline-flex items-center gap-1.5 transition-colors duration-200 hover:font-semibold hover:text-primary"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-teal/0 transition-all duration-200 group-hover:bg-teal" />
                  <span className="transition-transform duration-200 group-hover:-translate-x-0.5">
                    {label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Security & Reliability */}
        <div>
          <h4 className="flex items-center gap-2 text-sm font-black text-heading">
            <span className="h-3.5 w-1 rounded-full bg-primary" />
            الأمان والاعتمادية
          </h4>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-teal/20 bg-teal-soft text-teal">
                <LuLock className="size-3.5" />
              </span>
              <span>تشفير بيانات 256-bit SSL</span>
            </li>

            <li className="flex items-center gap-2.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-teal/20 bg-teal-soft text-teal">
                <LuShieldCheck className="size-3.5" />
              </span>
              <span>بنية سحابية معزولة Multi-Tenant</span>
            </li>

            <li className="pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/80 px-2.5 py-1 font-en text-xs font-semibold text-foreground/80">
                <LuCpu className="size-3.5 text-primary" />
                Saleszawy Engine v2.0
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright & Back to Top */}
      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-border/80 pt-6 text-xs text-muted-foreground sm:flex-row">
        <p>© 2026 سيلزواي Saleszawy. جميع الحقوق محفوظة.</p>

        <a
          href="#top"
          className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3.5 py-1.5 font-bold text-foreground/85 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
        >
          <span>العودة للأعلى</span>
          <LuArrowUp className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}