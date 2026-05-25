import { cn } from "@/lib/utils";

const TONES: Record<string, string> = {
  // approval / brief / proposal
  pending: "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30",
  approved: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30",
  rejected: "bg-red-500/15 text-red-600 dark:text-red-300 border-red-500/30",
  received: "bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30",
  in_review: "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30",
  proposal_sent: "bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/30",
  in_progress: "bg-orange-500/15 text-orange-600 dark:text-orange-300 border-orange-500/30",
  complete: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30",
  sent: "bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30",
  declined: "bg-red-500/15 text-red-600 dark:text-red-300 border-red-500/30",
  draft: "bg-foreground/5 text-foreground/60 border-foreground/15",
  planning: "bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30",
  outreach: "bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/30",
  active: "bg-orange-500/15 text-orange-600 dark:text-orange-300 border-orange-500/30",
  wrap_up: "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30",
  open: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30",
  busy: "bg-foreground/10 text-foreground/60 border-foreground/15",
};

export const StatusPill = ({ status, className }: { status?: string | null; className?: string }) => {
  const key = (status ?? "pending").toLowerCase();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider rounded-full border",
        TONES[key] ?? "bg-foreground/5 text-foreground/60 border-foreground/15",
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {key.replace(/_/g, " ")}
    </span>
  );
};
