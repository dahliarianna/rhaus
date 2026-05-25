import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PageHeader } from "@/components/connect/PageHeader";
import { SectionCard } from "@/components/connect/SectionCard";
import { EmptyState } from "@/components/connect/EmptyState";
import { RowsSkeleton } from "@/components/connect/Skeletons";
import { ShieldCheck } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const FILTERS = ["all", "influencer", "brand"] as const;

const Audit = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");

  useEffect(() => {
    supabase
      .from("admin_notes")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200)
      .then(({ data }) => {
        setItems(data ?? []);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(
    () => items.filter((i) => filter === "all" || i.target_type === filter),
    [items, filter],
  );

  return (
    <div>
      <PageHeader
        eyebrow="ops"
        title="audit log"
        description="Internal notes recorded against creators and brands."
      />

      <div className="flex items-center gap-2 mb-5">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-xs rounded-full border lowercase transition-colors ${
              filter === f
                ? "bg-foreground text-background border-foreground"
                : "border-foreground/15 text-foreground/60 hover:border-foreground/30"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <SectionCard title="entries" padded={false}>
        {loading ? (
          <div className="p-4">
            <RowsSkeleton />
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={ShieldCheck}
            title="no audit entries"
            description="Add notes from a creator or brand detail panel."
          />
        ) : (
          <div className="divide-y divide-foreground/5">
            {filtered.map((n) => (
              <div key={n.id} className="px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-mono uppercase tracking-spaced text-foreground/50">
                    {n.target_type}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-foreground/40">
                    {formatDistanceToNow(new Date(n.created_at), { addSuffix: true })}
                  </span>
                </div>
                <div className="text-sm mt-1 whitespace-pre-wrap">{n.note}</div>
                <div className="text-[10px] font-mono text-foreground/40 mt-1.5">
                  target: {n.target_user_id.slice(0, 8)}…
                </div>
              </div>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
};

export default Audit;
