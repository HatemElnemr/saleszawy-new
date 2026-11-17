'use client'

import React, { useState } from "react";
import Link from "next/link";
import { 
  LuRocket, 
  LuGlobe, 
  LuUser, 
  LuMail, 
  LuKey, 
  LuLock, 
  LuCircleCheck, 
  LuShield, 
  LuArrowLeft, 
  LuSparkles,
  LuEye,
  LuEyeOff
} from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [tenant, setTenant] = useState("");
  const [adminName, setAdminName] = useState("");
  const [countryCode, setCountryCode] = useState("+20");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [planId, setPlanId] = useState("1");
  const [password, setPassword] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [customInterest, setCustomInterest] = useState("");

  const handleAddInterest = (tag: string) => {
    if (!interests.includes(tag)) {
      setInterests([...interests, tag]);
    }
  };

  const handleRemoveInterest = (tag: string) => {
    setInterests(interests.filter((i) => i !== tag));
  };

  const handleCustomInterestKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && customInterest.trim()) {
      e.preventDefault();
      handleAddInterest(customInterest.trim());
      setCustomInterest("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Plug in your custom logic from scratch here
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

        {/* RIGHT COLUMN (Left in RTL): Brand Value, Trust & Social Proof */}
        <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold w-fit">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping"></span>
            <span>انضم لأكثر من 1,200 شركة ومؤسسة رائدة</span>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-heading leading-tight mb-3">
              ابدأ مساحة عمل شركتك، ودع <span className="text-gradient-brand">الذكاء الاصطناعي</span> يضاعف مبيعاتك.
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              احصل فوراً على نظام CRM سحابي متكامل يجمع صائد العملاء B2B، روبوت واتساب ذكي يفاوض ويغلق الصفقات، ونظام حماية ضد الحظر مصمم للسوق العربي.
            </p>
          </div>

          {/* Feature Showcase Cards */}
          <div className="grid grid-cols-1 gap-3.5 pt-2">
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-all flex-shrink-0">
                <LuRocket className="text-base" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-heading mb-0.5">صياد العملاء الذكي (B2B Lead Scraper)</h3>
                <p className="text-xs text-muted-foreground leading-normal">استخرج آلاف الشركات وأرقام أصحاب القرار المهتمين بنشاطك بنقرة زر واحدة.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-card border border-border hover:border-teal-500/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 group-hover:scale-110 transition-all flex-shrink-0">
                <LuSparkles className="text-base" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-heading mb-0.5">فولو أب ومفاوض آلي (AI WhatsApp)</h3>
                <p className="text-xs text-muted-foreground leading-normal">ذكاء اصطناعي يقرأ المحادثات، يتابع العملاء كل 24 ساعة بلهجة مقنعة ويقفل الصفقات.</p>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-card border border-primary/20 relative overflow-hidden">
            <p className="text-xs sm:text-sm text-muted-foreground italic leading-relaxed mb-3">
              &quot;سيلزواي غير طريقة شغلنا تماماً! الفولو أب الآلي كل 24 ساعة رجع لينا صفقات كانت ضايعة ونظام الحظر أنقذ أرقامنا.&quot;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-brand flex items-center justify-center font-bold text-primary-foreground text-xs">
                م
              </div>
              <div>
                <div className="text-xs font-bold text-heading">م. أحمد الشريف</div>
                <div className="text-[11px] text-muted-foreground">مؤسس شركة تسويق وتطوير عقاري</div>
              </div>
            </div>
          </div>
        </div>

        {/* LEFT COLUMN (Right in RTL): Registration Form Card */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <div className="bg-card rounded-3xl p-6 sm:p-9 relative overflow-hidden border border-primary/30 shadow-xl backdrop-blur-xl">
            <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-brand"></div>

            <div className="mb-6">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                  الخطوة 1 من 3: بيانات الشركة
                </span>
                <span className="text-xs font-semibold text-teal-400 flex items-center gap-1">
                  <LuCircleCheck /> تجربة مجانية مفعلة
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-heading">أنشئ مساحة عمل شركتك الآن</h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                مساحة عمل سحابية خاصة ومستقلة تماماً بشركتك مع نطاق مخصص وقاعدة بيانات آمنة.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Subdomain Input */}
              <div>
                <label className="block text-xs font-bold text-heading mb-1.5 flex items-center gap-1">
                  <LuGlobe className="text-primary" /> اسم النطاق المخصص للشركة (رابط مساحة العمل) *
                </label>
                <div className="relative flex items-stretch rounded-xl overflow-hidden border border-border bg-background" dir="ltr">
                  <span className="inline-flex items-center px-3.5 bg-muted text-muted-foreground text-xs border-r border-border select-none">
                    https://
                  </span>
                  <Input 
                    type="text" 
                    value={tenant}
                    onChange={(e) => setTenant(e.target.value)}
                    placeholder="companyname" 
                    required 
                    className="flex-1 bg-transparent border-none text-heading px-3 py-2 text-sm focus-visible:ring-0"
                  />
                  <span className="inline-flex items-center px-3.5 bg-primary/10 text-primary font-bold text-xs border-l border-border select-none">
                    .saleszawy.com
                  </span>
                </div>
              </div>

              {/* Admin Name */}
              <div>
                <label className="block text-xs font-bold text-heading mb-1.5 flex items-center gap-1">
                  <LuUser className="text-primary" /> اسم المدير المسؤول *
                </label>
                <Input 
                  type="text" 
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  placeholder="مثال: أحمد محمود" 
                  required 
                  className="bg-background border-border text-heading"
                />
              </div>

              {/* Phone Input with Country Code */}
              <div>
                <label className="block text-xs font-bold text-heading mb-1.5 flex items-center gap-1">
                  <LuShield className="text-teal-400" /> رقم هاتف الواتساب للمدير *
                </label>
                <div className="flex gap-2 items-stretch" dir="ltr">
                  <select 
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-36 bg-background border border-border rounded-xl px-3 py-2 text-xs font-semibold text-heading cursor-pointer"
                  >
                    <option value="+20">🇪🇬 +20 (مصر)</option>
                    <option value="+966">🇸🇦 +966 (السعودية)</option>
                    <option value="+971">🇦🇪 +971 (الإمارات)</option>
                  </select>
                  <Input 
                    type="tel" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="1099670724" 
                    required 
                    className="flex-1 bg-background border-border text-heading"
                  />
                </div>
              </div>

              {/* Email + OTP Button */}
              <div>
                <label className="block text-xs font-bold text-heading mb-1.5 flex items-center gap-1">
                  <LuMail className="text-primary" /> البريد الإلكتروني للإدارة *
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@yourcompany.com" 
                    required 
                    className="flex-1 bg-background border-border text-heading"
                  />
                  <Button type="button" variant="soft" className="flex items-center gap-1.5 flex-shrink-0">
                    <LuSparkles className="text-teal-400" /> إرسال كود التحقق
                  </Button>
                </div>
              </div>

              {/* OTP Field */}
              <div>
                <label className="block text-xs font-bold text-heading mb-1.5 flex items-center gap-1">
                  <LuKey className="text-teal-400" /> كود التحقق (OTP) *
                </label>
                <Input 
                  type="text" 
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6} 
                  placeholder="أدخل الرمز المكون من 6 أرقام" 
                  required 
                  className="bg-background border-border text-heading tracking-widest font-bold"
                />
              </div>

              {/* Plan Selector */}
              <div>
                <label className="block text-xs font-bold text-heading mb-1.5">اختر باقة الاشتراك *</label>
                <select 
                  value={planId}
                  onChange={(e) => setPlanId(e.target.value)}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold text-heading cursor-pointer"
                >
                  <option value="1">تجربة مجانية (3 أيام) — 0 ج.م (مجاناً بالكامل)</option>
                  <option value="3">فول اوبشن — 14,000 ج.م / شهرياً</option>
                </select>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-xs font-bold text-heading mb-1.5 flex items-center gap-1">
                  <LuLock className="text-primary" /> كلمة مرور حساب المدير *
                </label>
                <div className="relative">
                  <Input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="8 أحرف أو أرقام على الأقل" 
                    required 
                    className="bg-background border-border text-heading pr-10"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-heading"
                  >
                    {showPassword ? <LuEyeOff size={16} /> : <LuEye size={16} />}
                  </button>
                </div>
              </div>

              {/* Industry Tags */}
              <div>
                <label className="block text-xs font-bold text-heading mb-1">
                  مجال عملك واهتماماتك <span className="text-muted-foreground font-normal">(اختر أو اكتب)</span>
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2.5">
                  {["عقارات 🏢", "مطاعم 🍔", "تسويق 📣", "عيادات 🏥", "تجارة إلكترونية 🛒"].map((tag) => (
                    <button 
                      key={tag}
                      type="button" 
                      onClick={() => handleAddInterest(tag)}
                      className="px-2.5 py-1 rounded-lg bg-background hover:bg-primary/20 text-muted-foreground hover:text-primary text-[11px] font-medium border border-border transition-all"
                    >
                      + {tag}
                    </button>
                  ))}
                </div>

                <div className="bg-background border border-border rounded-xl p-2.5 min-h-[46px] flex flex-wrap gap-1.5 items-center">
                  {interests.map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-semibold">
                      {tag}
                      <button type="button" onClick={() => handleRemoveInterest(tag)} className="hover:text-red-400 font-bold">✕</button>
                    </span>
                  ))}
                  <input 
                    type="text" 
                    value={customInterest}
                    onChange={(e) => setCustomInterest(e.target.value)}
                    onKeyDown={handleCustomInterestKeyDown}
                    placeholder="اكتب مجالاً مخصصاً واضغط Enter..." 
                    className="border-none bg-transparent text-heading outline-none text-xs placeholder-muted-foreground flex-1 min-w-[150px]"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <Button type="submit" variant="brand" size="lg" className="w-full h-12 text-sm font-black shadow-glow-primary flex items-center justify-center gap-2">
                  <span>إطلاق وتجهيز مساحة العمل السحابية</span>
                  <LuArrowLeft className="rtl:rotate-180" />
                </Button>
                <p className="text-center text-[11px] text-muted-foreground mt-2.5">
                  بالضغط على إطلاق، فإنك توافق على <Link href="#" className="text-primary hover:underline">شروط الاستخدام</Link> و<Link href="#" className="text-primary hover:underline">سياسة الخصوصية</Link>.
                </p>
              </div>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
}