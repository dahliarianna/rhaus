import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}) => (
  <div className="border border-dashed border-foreground/15 rounded-xl p-10 text-center flex flex-col items-center gap-3">
    {Icon && (
      <div className="w-12 h-12 rounded-full bg-foreground/5 grid place-items-center text-foreground/40">
        <Icon className="w-5 h-5" />
      </div>
    )}
    <div className="font-display text-xl lowercase">{title}</div>
    {description && (
      <div className="text-sm text-foreground/50 max-w-sm">{description}</div>
    )}
    {action && <div className="mt-2">{action}</div>}
  </div>
);
