import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/ConnectAuth";
import { PageHeader } from "@/components/connect/PageHeader";
import { KpiCard } from "@/components/connect/KpiCard";
import { SectionCard } from "@/components/connect/SectionCard";
import { EmptyState } from "@/components/connect/EmptyState";
import { DollarSign, TrendingUp, Clock, Award } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// TODO(real-data): wire to payouts/ledger table when it exists.
// Until then we derive an *estimated* picture from approved proposals.
const ESTIMATE_PER_DEAL = 850;

const Earnings = () => {
  const { user } = useAuth();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("proposal_influencers")
      .select("created_at, proposals(status, title, created_at)")
      .eq("influencer_user_id", user.id)
      .then(({ data }) => {
        setItems(data ?? []);
        setLoading(false);
      });
  }, [user]);

  const approved = items.filter((i) => i.proposals?.status === "approved");
  const pending = items.filter((i) => i.proposals?.status === "sent");
  const last30 = approved.filter(
    (i) => new Date(i.created_at).getTime() > Date.now() - 30 * 86400_000,
  );

  // monthly series
  const monthly: Record<string, number> = {};
  for (let m = 5; m >= 0; m--) {
    const d = new Date();
    d.setMonth(d.getMonth() - m);
    const key = d.toLocaleString("en-US", { month: "short" });
    monthly[key] = 0;
  }
  approved.forEach((i) => {
    const key = new Date(i.created_at).toLocaleString("en-US", { month: "short" });
    if (key in monthly) monthly[key] += ESTIMATE_PER_DEAL;
  });
  const chart = Object.entries(monthly).map(([m, v]) => ({ m, v }));

  return (
    <div>
      <PageHeader
        eyebrow="payouts"
        title="earnings"
        description="An estimate of campaign earnings, based on approved proposals. Final payouts are reconciled by the agency."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KpiCard
          label="lifetime (est.)"
          value={loading ? <Skeleton className="h-8 w-24" /> : `$${(approved.length * ESTIMATE_PER_DEAL).toLocaleString()}`}
          icon={DollarSign}
          accent
        />
        <KpiCard
          label="last 30d (est.)"
          value={loading ? <Skeleton className="h-8 w-20" /> : `$${(last30.length * ESTIMATE_PER_DEAL).toLocaleString()}`}
          icon={TrendingUp}
        />
        <KpiCard
          label="pending"
          value={loading ? <Skeleton className="h-8 w-10" /> : pending.length}
          icon={Clock}
          hint="proposals not yet approved"
        />
        <KpiCard
          label="completed deals"
          value={loading ? <Skeleton className="h-8 w-10" /> : approved.length}
          icon={Award}
          hint="approved by brand"
        />
      </div>

      <SectionCard title="earnings trend (6 mo)">
        {approved.length === 0 ? (
          <EmptyState
            icon={DollarSign}
            title="no earnings yet"
            description="Get matched to a proposal and approved by a brand to start earning."
          />
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chart} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="earn" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="hsl(var(--foreground) / 0.06)" vertical={false} />
                <XAxis
                  dataKey="m"
                  tick={{ fontSize: 11, fill: "hsl(var(--foreground) / 0.5)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "hsl(var(--foreground) / 0.5)" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                  formatter={(v: any) => [`$${v.toLocaleString()}`, "Estimate"]}
                />
                <Area type="monotone" dataKey="v" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#earn)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </SectionCard>

      <div className="mt-6 text-[10px] font-mono uppercase tracking-spaced text-foreground/40">
        figures are estimated at ~${ESTIMATE_PER_DEAL}/deal until the payout ledger is integrated.
      </div>
    </div>
  );
};

export default Earnings;
