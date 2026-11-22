import { LuArrowUp, LuLock, LuShieldCheck } from "react-icons/lu";
import { Logo } from "@/components/shared/Logo";

export function LandingFooter() {
  return (
    <footer className="border-t bg-card/60 px-4 pt-14 pb-8 backdrop-blur sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="md:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            نظام تشغيل المبيعات الأذكى للشركات لإدارة مسارات العملاء، أتمتة الواتساب، والتحليلات اللحظية.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-black">روابط المنظومة</h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
            {[
              ["#about", "عن سيلزواي"],
              ["#features", "المميزات والحلول"],
              ["#pbx", "ربط السنترال"],
              ["#pricing", "باقات الأسعار"],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="transition-colors hover:text-primary">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-black">حسابات وبوابات</h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
            <li>
              <a href="/login" className="hover:text-primary">
                تسجيل دخول المشتركين
              </a>
            </li>
            <li>
              <a href="/register" className="hover:text-primary">
                تسجيل شركة جديدة
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-primary">
                الأسئلة الشائعة
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-black">الأمان والاعتمادية</h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <LuLock className="size-4 text-teal" /> تشفير بيانات 256-bit SSL
            </li>
            <li className="flex items-center gap-2">
              <LuShieldCheck className="size-4 text-teal" /> بنية سحابية معزولة Multi-Tenant
            </li>
            <li className="font-en text-xs">Saleszawy Engine v2.0</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-4 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
        <p>© 2026 سيلزواي Saleszawy. جميع الحقوق محفوظة.</p>
        <a
          href="#top"
          className="flex items-center gap-1.5 font-bold hover:text-primary"
        >
          العودة للأعلى <LuArrowUp className="size-3.5" />
        </a>
      </div>
    </footer>
  );
}