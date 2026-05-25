import { useEffect, useMemo, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { PortalShell, PortalNavItem } from "@/components/connect/PortalShell";
import { PageHeader } from "@/components/connect/PageHeader";
import { KpiCard } from "@/components/connect/KpiCard";
import { SectionCard } from "@/components/connect/SectionCard";
import { EmptyState } from "@/components/connect/EmptyState";
import { StatusPill } from "@/components/connect/StatusPill";
import { toast } from "sonner";
import {
  LayoutDashboard,
  Users,
  Building2,
  Inbox,
  Kanban as KanbanIcon,
  Bell,
  Search,
  Check,
  X,
  Eye,
  Plus,
  Send,
  TrendingUp,
  Briefcase,
} from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Sparkline } from "@/components/connect/Sparkline";
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core";
import { formatDistanceToNow } from "date-fns";

const notify = async (user_id: string, title: string, message: string) => {
  await supabase.from("notifications").insert({ user_id, title, message });
};

// ───────── Dashboard ─────────
const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>({});
  const [recent, setRecent] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [inf, brands, briefs, props, tiers] = await Promise.all([
        supabase.from("influencer_profiles").select("status, created_at, display_name, photo_url"),
        supabase.from("brand_profiles").select("status, subscription_tier, company_name, logo_url, created_at"),
        supabase.from("campaign_briefs").select("status"),
        supabase.from("proposals").select("status"),
        supabase.from("brand_profiles").select("subscription_tier"),
      ]);
      const i = inf.data ?? []; const b = brands.data ?? []; const br = briefs.data ?? []; const p = props.data ?? [];
      setStats({
        pendingInf: i.filter((x) => x.status === "pending").length,
        pendingBrands: b.filter((x) => x.status === "pending").length,
        briefsInReview: br.filter((x) => ["received", "in_review"].includes(x.status)).length,
        proposalsOut: p.filter((x) => x.status === "sent").length,
        tierMix: (tiers.data ?? []).reduce<Record<string, number>>((a, c) => ({ ...a, [c.subscription_tier]: (a[c.subscription_tier] ?? 0) + 1 }), {}),
        totalCreators: i.length,
        totalBrands: b.length,
      });
      // recent signups: merge influencers + brands
      const merged = [
        ...i.slice(0, 5).map((x) => ({ kind: "creator", name: x.display_name, photo: x.photo_url, at: x.created_at, status: x.status })),
        ...b.slice(0, 5).map((x) => ({ kind: "brand", name: x.company_name, photo: x.logo_url, at: x.created_at, status: x.status })),
      ].sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()).slice(0, 8);
      setRecent(merged);
      setLoading(false);
    })();
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow="ops"
        title="admin dashboard"
        description="Pipeline overview, approval queues and recent signups."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KpiCard label="pending creators" value={loading ? <Skeleton className="h-8 w-10" /> : stats.pendingInf} icon={Users} accent={stats.pendingInf > 0} hint="awaiting approval">
          <Sparkline data={[1, 2, 1, 3, 2, 4, stats.pendingInf || 1]} />
        </KpiCard>
        <KpiCard label="pending brands" value={loading ? <Skeleton className="h-8 w-10" /> : stats.pendingBrands} icon={Building2} accent={stats.pendingBrands > 0} hint="awaiting approval">
          <Sparkline data={[0, 1, 2, 1, 3, 2, stats.pendingBrands || 1]} />
        </KpiCard>
        <KpiCard label="briefs in review" value={loading ? <Skeleton className="h-8 w-10" /> : stats.briefsInReview} icon={Inbox} hint="needs a proposal">
          <Sparkline data={[2, 3, 2, 4, 3, 5, stats.briefsInReview || 1]} />
        </KpiCard>
        <KpiCard label="proposals out" value={loading ? <Skeleton className="h-8 w-10" /> : stats.proposalsOut} icon={Send} hint="awaiting brand decision">
          <Sparkline data={[1, 2, 3, 2, 4, 3, stats.proposalsOut || 1]} />
        </KpiCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SectionCard title="approval queues" className="lg:col-span-1">
          <div className="flex flex-col gap-3">
            <button onClick={() => navigate("/connect/admin/influencers")} className="border border-foreground/10 rounded-lg p-4 text-left hover:border-primary/40 transition-colors">
              <div className="text-[11px] font-mono uppercase tracking-spaced text-foreground/50">creators</div>
              <div className="font-display text-2xl mt-1">{stats.pendingInf ?? 0} pending</div>
              <div className="text-xs text-primary mt-1">review queue →</div>
            </button>
            <button onClick={() => navigate("/connect/admin/brands")} className="border border-foreground/10 rounded-lg p-4 text-left hover:border-primary/40 transition-colors">
              <div className="text-[11px] font-mono uppercase tracking-spaced text-foreground/50">brands</div>
              <div className="font-display text-2xl mt-1">{stats.pendingBrands ?? 0} pending</div>
              <div className="text-xs text-primary mt-1">review queue →</div>
            </button>
            <button onClick={() => navigate("/connect/admin/proposals")} className="border border-foreground/10 rounded-lg p-4 text-left hover:border-primary/40 transition-colors">
              <div className="text-[11px] font-mono uppercase tracking-spaced text-foreground/50">briefs</div>
              <div className="font-display text-2xl mt-1">{stats.briefsInReview ?? 0} need proposal</div>
              <div className="text-xs text-primary mt-1">build a proposal →</div>
            </button>
          </div>
        </SectionCard>

        <SectionCard title="plan distribution" className="lg:col-span-1">
          {(() => {
            const tiers = ["starter", "growth", "pro", "elite"];
            const total = Object.values(stats.tierMix ?? {}).reduce((a: number, c: any) => a + c, 0) as number;
            return (
              <div className="flex flex-col gap-3">
                {tiers.map((t) => {
                  const v = (stats.tierMix?.[t] ?? 0) as number;
                  const pct = total ? (v / total) * 100 : 0;
                  return (
                    <div key={t}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="capitalize text-foreground/70">{t}</span>
                        <span className="font-mono text-foreground/50">{v}</span>
                      </div>
                      <div className="h-2 rounded-full bg-foreground/5 overflow-hidden">
                        <div className="h-full bg-gradient-pink" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </SectionCard>

        <SectionCard title="recent signups" className="lg:col-span-1">
          {recent.length === 0 ? (
            <div className="text-sm text-foreground/50">No signups yet.</div>
          ) : (
            <div className="flex flex-col gap-2">
              {recent.map((r, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-foreground/5 last:border-0">
                  <div className="w-8 h-8 rounded-full bg-foreground/10 overflow-hidden shrink-0">
                    {r.photo && <img src={r.photo} className="w-full h-full object-cover" alt="" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm truncate">{r.name ?? "(no name)"}</div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/40">{r.kind} · {formatDistanceToNow(new Date(r.at), { addSuffix: true })}</div>
                  </div>
                  <StatusPill status={r.status} />
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </div>
    </div>
  );
};

// ───────── Influencers ─────────
const Influencers = () => {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<any | null>(null);
  const [notes, setNotes] = useState<any[]>([]);
  const [newNote, setNewNote] = useState("");

  const load = () => {
    supabase.from("influencer_profiles").select("*").order("created_at", { ascending: false })
      .then(({ data }) => { setList(data ?? []); setLoading(false); });
  };
  useEffect(load, []);

  const open = async (p: any) => {
    setSelected(p);
    const { data } = await supabase.from("admin_notes").select("*").eq("target_user_id", p.user_id).order("created_at", { ascending: false });
    setNotes(data ?? []);
  };

  const setStatus = async (p: any, status: string) => {
    const { error } = await supabase.from("influencer_profiles").update({ status: status as any }).eq("id", p.id);
    if (error) return toast.error(error.message);
    await notify(p.user_id, `Profile ${status}`, `Your influencer profile has been ${status}.`);
    toast.success(`Marked ${status}`);
    load(); if (selected) open({ ...p, status });
  };

  const addNote = async () => {
    if (!selected || !newNote.trim()) return;
    const { data: u } = await supabase.auth.getUser();
    const { error } = await supabase.from("admin_notes").insert({
      target_user_id: selected.user_id, target_type: "influencer", note: newNote, created_by: u.user?.id,
    });
    if (error) return toast.error(error.message);
    setNewNote(""); open(selected);
  };

  const filtered = useMemo(() => list.filter((l) => {
    if (filter !== "all" && l.status !== filter) return false;
    if (q && !`${l.display_name} ${l.location} ${(l.niches ?? []).join(" ")}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  }), [list, filter, q]);

  return (
    <div>
      <PageHeader eyebrow="roster" title="influencers" description={`${list.length} total · ${list.filter((l) => l.status === "pending").length} pending review`} />

      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, location, niche…"
            className="w-full h-10 pl-10 pr-3 rounded-md bg-background border border-foreground/15 text-sm" />
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="h-10 px-3 rounded-md bg-background border border-foreground/15 text-sm">
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-24" />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Users} title="no creators match" />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {filtered.map((p) => (
            <div key={p.id} className="border border-foreground/10 rounded-xl p-4 bg-card/40 flex gap-3 hover:border-foreground/20 transition-colors">
              <div className="w-14 h-14 rounded-full bg-foreground/10 overflow-hidden shrink-0">
                {p.photo_url && <img src={p.photo_url} className="w-full h-full object-cover" alt="" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-medium truncate">{p.display_name || "(no name)"}</div>
                  <StatusPill status={p.status} />
                </div>
                <div className="text-xs text-foreground/50 truncate">{p.location} · {p.follower_range} · ER {p.engagement_rate ?? "—"}%</div>
                <div className="text-xs text-foreground/60 mt-1 truncate">{(p.niches ?? []).join(", ")}</div>
                <div className="flex gap-2 mt-2.5">
                  <Button onClick={() => open(p)} size="sm" variant="outline" className="h-7 px-3 text-xs lowercase">view</Button>
                  {p.status !== "approved" && (
                    <Button onClick={() => setStatus(p, "approved")} size="sm" className="h-7 px-3 text-xs lowercase gap-1">
                      <Check className="w-3 h-3" /> approve
                    </Button>
                  )}
                  {p.status !== "rejected" && (
                    <Button onClick={() => setStatus(p, "rejected")} size="sm" variant="outline" className="h-7 px-3 text-xs lowercase gap-1 text-red-500 border-red-500/30">
                      <X className="w-3 h-3" /> reject
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
          {selected && (
            <>
              <SheetHeader className="mb-5">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-foreground/10 overflow-hidden">
                    {selected.photo_url && <img src={selected.photo_url} alt="" className="w-full h-full object-cover" />}
                  </div>
                  <div>
                    <SheetTitle className="font-display text-2xl text-left">{selected.display_name}</SheetTitle>
                    <div className="text-sm text-foreground/60">{selected.location} · {selected.age_group}</div>
                    <div className="mt-1.5"><StatusPill status={selected.status} /></div>
                  </div>
                </div>
              </SheetHeader>

              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="bg-transparent border-b border-foreground/10 rounded-none w-full justify-start h-auto p-0 gap-2">
                  <TabsTrigger value="overview" className="lowercase rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-3 py-2 text-sm">overview</TabsTrigger>
                  <TabsTrigger value="socials" className="lowercase rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-3 py-2 text-sm">socials</TabsTrigger>
                  <TabsTrigger value="notes" className="lowercase rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-3 py-2 text-sm">internal notes</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="mt-5">
                  <div className="text-sm text-foreground/80 whitespace-pre-wrap">{selected.bio || "—"}</div>
                  <div className="mt-4">
                    <div className="text-[10px] font-mono uppercase tracking-spaced text-foreground/40 mb-1">niches</div>
                    <div className="flex flex-wrap gap-1.5">
                      {(selected.niches ?? []).map((n: string) => (
                        <span key={n} className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-foreground/5">{n}</span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="text-[10px] font-mono uppercase tracking-spaced text-foreground/40 mb-1">collab preferences</div>
                    <div className="text-sm">{selected.collaboration_preferences || "—"}</div>
                  </div>
                </TabsContent>
                <TabsContent value="socials" className="mt-5">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {[
                      ["IG", selected.instagram_handle],
                      ["TT", selected.tiktok_handle],
                      ["YT", selected.youtube_handle],
                      ["X", selected.x_handle],
                    ].map(([l, v]) => (
                      <div key={l as string} className="border border-foreground/10 rounded-md p-3">
                        <div className="text-[10px] font-mono uppercase text-foreground/40">{l}</div>
                        <div>{v ? `@${v}` : "—"}</div>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
                    <div className="border border-foreground/10 rounded-md p-3">
                      <div className="text-[10px] font-mono uppercase text-foreground/40">followers</div>
                      <div>{selected.follower_range || "—"}</div>
                    </div>
                    <div className="border border-foreground/10 rounded-md p-3">
                      <div className="text-[10px] font-mono uppercase text-foreground/40">engagement</div>
                      <div>{selected.engagement_rate ? `${selected.engagement_rate}%` : "—"}</div>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="notes" className="mt-5">
                  <div className="flex gap-2 mb-3">
                    <input value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder="Add a private note…"
                      className="flex-1 px-3 py-2 rounded-md bg-background border border-foreground/15 text-sm" />
                    <Button onClick={addNote} size="sm" className="lowercase">add</Button>
                  </div>
                  <div className="flex flex-col gap-2">
                    {notes.length === 0 && <div className="text-sm text-foreground/50">No notes yet.</div>}
                    {notes.map((n) => (
                      <div key={n.id} className="text-sm border border-foreground/10 rounded-md p-3">
                        <div>{n.note}</div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/40 mt-1">{new Date(n.created_at).toLocaleString()}</div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>

              <div className="mt-6 pt-5 border-t border-foreground/10 flex gap-2">
                <Button onClick={() => setStatus(selected, "approved")} className="lowercase rounded-full gap-1 flex-1">
                  <Check className="w-4 h-4" /> approve
                </Button>
                <Button onClick={() => setStatus(selected, "rejected")} variant="outline" className="lowercase rounded-full gap-1 flex-1 text-red-500 border-red-500/30">
                  <X className="w-4 h-4" /> reject
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
};

// ───────── Brands ─────────
const Brands = () => {
  const [list, setList] = useState<any[]>([]);
  const [q, setQ] = useState("");
  const load = () => {
    supabase.from("brand_profiles").select("*").order("created_at", { ascending: false })
      .then(({ data }) => setList(data ?? []));
  };
  useEffect(load, []);

  const setStatus = async (p: any, status: string) => {
    const { error } = await supabase.from("brand_profiles").update({ status: status as any }).eq("id", p.id);
    if (error) return toast.error(error.message);
    await notify(p.user_id, `Profile ${status}`, `Your brand profile has been ${status}.`);
    load();
  };

  const filtered = list.filter((b) => !q || `${b.company_name} ${b.industry}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <PageHeader eyebrow="roster" title="brands" description={`${list.length} total · ${list.filter((l) => l.status === "pending").length} pending review`} />
      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
        <input placeholder="Search brands…" value={q} onChange={(e) => setQ(e.target.value)}
          className="w-full h-10 pl-10 pr-3 rounded-md bg-background border border-foreground/15 text-sm" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {filtered.map((b) => (
          <div key={b.id} className="border border-foreground/10 rounded-xl p-4 bg-card/40 flex gap-3">
            <div className="w-14 h-14 rounded-lg bg-foreground/10 overflow-hidden shrink-0">
              {b.logo_url && <img src={b.logo_url} className="w-full h-full object-cover" alt="" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="font-medium truncate">{b.company_name || "(no name)"}</div>
                <StatusPill status={b.status} />
              </div>
              <div className="text-xs text-foreground/50">{b.industry} · <span className="capitalize">{b.subscription_tier}</span></div>
              <div className="text-xs text-foreground/60 mt-1">budget: {b.budget_range || "—"}</div>
              <div className="flex gap-2 mt-2.5">
                {b.status !== "approved" && (
                  <Button onClick={() => setStatus(b, "approved")} size="sm" className="h-7 px-3 text-xs lowercase gap-1">
                    <Check className="w-3 h-3" /> approve
                  </Button>
                )}
                {b.status !== "rejected" && (
                  <Button onClick={() => setStatus(b, "rejected")} size="sm" variant="outline" className="h-7 px-3 text-xs lowercase gap-1 text-red-500 border-red-500/30">
                    <X className="w-3 h-3" /> reject
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-foreground/50">No brands.</div>}
      </div>
    </div>
  );
};

// ───────── Proposals builder ─────────
const Proposals = () => {
  const [briefs, setBriefs] = useState<any[]>([]);
  const [influencers, setInfluencers] = useState<any[]>([]);
  const [selectedBrief, setSelectedBrief] = useState<any>(null);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [existing, setExisting] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const load = () => {
    supabase.from("campaign_briefs").select("*, brand_profiles!inner(company_name, logo_url)").order("created_at", { ascending: false }).then(({ data }) => setBriefs(data ?? []));
    supabase.from("influencer_profiles").select("*").eq("status", "approved").then(({ data }) => setInfluencers(data ?? []));
    supabase.from("proposals").select("*, proposal_influencers(*)").order("created_at", { ascending: false }).then(({ data }) => setExisting(data ?? []));
  };
  useEffect(load, []);

  const send = async () => {
    if (!selectedBrief || !title || picked.length === 0) return toast.error("Select brief, set title, pick at least one creator");
    const { data: u } = await supabase.auth.getUser();
    const { data: prop, error } = await supabase.from("proposals").insert({
      brief_id: selectedBrief.id, brand_user_id: selectedBrief.brand_user_id,
      title, notes, status: "sent", created_by: u.user?.id,
    }).select().single();
    if (error || !prop) return toast.error(error?.message ?? "Failed");
    const links = picked.map((uid) => ({ proposal_id: prop.id, influencer_user_id: uid }));
    await supabase.from("proposal_influencers").insert(links);
    await supabase.from("campaign_briefs").update({ status: "proposal_sent" }).eq("id", selectedBrief.id);
    await notify(selectedBrief.brand_user_id, "New proposal received", `"${title}" — review in your proposals tab.`);
    for (const uid of picked) await notify(uid, "You were matched to a campaign", `You're included in proposal "${title}".`);
    toast.success("Proposal sent");
    setSelectedBrief(null); setTitle(""); setNotes(""); setPicked([]); load();
  };

  const filteredInfluencers = influencers.filter((i) =>
    !search || `${i.display_name} ${i.location} ${(i.niches ?? []).join(" ")}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        eyebrow="curation"
        title="proposals"
        description="Pair a brand brief with curated creators and send the package."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-10">
        {/* Left: brief + composer */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <SectionCard title="step 1 · select a brief">
            <select value={selectedBrief?.id ?? ""} onChange={(e) => setSelectedBrief(briefs.find((b) => b.id === e.target.value))}
              className="w-full px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm">
              <option value="">— choose a brief —</option>
              {briefs.map((b) => <option key={b.id} value={b.id}>{b.title} · {b.brand_profiles?.company_name ?? "?"} ({b.status})</option>)}
            </select>
            {selectedBrief && (
              <div className="mt-3 border border-foreground/10 rounded-lg p-3 text-sm">
                <div className="font-medium">{selectedBrief.title}</div>
                {selectedBrief.description && <div className="text-foreground/60 mt-1 line-clamp-3">{selectedBrief.description}</div>}
                <div className="mt-2 text-xs text-foreground/50">Budget: {selectedBrief.budget ?? "—"} · Tier: {selectedBrief.preferred_tier ?? "any"}</div>
              </div>
            )}
          </SectionCard>

          <SectionCard title="step 2 · compose pitch">
            <div className="flex flex-col gap-3">
              <input placeholder="Proposal title" value={title} onChange={(e) => setTitle(e.target.value)}
                className="px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm" />
              <textarea placeholder="Pitch notes for the brand…" value={notes} onChange={(e) => setNotes(e.target.value)} rows={5}
                className="px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm" />
            </div>
          </SectionCard>

          <SectionCard title={`step 3 · curated (${picked.length})`}>
            {picked.length === 0 ? (
              <div className="text-sm text-foreground/50">Pick creators on the right →</div>
            ) : (
              <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
                {picked.map((uid) => {
                  const i = influencers.find((x) => x.user_id === uid);
                  if (!i) return null;
                  return (
                    <div key={uid} className="flex items-center gap-2 border border-foreground/10 rounded-md p-2 text-sm">
                      <div className="w-7 h-7 rounded-full bg-foreground/10 overflow-hidden">
                        {i.photo_url && <img src={i.photo_url} className="w-full h-full object-cover" alt="" />}
                      </div>
                      <div className="flex-1 truncate">{i.display_name}</div>
                      <button onClick={() => setPicked(picked.filter((x) => x !== uid))} className="text-foreground/40 hover:text-red-500">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
            <Button onClick={send} className="w-full mt-4 lowercase rounded-full gap-2" disabled={!selectedBrief || !title || picked.length === 0}>
              <Send className="w-4 h-4" /> send proposal to brand
            </Button>
          </SectionCard>
        </div>

        {/* Right: creator pool */}
        <div className="lg:col-span-3">
          <SectionCard title="creator pool" padded={false}>
            <div className="p-4 border-b border-foreground/10">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                <input placeholder="Filter by name, niche, location…" value={search} onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-10 pl-10 pr-3 rounded-md bg-background border border-foreground/15 text-sm" />
              </div>
            </div>
            <div className="max-h-[600px] overflow-y-auto p-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {filteredInfluencers.map((i) => {
                const checked = picked.includes(i.user_id);
                return (
                  <button key={i.id} type="button" onClick={() => setPicked(checked ? picked.filter((x) => x !== i.user_id) : [...picked, i.user_id])}
                    className={`border rounded-lg p-3 flex gap-3 text-left transition-colors ${checked ? "border-primary bg-primary/5" : "border-foreground/10 hover:border-foreground/20"}`}>
                    <div className="w-10 h-10 rounded-full bg-foreground/10 overflow-hidden shrink-0">
                      {i.photo_url && <img src={i.photo_url} className="w-full h-full object-cover" alt="" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{i.display_name}</div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/40">{i.follower_range ?? "—"} · ER {i.engagement_rate ?? "—"}%</div>
                      <div className="text-xs text-foreground/60 mt-0.5 truncate">{(i.niches ?? []).slice(0, 3).join(", ")}</div>
                    </div>
                    {checked && <Check className="w-4 h-4 text-primary shrink-0" />}
                  </button>
                );
              })}
              {filteredInfluencers.length === 0 && <div className="text-sm text-foreground/50 col-span-full p-6 text-center">No approved creators match.</div>}
            </div>
          </SectionCard>
        </div>
      </div>

      <div>
        <div className="text-[11px] font-mono uppercase tracking-spaced text-foreground/50 mb-3">existing proposals</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {existing.map((p) => (
            <div key={p.id} className="border border-foreground/10 rounded-lg p-4 bg-card/40 flex justify-between items-center">
              <div className="min-w-0">
                <div className="font-medium truncate">{p.title}</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/40">{p.proposal_influencers?.length ?? 0} creators · {formatDistanceToNow(new Date(p.created_at), { addSuffix: true })}</div>
              </div>
              <StatusPill status={p.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ───────── Kanban (dnd-kit) ─────────
const COLS = ["planning", "outreach", "active", "wrap_up", "complete"] as const;
type Col = typeof COLS[number];

const KanbanCard = ({ item }: { item: any }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: item.id });
  const style = transform ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`, opacity: isDragging ? 0.5 : 1 } : undefined;
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}
      className="border border-foreground/10 rounded-lg p-3 bg-background text-sm cursor-grab active:cursor-grabbing hover:border-primary/40 transition-colors">
      <div className="font-medium line-clamp-2">{item.title}</div>
      <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/40 mt-2">
        {formatDistanceToNow(new Date(item.created_at), { addSuffix: true })}
      </div>
    </div>
  );
};

const KanbanColumn = ({ col, items }: { col: Col; items: any[] }) => {
  const { setNodeRef, isOver } = useDroppable({ id: col });
  return (
    <div ref={setNodeRef}
      className={`border rounded-xl p-3 min-h-[300px] flex flex-col gap-2 transition-colors ${isOver ? "border-primary bg-primary/5" : "border-foreground/10 bg-card/40"}`}>
      <div className="flex items-center justify-between mb-1">
        <div className="text-[10px] font-mono uppercase tracking-spaced text-foreground/50">{col.replace(/_/g, " ")}</div>
        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-foreground/5 text-foreground/60">{items.length}</span>
      </div>
      {items.map((i) => <KanbanCard key={i.id} item={i} />)}
    </div>
  );
};

const Kanban = () => {
  const [items, setItems] = useState<any[]>([]);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));
  const load = () => supabase.from("campaigns").select("*").order("created_at", { ascending: false }).then(({ data }) => setItems(data ?? []));
  useEffect(() => { load(); }, []);

  const onDragEnd = async (e: DragEndEvent) => {
    if (!e.over) return;
    const id = e.active.id as string;
    const col = e.over.id as Col;
    setItems((prev) => prev.map((i) => i.id === id ? { ...i, kanban_status: col } : i));
    await supabase.from("campaigns").update({ kanban_status: col as any }).eq("id", id);
  };

  return (
    <div>
      <PageHeader eyebrow="pipeline" title="campaign board" description="Drag cards across stages to update status." />
      {items.length === 0 ? (
        <EmptyState icon={KanbanIcon} title="no campaigns yet" description="Campaigns appear here when proposals are approved by a brand." />
      ) : (
        <DndContext sensors={sensors} onDragEnd={onDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {COLS.map((c) => <KanbanColumn key={c} col={c} items={items.filter((i) => i.kanban_status === c)} />)}
          </div>
        </DndContext>
      )}
    </div>
  );
};

const NotificationsPage = () => {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    supabase.from("notifications").select("*").order("created_at", { ascending: false }).limit(100)
      .then(({ data }) => setItems(data ?? []));
  }, []);
  return (
    <div>
      <PageHeader eyebrow="inbox" title="all notifications" />
      <div className="flex flex-col gap-2">
        {items.map((n) => (
          <div key={n.id} className="border border-foreground/10 rounded-lg p-4 bg-card/40">
            <div className="flex items-start justify-between gap-3">
              <div className="font-medium text-sm">{n.title}</div>
              <Badge variant="outline" className="text-[10px] font-mono uppercase">{formatDistanceToNow(new Date(n.created_at), { addSuffix: true })}</Badge>
            </div>
            {n.message && <div className="text-sm text-foreground/60 mt-1">{n.message}</div>}
          </div>
        ))}
      </div>
    </div>
  );
};

import Payouts from "./admin/Payouts";
import Audit from "./admin/Audit";
import { DollarSign, ShieldCheck } from "lucide-react";

const NAV: PortalNavItem[] = [
  { to: "/connect/admin", label: "dashboard", icon: LayoutDashboard, group: "overview", end: true },
  { to: "/connect/admin/influencers", label: "creators", icon: Users, group: "roster" },
  { to: "/connect/admin/brands", label: "brands", icon: Building2, group: "roster" },
  { to: "/connect/admin/proposals", label: "proposals", icon: Inbox, group: "curation" },
  { to: "/connect/admin/kanban", label: "campaign board", icon: KanbanIcon, group: "pipeline" },
  { to: "/connect/admin/payouts", label: "payouts", icon: DollarSign, group: "finance" },
  { to: "/connect/admin/audit", label: "audit log", icon: ShieldCheck, group: "ops" },
  { to: "/connect/admin/notifications", label: "notifications", icon: Bell, group: "inbox" },
];

const AdminPortal = () => (
  <PortalShell brandLabel="admin" nav={NAV}>
    <Routes>
      <Route index element={<Dashboard />} />
      <Route path="influencers" element={<Influencers />} />
      <Route path="brands" element={<Brands />} />
      <Route path="proposals" element={<Proposals />} />
      <Route path="kanban" element={<Kanban />} />
      <Route path="payouts" element={<Payouts />} />
      <Route path="audit" element={<Audit />} />
      <Route path="notifications" element={<NotificationsPage />} />
      <Route path="*" element={<Navigate to="/connect/admin" replace />} />
    </Routes>
  </PortalShell>
);
export default AdminPortal;
