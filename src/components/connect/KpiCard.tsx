import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

export const KpiCard = ({
  label,
  value,
  hint,
  icon: Icon,
  accent,
  trend,
  children,
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: LucideIcon;
  accent?: boolean;
  trend?: { value: number; positive?: boolean };
  children?: ReactNode;
}) => (
  <div
    className={cn(
      "relative border rounded-xl p-5 bg-card/40 backdrop-blur transition-colors",
      accent
        ? "border-primary/40 bg-primary/5"
        : "border-foreground/10 hover:border-foreground/20"
    )}
  >
    <div className="flex items-start justify-between gap-3">
      <div className="text-[10px] font-mono uppercase tracking-spaced text-foreground/50">
        {label}
      </div>
      {Icon && <Icon className="w-4 h-4 text-foreground/40" />}
    </div>
    <div className="mt-3 font-display text-3xl leading-none">{value}</div>
    {(hint || trend) && (
      <div className="mt-2 flex items-center gap-2 text-xs text-foreground/50">
        {trend && (
          <span
            className={cn(
              "font-mono",
              trend.positive ? "text-emerald-500" : "text-red-500"
            )}
          >
            {trend.positive ? "▲" : "▼"} {Math.abs(trend.value)}%
          </span>
        )}
        {hint && <span>{hint}</span>}
      </div>
    )}
    {children && <div className="mt-3">{children}</div>}
  </div>
);
