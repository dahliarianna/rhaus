import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const SectionCard = ({
  title,
  action,
  children,
  className,
  padded = true,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) => (
  <section
    className={cn(
      "border border-foreground/10 rounded-xl bg-card/40 backdrop-blur",
      className
    )}
  >
    {title && (
      <header className="flex items-center justify-between px-5 py-4 border-b border-foreground/10">
        <div className="text-[11px] font-mono uppercase tracking-spaced text-foreground/50">
          {title}
        </div>
        {action}
      </header>
    )}
    <div className={padded ? "p-5" : ""}>{children}</div>
  </section>
);
