import type { ReactNode } from "react";
import { LuShieldCheck } from "react-icons/lu";

const flowSteps = ["البريد الإلكتروني", "التحقق", "كلمة المرور"];

export interface AuthFormCardProps {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
  /** Highlights the active step of the password-recovery flow (1-3). */
  activeStep?: 1 | 2 | 3;
}

export function AuthFormCard({
  eyebrow,
  title,
  description,
  children,
  footer,
  activeStep,
}: AuthFormCardProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-card p-7 shadow-xl backdrop-blur-xl sm:p-9">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-brand" />
      <div className="pointer-events-none absolute -top-24 -left-24 size-52 rounded-full bg-primary-soft blur-3xl" />

      <div className="relative">
        {activeStep && (
          <ol className="mb-5 flex items-center justify-center gap-1.5 text-[10px] font-bold">
            {flowSteps.map((step, index) => {
              const stepNumber = index + 1;
              const isActive = stepNumber === activeStep;
              const isDone = stepNumber < activeStep;

              return (
                <li
                  key={step}
                  className={`rounded-full border px-2.5 py-1 ${
                    isActive
                      ? "border-primary/30 bg-primary text-primary-foreground"
                      : isDone
                        ? "border-teal/30 bg-teal-soft text-teal"
                        : "border-border bg-muted text-muted-foreground"
                  }`}
                >
                  {step}
                </li>
              );
            })}
          </ol>
        )}

        <div className="mb-7 space-y-2 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-[11px] font-black text-primary">
            <LuShieldCheck className="text-teal" /> {eyebrow}
          </span>
          <h1 className="text-2xl font-black tracking-tight text-heading sm:text-3xl">
            {title}
          </h1>
          <p className="mx-auto max-w-sm text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {description}
          </p>
        </div>

        {children}

        {footer && (
          <div className="mt-7 border-t border-border pt-5 text-center text-[11px] leading-relaxed text-muted-foreground">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
