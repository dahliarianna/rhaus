import { ReactNode } from "react";

export const PageHeader = ({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) => (
  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 pb-6 border-b border-foreground/10">
    <div>
      {eyebrow && (
        <div className="text-[11px] font-mono uppercase tracking-spaced text-foreground/40 mb-2">
          {eyebrow}
        </div>
      )}
      <h1 className="font-display text-4xl md:text-5xl lowercase leading-none">{title}</h1>
      {description && (
        <p className="mt-3 text-sm text-foreground/60 max-w-xl">{description}</p>
      )}
    </div>
    {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
  </div>
);
