import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PageHeader } from "@/components/connect/PageHeader";
import { SectionCard } from "@/components/connect/SectionCard";
import { EmptyState } from "@/components/connect/EmptyState";
import { KpiCard } from "@/components/connect/KpiCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, CheckCircle2, Clock, Send } from "lucide-react";
import { RowsSkeleton } from "@/components/connect/Skeletons";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";

// TODO(real-data): replace with a real payouts ledger when added.
const PER_DEAL = 850;
const PAID_KEY = "revenhaus.admin.payouts.paid";

const Payouts = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [paid, setPaid] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setPaid(JSON.parse(localStorage.getItem(PAID_KEY) ?? "{}"));
    supabase
      .from("proposal_influencers")
      .select("id, created_at, influencer_user_id, proposals!inner(title, status), influencer_profiles:influencer_user_id(display_name, photo_url)")
      .eq("proposals.status", "approved")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setRows(data ?? []);
        setLoading(false);
      });
  }, []);

  const togglePaid = (id: string) => {
    const next = { ...paid, [id]: !paid[id] };
    setPaid(next);
    localStorage.setItem(PAID_KEY, JSON.stringify(next));
    toast.success(next[id] ? "Marked as paid (local)" : "Marked unpaid (local)");
  };

  const totalDue = rows.filter((r) => !paid[r.id]).length * PER_DEAL;
  const totalPaid = rows.filter((r) => paid[r.id]).length * PER_DEAL;

  return (
    <div>
      <PageHeader
        eyebrow="finance"
        title="payouts queue"
        description="Approved proposals owed to creators. Mark-as-paid is local until the ledger is wired."
        actions={<Badge variant="outline" className="text-[10px] font-mono uppercase">syncs to ledger in v2</Badge>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <KpiCard label="awaiting payout (est.)" value={`$${totalDue.toLocaleString()}`} icon={Clock} accent={totalDue > 0} />
        <KpiCard label="paid (est.)" value={`$${totalPaid.toLocaleString()}`} icon={CheckCircle2} />
        <KpiCard label="open line items" value={rows.filter((r) => !paid[r.id]).length} icon={DollarSign} />
      </div>

      <SectionCard title="line items" padded={false}>
        {loading ? (
          <div className="p-4"><RowsSkeleton /></div>
        ) : rows.length === 0 ? (
          <EmptyState icon={DollarSign} title="no payouts owed" description="When brands approve proposals, line items appear here." />
        ) : (
          <div className="divide-y divide-foreground/5">
            {rows.map((r) => (
              <div key={r.id} className="flex items-center gap-3 px-5 py-3.5">
                <div className="w-9 h-9 rounded-full bg-foreground/10 overflow-hidden shrink-0">
                  {r.influencer_profiles?.photo_url && (
                    <img src={r.influencer_profiles.photo_url} className="w-full h-full object-cover" alt="" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">
                    {r.influencer_profiles?.display_name ?? "Creator"} · {r.proposals?.title}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/40">
                    approved {formatDistanceToNow(new Date(r.created_at), { addSuffix: true })}
                  </div>
                </div>
                <div className="font-mono text-sm w-24 text-right">${PER_DEAL.toLocaleString()}</div>
                <Button
                  onClick={() => togglePaid(r.id)}
                  size="sm"
                  variant={paid[r.id] ? "outline" : "default"}
                  className="lowercase rounded-full h-8 gap-1"
                >
                  {paid[r.id] ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" /> paid
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" /> mark paid
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
};

export default Payouts;
