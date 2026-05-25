import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/ConnectAuth";
import { supabase } from "@/integrations/supabase/client";
import { PageHeader } from "@/components/connect/PageHeader";
import { SectionCard } from "@/components/connect/SectionCard";
import { EmptyState } from "@/components/connect/EmptyState";
import { StatusPill } from "@/components/connect/StatusPill";
import { Kanban as KanbanIcon, TrendingUp, Eye, Heart, Activity } from "lucide-react";
import { CardsSkeleton } from "@/components/connect/Skeletons";
import { formatDistanceToNow } from "date-fns";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KpiCard } from "@/components/connect/KpiCard";
import { Sparkline } from "@/components/connect/Sparkline";

const STAGES = ["planning", "outreach", "active", "wrap_up", "complete"] as const;

// TODO(real-data): wire performance to real metrics table.
const fakeSeries = (seed = 1) =>
  Array.from({ length: 12 }, (_, i) => Math.round(20 + Math.sin(i / 2 + seed) * 10 + i * 4));

const Campaigns = () => {
  const { user } = useAuth();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("campaigns")
      .select("*")
      .eq("brand_user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setItems(data ?? []);
        setLoading(false);
      });
  }, [user]);

  return (
    <div>
      <PageHeader
        eyebrow="execution"
        title="campaigns"
        description="Active and completed campaigns. Drag-and-drop stage management is in the admin board."
      />

      <Tabs defaultValue="timeline">
        <TabsList className="bg-transparent border-b border-foreground/10 rounded-none w-full justify-start h-auto p-0 gap-2 mb-6">
          <TabsTrigger
            value="timeline"
            className="lowercase rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-3 py-2.5 text-sm"
          >
            timeline
          </TabsTrigger>
          <TabsTrigger
            value="performance"
            className="lowercase rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-3 py-2.5 text-sm"
          >
            performance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="timeline">
          {loading ? (
            <CardsSkeleton count={3} />
          ) : items.length === 0 ? (
            <EmptyState
              icon={KanbanIcon}
              title="no campaigns yet"
              description="Campaigns are created when you approve a proposal."
            />
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((c) => {
                const idx = STAGES.indexOf(c.kanban_status);
                return (
                  <div key={c.id} className="border border-foreground/10 rounded-xl p-6 bg-card/40">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="font-display text-2xl">{c.title}</div>
                        <div className="text-[10px] font-mono uppercase tracking-spaced text-foreground/40 mt-1">
                          started {formatDistanceToNow(new Date(c.created_at), { addSuffix: true })}
                        </div>
                      </div>
                      <StatusPill status={c.kanban_status} />
                    </div>
                    <div className="flex items-center gap-1">
                      {STAGES.map((s, i) => (
                        <div
                          key={s}
                          className={`flex-1 h-1.5 rounded-full ${i <= idx ? "bg-primary" : "bg-foreground/10"}`}
                        />
                      ))}
                    </div>
                    <div className="mt-2 grid grid-cols-5 text-[9px] font-mono uppercase tracking-wider text-foreground/40">
                      {STAGES.map((s, i) => (
                        <div key={s} className={i <= idx ? "text-foreground/70" : ""}>
                          {s.replace(/_/g, " ")}
                        </div>
                      ))}
                    </div>
                    {c.notes && (
                      <div className="mt-4 text-sm text-foreground/60 whitespace-pre-wrap">{c.notes}</div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="performance">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <KpiCard label="impressions" value="—" icon={Eye} hint="awaiting first report">
              <Sparkline data={fakeSeries(1)} />
            </KpiCard>
            <KpiCard label="engagements" value="—" icon={Heart} hint="awaiting first report">
              <Sparkline data={fakeSeries(2)} />
            </KpiCard>
            <KpiCard label="reach" value="—" icon={Activity} hint="awaiting first report">
              <Sparkline data={fakeSeries(3)} />
            </KpiCard>
            <KpiCard label="est. roas" value="—" icon={TrendingUp} hint="awaiting first report">
              <Sparkline data={fakeSeries(4)} />
            </KpiCard>
          </div>
          <SectionCard title="reporting">
            <EmptyState
              icon={Activity}
              title="performance reports coming soon"
              description="Once campaigns wrap, the agency will publish recaps with impressions, engagements, conversions and ROAS."
            />
          </SectionCard>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Campaigns;
