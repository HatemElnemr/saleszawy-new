import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "@/components/motion/Reveal.client";

export interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  highlight?: ReactNode;
  subtitle?: ReactNode;
  tone?: "primary" | "teal";
  align?: "center" | "start";
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  tone,
  align = "center",
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center"
          ? "items-center text-center mx-auto max-w-3xl"
          : "items-start text-start max-w-2xl",
        className,
      )}
    >
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "text-3xl font-black leading-[1.3] sm:text-4xl md:text-5xl md:leading-tight",
          titleClassName,
        )}
      >
        {title} {highlight && <span className="text-gradient-brand">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="text-base leading-8 text-muted-foreground md:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
