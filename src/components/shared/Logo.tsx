import { LuChartNoAxesCombined } from "react-icons/lu";
import { cn } from "@/lib/utils";

export interface LogoProps {
  className?: string;
  compact?: boolean;
}

export function Logo({ className, compact }: LogoProps) {
  return (
    <a href="#top" className={cn("flex min-h-11 items-center gap-2.5 md:min-h-0", className)} aria-label="سيلزواي">
      <span className="relative grid size-10 place-items-center rounded-xl bg-gradient-brand text-primary-foreground shadow-glow-primary">
        <LuChartNoAxesCombined className="size-5" strokeWidth={2.4} />
        <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-primary-foreground/25" />
      </span>
      {!compact && (
        <span className="flex items-center gap-2">
          <span className="whitespace-nowrap text-xl font-black text-heading">سيلزواي</span>
          <span className="hidden whitespace-nowrap rounded-full border border-primary-soft sm:inline bg-primary-tint px-2 py-0.5 font-en text-xs font-bold text-primary md:text-[10px]">
            v2.0 AI
          </span>
        </span>
      )}
    </a>
  );
}
