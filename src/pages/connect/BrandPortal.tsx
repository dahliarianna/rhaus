import { useEffect, useMemo, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/ConnectAuth";
import { PortalShell, PortalNavItem } from "@/components/connect/PortalShell";
import { PageHeader } from "@/components/connect/PageHeader";
import { KpiCard } from "@/components/connect/KpiCard";
import { SectionCard } from "@/components/connect/SectionCard";
import { EmptyState } from "@/components/connect/EmptyState";
import { StatusPill } from "@/components/connect/StatusPill";
import { toast } from "sonner";
import {
  LayoutDashboard,
  Building2,
  FileText,
  Inbox,
  Users,
  CreditCard,
  Bell,
  Check,
  X,
  Plus,
  Search,
  Filter,
  Briefcase,
  Send,
  Sparkles,
  Eye,
  TrendingUp,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatDistanceToNow } from "date-fns";

const TIERS = [
  { id: "starter", name: "Starter", price: "Free", features: ["1 brief/month", "1 proposal package", "Standard review time"] },
  { id: "growth", name: "Growth", price: "$97/mo", features: ["3 briefs/month", "3 proposal packages", "48hr review"] },
  { id: "pro", name: "Pro", price: "$297/mo", features: ["Unlimited briefs", "5 proposals per brief", "24hr review", "Dedicated contact", "Campaign recaps"], popular: true },
  { id: "elite", name: "Elite", price: "From $997/mo", features: ["Full agency involvement", "Dedicated team", "Strategy calls", "Full campaign management", "Content review", "Custom packages"] },
];

const BRIEF_STAGES = ["received", "in_review", "proposal_sent", "in_progress", "complete"];

// ───────── Dashboard ─────────
const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [briefs, setBriefs] = useState<any[]>([]);
  const [proposals, setProposals] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [{ data: b }, { data: pr }, { data: p }] = await Promise.all([
        supabase.from("campaign_briefs").select("*").eq("brand_user_id", user.id),
        supabase.from("proposals").select("*").eq("brand_user_id", user.id).neq("status", "draft"),
        supabase.from("brand_profiles").select("*").eq("user_id", user.id).maybeSingle(),
      ]);
      setBriefs(b ?? []); setProposals(pr ?? []); setProfile(p); setLoading(false);
    })();
  }, [user]);

  const openBriefs = briefs.filter((b) => ["received", "in_review"].includes(b.status)).length;
  const awaitingReview = proposals.filter((p) => p.status === "sent").length;
  const activeCampaigns = proposals.filter((p) => p.status === "approved").length;

  return (
    <div>
      <PageHeader
        eyebrow="brand workspace"
        title={`hey, ${profile?.company_name ?? "team"}`}
        description="Submit briefs, review curated influencer packages, and track campaigns end to end."
        actions={
          <Button onClick={() => navigate("/connect/brand/briefs")} className="lowercase rounded-full gap-2">
            <Plus className="w-4 h-4" /> new brief
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KpiCard label="open briefs" value={loading ? <Skeleton className="h-8 w-10" /> : openBriefs} icon={FileText} accent={openBriefs > 0} hint="in review or just received" />
        <KpiCard label="awaiting your review" value={loading ? <Skeleton className="h-8 w-10" /> : awaitingReview} icon={Inbox} accent={awaitingReview > 0} hint="curated proposals to approve" />
        <KpiCard label="active campaigns" value={loading ? <Skeleton className="h-8 w-10" /> : activeCampaigns} icon={Briefcase} hint="approved & in progress" />
        <KpiCard label="current plan" value={<span className="capitalize">{profile?.subscription_tier ?? "starter"}</span>} icon={CreditCard} hint="manage in billing" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SectionCard title="campaign funnel" className="lg:col-span-2">
          {(() => {
            const stages = [
              { l: "briefs submitted", v: briefs.length },
              { l: "proposals received", v: proposals.length },
              { l: "approved", v: proposals.filter((p) => p.status === "approved").length },
            ];
            const max = Math.max(1, ...stages.map((s) => s.v));
            return (
              <div className="flex flex-col gap-3">
                {stages.map((s) => (
                  <div key={s.l}>
                    <div className="flex justify-between text-xs text-foreground/60 mb-1.5">
                      <span className="lowercase">{s.l}</span>
                      <span className="font-mono">{s.v}</span>
                    </div>
                    <div className="h-2 rounded-full bg-foreground/5 overflow-hidden">
                      <div className="h-full bg-gradient-pink" style={{ width: `${(s.v / max) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </SectionCard>

        <SectionCard title="latest proposals">
          {proposals.length === 0 ? (
            <div className="text-sm text-foreground/50">No proposals yet — submit a brief to get started.</div>
          ) : (
            <div className="flex flex-col gap-3">
              {proposals.slice(0, 4).map((p) => (
                <div key={p.id} className="border border-foreground/10 rounded-lg p-3 flex items-center justify-between">
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{p.title}</div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/40 mt-0.5">
                      {formatDistanceToNow(new Date(p.created_at), { addSuffix: true })}
                    </div>
                  </div>
                  <StatusPill status={p.status} />
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </div>
    </div>
  );
};

// ───────── Company Profile ─────────
const BrandProfile = () => {
  const { user } = useAuth();
  const [p, setP] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    supabase.from("brand_profiles").select("*").eq("user_id", user.id).maybeSingle().then(({ data }) => {
      setP(data ?? { user_id: user.id, subscription_tier: "starter" });
      setLoading(false);
    });
  }, [user]);

  const save = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from("brand_profiles").upsert({ ...p, user_id: user.id }, { onConflict: "user_id" });
    setSaving(false);
    if (error) toast.error(error.message); else toast.success("Saved — pending admin review");
  };

  const uploadLogo = async (file: File) => {
    if (!user) return;
    const path = `${user.id}/logo-${Date.now()}.${file.name.split(".").pop()}`;
    const { error } = await supabase.storage.from("avatars").upload(path, file, { upsert: true });
    if (error) return toast.error(error.message);
    const { data } = supabase.storage.from("avatars").getPublicUrl(path);
    setP({ ...p, logo_url: data.publicUrl });
  };

  if (loading) return <Skeleton className="h-96" />;

  const field = (k: string, label: string) => (
    <div>
      <label className="text-[11px] font-mono uppercase tracking-wider text-foreground/50">{label}</label>
      <input value={p[k] ?? ""} onChange={(e) => setP({ ...p, [k]: e.target.value })}
        className="w-full mt-1.5 px-3 py-2.5 rounded-md bg-background border border-foreground/15 outline-none focus:border-primary text-sm" />
    </div>
  );

  return (
    <div>
      <PageHeader
        eyebrow="settings"
        title="company profile"
        actions={
          <>
            <StatusPill status={p.status ?? "pending"} />
            <Button onClick={save} disabled={saving} className="lowercase rounded-full">
              {saving ? "saving…" : "save"}
            </Button>
          </>
        }
      />
      <div className="flex flex-col gap-6">
        <SectionCard title="brand identity">
          <div className="flex items-start gap-5">
            <label className="cursor-pointer group">
              <div className="w-20 h-20 rounded-lg bg-foreground/5 border border-foreground/10 overflow-hidden">
                {p.logo_url && <img src={p.logo_url} className="w-full h-full object-cover" alt="logo" />}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-primary mt-2 text-center">upload</div>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && uploadLogo(e.target.files[0])} />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              {field("company_name", "company name")}
              {field("industry", "industry")}
              {field("website", "website")}
              {field("budget_range", "budget range")}
            </div>
          </div>
        </SectionCard>
        <SectionCard title="campaign preferences">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-[11px] font-mono uppercase tracking-wider text-foreground/50">preferred influencer tier</label>
              <select value={p.preferred_tier ?? ""} onChange={(e) => setP({ ...p, preferred_tier: e.target.value || null })}
                className="w-full mt-1.5 px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm">
                <option value="">—</option>
                <option value="nano">Nano (&lt;10K)</option>
                <option value="micro">Micro (10K–100K)</option>
                <option value="macro">Macro (100K–1M)</option>
                <option value="mega">Mega (1M+)</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-mono uppercase tracking-wider text-foreground/50">campaign goals</label>
              <textarea value={p.campaign_goals ?? ""} onChange={(e) => setP({ ...p, campaign_goals: e.target.value })} rows={4}
                className="w-full mt-1.5 px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm" />
            </div>
            <div>
              <label className="text-[11px] font-mono uppercase tracking-wider text-foreground/50">target audience</label>
              <textarea value={p.target_audience ?? ""} onChange={(e) => setP({ ...p, target_audience: e.target.value })} rows={4}
                className="w-full mt-1.5 px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm" />
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
};

// ───────── Briefs ─────────
const Briefs = () => {
  const { user } = useAuth();
  const [briefs, setBriefs] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<any>({ title: "", description: "", goals: "", budget: "", target_audience: "", preferred_tier: null });

  const load = () => {
    if (!user) return;
    supabase.from("campaign_briefs").select("*").eq("brand_user_id", user.id).order("created_at", { ascending: false })
      .then(({ data }) => setBriefs(data ?? []));
  };
  useEffect(load, [user]);

  const submit = async () => {
    if (!user || !form.title) return toast.error("Title required");
    const { error } = await supabase.from("campaign_briefs").insert({ ...form, brand_user_id: user.id, preferred_tier: form.preferred_tier || null });
    if (error) return toast.error(error.message);
    toast.success("Brief submitted");
    setOpen(false);
    setForm({ title: "", description: "", goals: "", budget: "", target_audience: "", preferred_tier: null });
    load();
  };

  return (
    <div>
      <PageHeader
        eyebrow="campaigns"
        title="campaign briefs"
        description="Tell us what you need and the agency will return a curated influencer package."
        actions={
          <Button onClick={() => setOpen(true)} className="lowercase rounded-full gap-2">
            <Plus className="w-4 h-4" /> new brief
          </Button>
        }
      />

      {briefs.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="no briefs yet"
          description="Submit your first brief and the agency will curate matching influencers within 24–72 hours."
          action={<Button onClick={() => setOpen(true)} className="lowercase rounded-full gap-2"><Plus className="w-4 h-4" /> new brief</Button>}
        />
      ) : (
        <div className="flex flex-col gap-4">
          {briefs.map((b) => {
            const idx = BRIEF_STAGES.indexOf(b.status);
            return (
              <div key={b.id} className="border border-foreground/10 rounded-xl p-6 bg-card/40">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <div className="font-display text-xl">{b.title}</div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/40 mt-1">
                      submitted {formatDistanceToNow(new Date(b.created_at), { addSuffix: true })}
                    </div>
                  </div>
                  <StatusPill status={b.status} />
                </div>
                {b.description && <div className="text-sm text-foreground/60 mb-4 line-clamp-2">{b.description}</div>}

                {/* Stepper */}
                <div className="mt-4">
                  <div className="flex items-center gap-1">
                    {BRIEF_STAGES.map((s, i) => (
                      <div key={s} className="flex-1 flex items-center gap-1">
                        <div className={`flex-1 h-1.5 rounded-full ${i <= idx ? "bg-primary" : "bg-foreground/10"}`} />
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 grid grid-cols-5 text-[9px] font-mono uppercase tracking-wider text-foreground/40">
                    {BRIEF_STAGES.map((s, i) => (
                      <div key={s} className={i <= idx ? "text-foreground/70" : ""}>{s.replace(/_/g, " ")}</div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader><DialogTitle className="font-display text-2xl lowercase">new campaign brief</DialogTitle></DialogHeader>
          <div className="flex flex-col gap-3">
            <input placeholder="Brief title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm" />
            <textarea placeholder="Describe the campaign…" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm" />
            <textarea placeholder="Goals & KPIs" rows={2} value={form.goals} onChange={(e) => setForm({ ...form, goals: e.target.value })}
              className="px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="Budget" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm" />
              <select value={form.preferred_tier ?? ""} onChange={(e) => setForm({ ...form, preferred_tier: e.target.value || null })}
                className="px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm">
                <option value="">Preferred tier (any)</option>
                <option value="nano">Nano</option><option value="micro">Micro</option>
                <option value="macro">Macro</option><option value="mega">Mega</option>
              </select>
            </div>
            <textarea placeholder="Target audience" rows={2} value={form.target_audience} onChange={(e) => setForm({ ...form, target_audience: e.target.value })}
              className="px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm" />
            <Button onClick={submit} className="lowercase rounded-full gap-2 mt-2">
              <Send className="w-4 h-4" /> submit brief
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// ───────── Proposals ─────────
const Proposals = () => {
  const { user } = useAuth();
  const [proposals, setProposals] = useState<any[]>([]);
  const [revealed, setRevealed] = useState<Record<string, any[]>>({});

  const load = () => {
    if (!user) return;
    supabase.from("proposals")
      .select("*, proposal_influencers(influencer_user_id)")
      .eq("brand_user_id", user.id).neq("status", "draft")
      .order("created_at", { ascending: false })
      .then(({ data }) => setProposals(data ?? []));
  };
  useEffect(load, [user]);

  const reveal = async (proposalId: string) => {
    const { data, error } = await supabase.rpc("get_proposal_influencers", { _proposal_id: proposalId });
    if (error) return toast.error(error.message);
    setRevealed((r) => ({ ...r, [proposalId]: data ?? [] }));
  };

  const respond = async (id: string, status: "approved" | "declined") => {
    const { error } = await supabase.from("proposals").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Proposal ${status}`);
    load();
  };

  return (
    <div>
      <PageHeader eyebrow="curation" title="proposals" description="Curated influencer packages from your agency contact." />
      {proposals.length === 0 ? (
        <EmptyState icon={Inbox} title="no proposals yet" description="Once you submit a brief, the agency will deliver a curated package here for review." />
      ) : (
        <div className="flex flex-col gap-4">
          {proposals.map((p) => {
            const cards = revealed[p.id];
            const count = p.proposal_influencers?.length ?? 0;
            return (
              <div key={p.id} className="border border-foreground/10 rounded-xl p-6 bg-card/40">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-2xl">{p.title}</div>
                    {p.notes && <div className="text-sm text-foreground/60 mt-2 whitespace-pre-wrap">{p.notes}</div>}
                    <div className="mt-3 flex items-center gap-3 text-xs text-foreground/50">
                      <span className="font-mono">{count} influencer{count === 1 ? "" : "s"} curated</span>
                      <span>•</span>
                      <span>{formatDistanceToNow(new Date(p.created_at), { addSuffix: true })}</span>
                    </div>
                  </div>
                  <StatusPill status={p.status} />
                </div>

                {!cards && count > 0 && (
                  <button onClick={() => reveal(p.id)} className="mt-4 inline-flex items-center gap-2 text-sm text-primary lowercase hover:underline">
                    <Eye className="w-4 h-4" /> reveal curated influencers
                  </button>
                )}

                {cards && (
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {cards.map((c: any) => (
                      <div key={c.user_id} className="border border-foreground/10 rounded-lg p-4 flex gap-3 bg-background/50">
                        <div className="w-14 h-14 rounded-full bg-foreground/10 overflow-hidden shrink-0">
                          {c.photo_url && <img src={c.photo_url} alt="" className="w-full h-full object-cover" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">{c.display_name}</div>
                          <div className="text-xs text-foreground/50 truncate">{c.location} · {c.follower_range}</div>
                          <div className="text-xs text-foreground/60 mt-1 truncate">{(c.niches ?? []).join(", ")}</div>
                          <div className="text-xs text-foreground/50 mt-1 flex gap-2 flex-wrap">
                            {c.instagram_handle && <span>IG @{c.instagram_handle}</span>}
                            {c.tiktok_handle && <span>TT @{c.tiktok_handle}</span>}
                            {c.youtube_handle && <span>YT @{c.youtube_handle}</span>}
                          </div>
                          {c.agency_pitch && (
                            <div className="text-xs text-foreground/70 mt-2 italic border-l-2 border-primary pl-2">
                              "{c.agency_pitch}"
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {p.status === "sent" && (
                  <div className="flex gap-2 mt-5 pt-5 border-t border-foreground/10">
                    <Button onClick={() => respond(p.id, "approved")} className="lowercase rounded-full gap-2">
                      <Check className="w-4 h-4" /> approve package
                    </Button>
                    <Button onClick={() => respond(p.id, "declined")} variant="outline" className="lowercase rounded-full gap-2">
                      <X className="w-4 h-4" /> decline
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ───────── Discover (teaser of approved influencers) ─────────
const Discover = () => {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [niche, setNiche] = useState("");
  const [tier, setTier] = useState("");

  useEffect(() => {
    supabase.from("influencer_profiles").select("display_name, location, follower_range, niches, engagement_rate, photo_url, availability, age_group")
      .eq("status", "approved")
      .then(({ data }) => { setList(data ?? []); setLoading(false); });
  }, []);

  const filtered = list.filter((p) => {
    if (q && !`${p.display_name} ${p.location}`.toLowerCase().includes(q.toLowerCase())) return false;
    if (niche && !(p.niches ?? []).includes(niche)) return false;
    if (tier && !(p.follower_range ?? "").includes(tier)) return false;
    return true;
  });

  return (
    <div>
      <PageHeader
        eyebrow="creators"
        title="discover"
        description="Browse the agency's roster — full contact details are revealed when matched to a proposal."
      />
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search creators…"
            className="w-full h-10 pl-10 pr-3 rounded-md bg-background border border-foreground/15 text-sm" />
        </div>
        <select value={niche} onChange={(e) => setNiche(e.target.value)} className="h-10 px-3 rounded-md bg-background border border-foreground/15 text-sm">
          <option value="">All niches</option>
          {["Lifestyle", "Beauty", "Tech", "Fitness", "Fashion", "Food", "Travel", "Gaming", "Finance", "Parenting"].map((n) => <option key={n}>{n}</option>)}
        </select>
        <select value={tier} onChange={(e) => setTier(e.target.value)} className="h-10 px-3 rounded-md bg-background border border-foreground/15 text-sm">
          <option value="">All tiers</option>
          <option value="Nano">Nano</option><option value="Micro">Micro</option>
          <option value="Macro">Macro</option><option value="Mega">Mega</option>
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => <Skeleton key={i} className="h-40" />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Users} title="no creators match" description="Try clearing filters or broadening your search." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p, i) => (
            <div key={i} className="border border-foreground/10 rounded-xl p-5 bg-card/40 hover:border-primary/30 transition-colors group">
              <div className="flex items-start gap-3">
                <div className="w-14 h-14 rounded-full bg-foreground/10 overflow-hidden shrink-0">
                  {p.photo_url && <img src={p.photo_url} className="w-full h-full object-cover" alt="" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{p.display_name ?? "Creator"}</div>
                  <div className="text-xs text-foreground/50 truncate">{p.location} · {p.age_group}</div>
                </div>
                {p.availability === "open" && <Badge variant="outline" className="text-[9px] font-mono uppercase">open</Badge>}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {(p.niches ?? []).slice(0, 3).map((n: string) => (
                  <span key={n} className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-foreground/5 text-foreground/60">{n}</span>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-foreground/10 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/40">followers</div>
                  <div className="font-medium mt-0.5">{p.follower_range ?? "—"}</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/40">engagement</div>
                  <div className="font-medium mt-0.5">{p.engagement_rate ? `${p.engagement_rate}%` : "—"}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ───────── Billing / Pricing ─────────
const Billing = () => {
  const { user } = useAuth();
  const [current, setCurrent] = useState<string>("starter");

  useEffect(() => {
    if (!user) return;
    supabase.from("brand_profiles").select("subscription_tier").eq("user_id", user.id).maybeSingle()
      .then(({ data }) => data && setCurrent(data.subscription_tier));
  }, [user]);

  const choose = async (id: string) => {
    if (!user) return;
    const { error } = await supabase.from("brand_profiles").update({ subscription_tier: id as any }).eq("user_id", user.id);
    if (error) return toast.error(error.message);
    setCurrent(id);
    toast.success("Plan updated — billing handled by the agency.");
  };

  return (
    <div>
      <PageHeader eyebrow="billing" title="plans & usage" description="Pick the engagement level that fits your campaign volume." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {TIERS.map((t) => {
          const active = current === t.id;
          return (
            <div key={t.id} className={`relative border rounded-xl p-6 flex flex-col ${active ? "border-primary bg-primary/5" : "border-foreground/10 bg-card/40"} ${t.popular ? "ring-1 ring-primary/30" : ""}`}>
              {t.popular && (
                <div className="absolute -top-2.5 left-6 px-2 py-0.5 rounded-full bg-gradient-pink text-primary-foreground text-[10px] font-mono uppercase tracking-wider">
                  most popular
                </div>
              )}
              <div className="text-[11px] font-mono uppercase tracking-spaced text-foreground/50">{t.name}</div>
              <div className="font-display text-3xl mt-1">{t.price}</div>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-foreground/70 flex-1">
                {t.features.map((f) => <li key={f} className="flex gap-2"><Check className="w-4 h-4 text-primary shrink-0 mt-0.5" /> {f}</li>)}
              </ul>
              <Button disabled={active} onClick={() => choose(t.id)} variant={active ? "outline" : "default"}
                className="mt-5 lowercase rounded-full">
                {active ? "current plan" : `switch to ${t.name.toLowerCase()}`}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Notifications = () => {
  const { user } = useAuth();
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    if (!user) return;
    supabase.from("notifications").select("*").eq("user_id", user.id).order("created_at", { ascending: false })
      .then(({ data }) => setItems(data ?? []));
    supabase.from("notifications").update({ read: true }).eq("user_id", user.id).eq("read", false).then(() => {});
  }, [user]);
  return (
    <div>
      <PageHeader eyebrow="inbox" title="notifications" />
      {items.length === 0 ? (
        <EmptyState icon={Bell} title="no notifications" />
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((n) => (
            <div key={n.id} className="border border-foreground/10 rounded-xl p-5 bg-card/40">
              <div className="flex items-start justify-between gap-3">
                <div className="font-medium">{n.title}</div>
                <Badge variant="outline" className="text-[10px] font-mono uppercase">
                  {formatDistanceToNow(new Date(n.created_at), { addSuffix: true })}
                </Badge>
              </div>
              {n.message && <div className="text-sm text-foreground/60 mt-1.5">{n.message}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

import Shortlists from "./brand/Shortlists";
import Campaigns from "./brand/Campaigns";
import { Kanban as KanbanIcon } from "lucide-react";

const NAV: PortalNavItem[] = [
  { to: "/connect/brand", label: "dashboard", icon: LayoutDashboard, group: "workspace", end: true },
  { to: "/connect/brand/discover", label: "discover", icon: Users, group: "workspace" },
  { to: "/connect/brand/shortlists", label: "shortlists", icon: Sparkles, group: "workspace" },
  { to: "/connect/brand/briefs", label: "briefs", icon: FileText, group: "campaigns" },
  { to: "/connect/brand/proposals", label: "proposals", icon: Inbox, group: "campaigns" },
  { to: "/connect/brand/campaigns", label: "campaigns", icon: KanbanIcon, group: "campaigns" },
  { to: "/connect/brand/profile", label: "company", icon: Building2, group: "settings" },
  { to: "/connect/brand/billing", label: "billing", icon: CreditCard, group: "settings" },
  { to: "/connect/brand/notifications", label: "notifications", icon: Bell, group: "inbox" },
];

const BrandPortal = () => (
  <PortalShell brandLabel="brand" nav={NAV}>
    <Routes>
      <Route index element={<Dashboard />} />
      <Route path="discover" element={<Discover />} />
      <Route path="shortlists" element={<Shortlists />} />
      <Route path="briefs" element={<Briefs />} />
      <Route path="proposals" element={<Proposals />} />
      <Route path="campaigns" element={<Campaigns />} />
      <Route path="profile" element={<BrandProfile />} />
      <Route path="billing" element={<Billing />} />
      <Route path="notifications" element={<Notifications />} />
      <Route path="*" element={<Navigate to="/connect/brand" replace />} />
    </Routes>
  </PortalShell>
);
export default BrandPortal;
