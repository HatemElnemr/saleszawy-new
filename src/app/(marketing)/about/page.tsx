'use client'

import { useState, type FormEvent } from "react";
import { 
  LuHeadset,
  LuLock,
  LuMessageCircle,
  LuSend,
  LuServerCog,
  LuShieldCheck,
  LuArrowRight,
  LuTarget,
  LuEye,
} from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eyebrow, Reveal } from "@/components/landing/primitives";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/components/landing/site";
import Link from "next/link";

export default function AboutPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `مرحباً سيلزواي 👋\nأنا: ${name}\nرقمي: ${phone}\nأود التعرف أكثر على خدماتكم وطلب استشارة.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-20 relative overflow-hidden">
      {/* Background decoration glow */}
      <div className="absolute inset-x-0 top-16 -z-10 h-[500px] bg-sky" />

      {/* Hero / Intro Section */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>عن سيلزواي وخبرة الأنظمة</Eyebrow>
            <h1 className="mt-6 text-3xl font-black leading-[1.3] sm:text-4xl md:text-5xl">
              خبرة متراكمة في تطوير{" "}
              <span className="text-gradient-brand">
                الاتصالات وبرمجيات الأعمال
              </span>
            </h1>
            <p className="mt-6 text-base leading-8 text-muted-foreground md:text-lg">
              تُطوّر منظومة سيلزواي وفق أعلى المعايير الهندسية لتوفير نظام CRM متكامل يربط المبيعات بالمحادثات اليومية. يتيح النظام بيئة عمل آمنة، أدواراً وصلاحيات دقيقة لكل موظف، وتحليلات مالية لحظية تضمن نمو شركتك.
            </p>
          </Reveal>
          
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {[
              { i: LuLock, t: "حماية وتشفير تام", d: "256-bit SSL" },
              {
                i: LuServerCog,
                t: "خوادم سحابية عالية الاعتمادية",
                d: "بنية معزولة Multi-Tenant",
              },
              {
                i: LuHeadset,
                t: "دعم فني ومستشارون متفرغون",
                d: "معك في كل خطوة",
              },
            ].map((f, k) => (
              <Reveal key={f.t} delay={k * 0.1}>
                <div className="flex items-center gap-5 rounded-3xl border bg-card p-6 shadow-card transition-all hover:-translate-x-1 hover:shadow-float">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow-primary">
                    <f.i className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-black">{f.t}</h3>
                    <p className="mt-1 text-sm font-semibold text-muted-foreground">
                      {f.d}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-[2.5rem] border bg-card p-8 sm:p-10 shadow-card relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mb-6">
              <LuTarget className="size-6" />
            </div>
            <h2 className="text-2xl font-black mb-4">رسالتنا (Mission)</h2>
            <p className="text-muted-foreground leading-relaxed">
              تمكين فرق المبيعات والشركات الناشئة والمتوسطة في المنطقة العربية من أتمتة عمليات التواصل، القضاء على تشتت العملاء بين التطبيقات، وتحويل كل محادثة واتساب إلى صفقة ناجحة بكل سهولة واحترافية.
            </p>
          </div>

          <div className="rounded-[2.5rem] border bg-card p-8 sm:p-10 shadow-card relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-teal-soft text-teal flex items-center justify-center mb-6">
              <LuEye className="size-6" />
            </div>
            <h2 className="text-2xl font-black mb-4">رؤيتنا (Vision)</h2>
            <p className="text-muted-foreground leading-relaxed">
              أن نكون المنظومة البرمجية الأولى والرائدة في دمج قنوات الاتصال السحابية والذكاء الاصطناعي مع أنظمة الـ CRM، لنكون الشريك التقني الموثوق لكل شركة تبحث عن التوسع والموثوقية.
            </p>
          </div>
        </div>
      </section>

      {/* Contact / Consultation Form Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border bg-card shadow-float">
          <div className="absolute -right-32 -top-32 size-96 rounded-full bg-primary-soft blur-3xl" />
          <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-teal-soft blur-3xl" />
          <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-14">
            <div className="flex flex-col justify-center">
              <Eyebrow tone="teal">فريق الدعم في خدمتك</Eyebrow>
              <h2 className="mt-6 text-3xl font-black leading-[1.3] sm:text-4xl">
                هل لديك أي استفسار أو ترغب في{" "}
                <span className="text-gradient-brand">عرض توضيحي مخصص؟</span>
              </h2>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-8 flex w-fit items-center gap-4 rounded-2xl border bg-background/80 p-4 pe-6 backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-float"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-success text-primary-foreground">
                  <LuMessageCircle className="size-6" />
                </span>
                <span>
                  <span className="block text-xs font-bold text-muted-foreground">
                    محادثة واتساب فورية
                  </span>
                  <span
                    className="block font-en text-lg font-black text-heading"
                    dir="ltr"
                  >
                    {WHATSAPP_DISPLAY}
                  </span>
                </span>
              </a>
              <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <LuShieldCheck className="size-4 text-teal" /> بياناتك آمنة ولن تُشارك مع أي طرف.
              </p>
            </div>
            
            <form
              onSubmit={onSubmit}
              className="flex flex-col gap-5 rounded-3xl border bg-background/70 p-6 backdrop-blur sm:p-8"
            >
              <h3 className="text-xl font-black">
                أرسل استفسارك وسنعاود الاتصال بك فوراً
              </h3>
              <div className="flex flex-col gap-2">
                <Label htmlFor="cname" className="font-bold">
                  الاسم الكريم *
                </Label>
                <Input
                  id="cname"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: أحمد محمد"
                  className="h-12 rounded-xl bg-card"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="cphone" className="font-bold">
                  رقم الهاتف / الواتساب *
                </Label>
                <Input
                  id="cphone"
                  required
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+20 1xx xxx xxxx"
                  className="h-12 rounded-xl bg-card text-end font-en"
                />
              </div>
              <Button
                type="submit"
                variant="hero"
                size="xl"
                className="mt-2 w-full"
              >
                <LuSend /> إرسال الاستفسار والتواصل عبر الواتساب
              </Button>
            </form>
          </div>
        </Reveal>
      </section>
    </div>
  );
}