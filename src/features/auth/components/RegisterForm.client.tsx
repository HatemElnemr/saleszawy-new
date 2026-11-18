"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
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
  LuEyeOff,
} from "react-icons/lu";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { registerAction } from "../actions";

export interface RegisterFormProps {
  initialPlan?: string;
}

export function RegisterForm({ initialPlan = "1" }: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [tenant, setTenant] = useState("");
  const [adminName, setAdminName] = useState("");
  const [countryCode, setCountryCode] = useState("+20");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [planId, setPlanId] = useState(initialPlan);
  const [password, setPassword] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [customInterest, setCustomInterest] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.set("tenant", tenant);
      formData.set("adminName", adminName);
      formData.set("countryCode", countryCode);
      formData.set("phone", phone);
      formData.set("email", email);
      formData.set("otp", otp);
      formData.set("planId", planId);
      formData.set("password", password);
      formData.set("interests", JSON.stringify(interests));

      const res = await registerAction(undefined, formData);
      if (res.success) {
        toast.success(res.message || "تم تجهيز مساحة العمل بنجاح!");
      } else {
        toast.error(res.message || "فشل تسجيل البيانات. يُرجى مراجعة الحقول.");
      }
    } catch {
      toast.error("حدث خطأ أثناء إعداد مساحة العمل. يُرجى المحاولة لاحقاً.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-card rounded-3xl p-6 sm:p-9 relative overflow-hidden border border-primary/30 shadow-xl backdrop-blur-xl">
      <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-brand" />

      <div className="mb-6">
        <div className="mb-2 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
            الخطوة 1 من 3: بيانات الشركة
          </span>
          <span className="text-xs font-semibold text-teal-400 flex items-center gap-1">
            <LuCircleCheck /> تجربة مجانية مفعلة
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-heading">
          أنشئ مساحة عمل شركتك الآن
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          مساحة عمل سحابية خاصة ومستقلة تماماً بشركتك مع نطاق مخصص وقاعدة بيانات آمنة.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Subdomain Input */}
        <div>
          <label className="text-xs font-bold text-heading mb-1.5 flex items-center gap-1">
            <LuGlobe className="text-primary" /> اسم النطاق المخصص للشركة (رابط مساحة العمل) *
          </label>
          <div className="relative flex items-stretch rounded-xl overflow-hidden border border-border bg-background" dir="ltr">
            <span className="inline-flex shrink-0 items-center px-2.5 text-[10px] bg-muted text-muted-foreground border-r border-border select-none sm:px-3.5 sm:text-xs">
              https://
            </span>
            <Input
              type="text"
              name="tenant"
              value={tenant}
              onChange={(e) => setTenant(e.target.value)}
              placeholder="companyname"
              required
              className="min-w-0 flex-1 bg-transparent border-none text-heading px-2 py-2 text-sm focus-visible:ring-0 sm:px-3"
            />
            <span className="inline-flex shrink-0 items-center px-2.5 text-[10px] bg-primary/10 text-primary font-bold border-l border-border select-none sm:px-3.5 sm:text-xs">
              .saleszawy.com
            </span>
          </div>
        </div>

        {/* Admin Name */}
        <div>
          <label className="text-xs font-bold text-heading mb-1.5 flex items-center gap-1">
            <LuUser className="text-primary" /> اسم المدير المسؤول *
          </label>
          <Input
            type="text"
            name="adminName"
            value={adminName}
            onChange={(e) => setAdminName(e.target.value)}
            placeholder="مثال: أحمد محمود"
            required
            className="bg-background border-border text-heading"
          />
        </div>

        {/* Phone Input with Country Code */}
        <div>
          <label className="text-xs font-bold text-heading mb-1.5 flex items-center gap-1">
            <LuShield className="text-teal-400" /> رقم هاتف الواتساب للمدير *
          </label>
          <div className="flex gap-2 items-stretch" dir="ltr">
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="w-30 shrink-0 bg-background border border-border rounded-xl px-2 py-2 text-[11px] font-semibold text-heading cursor-pointer sm:w-36 sm:px-3 sm:text-xs"
            >
              <option value="+20">🇪🇬 +20 (مصر)</option>
              <option value="+966">🇸🇦 +966 (السعودية)</option>
              <option value="+971">🇦🇪 +971 (الإمارات)</option>
            </select>
            <Input
              type="tel"
              name="phone"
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
          <label className="text-xs font-bold text-heading mb-1.5 flex items-center gap-1">
            <LuMail className="text-primary" /> البريد الإلكتروني للإدارة *
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@yourcompany.com"
              required
              className="flex-1 bg-background border-border text-heading"
            />
            <Button
              type="button"
              variant="soft"
              onClick={() => toast.info("تم إرسال كود التحقق إلى بريدك الإلكتروني.")}
              className="flex items-center gap-1.5 shrink-0"
            >
              <LuSparkles className="text-teal-400" /> إرسال كود التحقق
            </Button>
          </div>
        </div>

        {/* OTP Field */}
        <div>
          <label className="text-xs font-bold text-heading mb-1.5 flex items-center gap-1">
            <LuKey className="text-teal-400" /> كود التحقق (OTP) *
          </label>
          <Input
            type="text"
            name="otp"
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
          <label className="text-xs font-bold text-heading mb-1.5 flex items-center gap-1">
            <LuLock className="text-primary" /> كلمة مرور حساب المدير *
          </label>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              name="password"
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

          <div className="bg-background border border-border rounded-xl p-2.5 min-h-11.5 flex flex-wrap gap-1.5 items-center">
            {interests.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-semibold"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveInterest(tag)}
                  className="hover:text-red-400 font-bold"
                >
                  ✕
                </button>
              </span>
            ))}
            <input
              type="text"
              value={customInterest}
              onChange={(e) => setCustomInterest(e.target.value)}
              onKeyDown={handleCustomInterestKeyDown}
              placeholder="اكتب مجالاً مخصصاً واضغط Enter..."
              className="min-w-0 flex-1 border-none bg-transparent text-heading outline-none text-xs placeholder-muted-foreground"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="brand"
            size="lg"
            disabled={isSubmitting}
            className="w-full h-12 text-sm font-black shadow-glow-primary flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                جاري إطلاق مساحة العمل...
              </span>
            ) : (
              <>
                <span>إطلاق وتجهيز مساحة العمل السحابية</span>
                <LuArrowLeft className="rtl:rotate-180" />
              </>
            )}
          </Button>
          <p className="text-center text-[11px] text-muted-foreground mt-2.5">
            بالضغط على إطلاق، فإنك توافق على{" "}
            <Link href="/terms" className="text-primary hover:underline">
              شروط الاستخدام
            </Link>{" "}
            و
            <Link href="/privacy" className="text-primary hover:underline">
              سياسة الخصوصية
            </Link>
            .
          </p>
        </div>
      </form>
    </div>
  );
}
