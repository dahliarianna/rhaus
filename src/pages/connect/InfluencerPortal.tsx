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
  User as UserIcon,
  Sparkles,
  Bell,
  Upload,
  CheckCircle2,
  Circle,
  Instagram,
  Youtube,
  Twitter,
  Music2,
  FileText,
  TrendingUp,
  Briefcase,
  Activity,
  Camera,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";
import { Sparkline } from "@/components/connect/Sparkline";

const NICHES = ["Lifestyle", "Beauty", "Tech", "Fitness", "Fashion", "Food", "Travel", "Gaming", "Finance", "Parenting"];
const FOLLOWER_RANGES = ["<10K (Nano)", "10K–100K (Micro)", "100K–1M (Macro)", "1M+ (Mega)"];
const AGE_GROUPS = ["18–24", "25–34", "35–44", "45+"];

const profileStrength = (p: any) => {
  if (!p) return 0;
  const fields = [
    "display_name", "bio", "location", "age_group", "photo_url",
    "follower_range", "engagement_rate", "collaboration_preferences", "media_kit_url",
  ];
  const has = fields.filter((k) => !!p[k]).length;
  const niches = (p.niches?.length ?? 0) > 0 ? 1 : 0;
  const social = ["instagram_handle", "tiktok_handle", "youtube_handle", "x_handle"].some((k) => p[k]) ? 1 : 0;
  return Math.round(((has + niches + social) / (fields.length + 2)) * 100);
};

// ───────── Dashboard ─────────
const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [{ data: p }, { data: o }] = await Promise.all([
        supabase.from("influencer_profiles").select("*").eq("user_id", user.id).maybeSingle(),
        supabase.from("proposal_influencers")
          .select("*, proposals(*)")
          .eq("influencer_user_id", user.id),
      ]);
      setProfile(p);
      setOpportunities(o ?? []);
      setLoading(false);
    })();
  }, [user]);

  const strength = profileStrength(profile);
  const checks = [
    { label: "Add a profile photo", done: !!profile?.photo_url },
    { label: "Fill out your bio", done: !!profile?.bio },
    { label: "Select your niches", done: (profile?.niches?.length ?? 0) > 0 },
    { label: "Add a social handle", done: ["instagram_handle", "tiktok_handle", "youtube_handle", "x_handle"].some((k) => profile?.[k]) },
    { label: "Set follower range & engagement", done: !!profile?.follower_range && profile?.engagement_rate != null },
    { label: "Upload a media kit", done: !!profile?.media_kit_url },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="creator workspace"
        title="dashboard"
        description="Track your profile health, opportunities and notifications in one place."
        actions={
          <Button onClick={() => navigate("/connect/influencer/profile")} className="lowercase rounded-full">
            edit profile
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KpiCard
          label="profile strength"
          value={loading ? <Skeleton className="h-8 w-16" /> : `${strength}%`}
          icon={TrendingUp}
          accent={strength >= 80}
        >
          <Progress value={strength} className="h-1.5" />
        </KpiCard>
        <KpiCard
          label="status"
          value={loading ? <Skeleton className="h-8 w-24" /> : (
            <div className="pt-1"><StatusPill status={profile?.status ?? "pending"} /></div>
          )}
          icon={Activity}
          hint="set by the agency"
        />
        <KpiCard
          label="opportunities"
          value={loading ? <Skeleton className="h-8 w-10" /> : opportunities.length}
          icon={Sparkles}
          hint="proposals you're in"
        >
          <Sparkline data={[0, 1, 1, 2, 1, 3, opportunities.length || 1]} />
        </KpiCard>
        <KpiCard
          label="active campaigns"
          value={loading ? <Skeleton className="h-8 w-10" /> : opportunities.filter((o) => o.proposals?.status === "approved").length}
          icon={Briefcase}
          hint="approved by brand"
        >
          <Sparkline data={[0, 0, 1, 1, 2, 2, opportunities.filter((o) => o.proposals?.status === "approved").length || 1]} />
        </KpiCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SectionCard title="next steps" className="lg:col-span-2">
          <ul className="flex flex-col divide-y divide-foreground/5">
            {checks.map((c) => (
              <li key={c.label} className="flex items-center gap-3 py-3">
                {c.done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-foreground/30 shrink-0" />
                )}
                <span className={c.done ? "text-foreground/50 line-through" : "text-sm"}>{c.label}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="latest opportunities">
          {opportunities.length === 0 ? (
            <div className="text-sm text-foreground/50">No proposals yet. Once you're approved, the agency will pitch you to brands.</div>
          ) : (
            <div className="flex flex-col gap-3">
              {opportunities.slice(0, 4).map((o) => (
                <div key={o.id} className="border border-foreground/10 rounded-lg p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-medium truncate">{o.proposals?.title ?? "Untitled"}</div>
                    <StatusPill status={o.proposals?.status} />
                  </div>
                  {o.agency_pitch && (
                    <div className="text-xs text-foreground/60 mt-1.5 italic line-clamp-2 border-l-2 border-primary/40 pl-2">
                      "{o.agency_pitch}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </div>
    </div>
  );
};

// ───────── Profile (tabbed) ─────────
const ProfileEditor = () => {
  const { user } = useAuth();
  const [p, setP] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase.from("influencer_profiles").select("*").eq("user_id", user.id).maybeSingle();
      setP(data ?? { user_id: user.id, niches: [], availability: "open", audience_demographics: {} });
      setLoading(false);
    })();
  }, [user]);

  const save = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from("influencer_profiles").upsert({ ...p, user_id: user.id }, { onConflict: "user_id" });
    setSaving(false);
    if (error) toast.error(error.message);
    else toast.success("Profile saved — pending admin review");
  };

  const uploadPhoto = async (file: File) => {
    if (!user) return;
    const path = `${user.id}/avatar-${Date.now()}.${file.name.split(".").pop()}`;
    const { error } = await supabase.storage.from("avatars").upload(path, file, { upsert: true });
    if (error) return toast.error(error.message);
    const { data } = supabase.storage.from("avatars").getPublicUrl(path);
    setP({ ...p, photo_url: data.publicUrl });
    toast.success("Photo uploaded");
  };

  const uploadKit = async (file: File) => {
    if (!user) return;
    const path = `${user.id}/media-kit-${Date.now()}.${file.name.split(".").pop()}`;
    const { error } = await supabase.storage.from("media-kits").upload(path, file, { upsert: true });
    if (error) return toast.error(error.message);
    setP({ ...p, media_kit_url: path });
    toast.success("Media kit uploaded");
  };

  const toggleNiche = (n: string) => {
    const has = p.niches?.includes(n);
    setP({ ...p, niches: has ? p.niches.filter((x: string) => x !== n) : [...(p.niches ?? []), n] });
  };

  const strength = useMemo(() => profileStrength(p), [p]);

  if (loading) {
    return (
      <div>
        <PageHeader eyebrow="settings" title="profile" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  const field = (k: string, label: string, type = "text") => (
    <div>
      <label className="text-[11px] font-mono uppercase tracking-wider text-foreground/50">{label}</label>
      <input
        type={type}
        value={p[k] ?? ""}
        onChange={(e) => setP({ ...p, [k]: type === "number" ? parseFloat(e.target.value) : e.target.value })}
        className="w-full mt-1.5 px-3 py-2.5 rounded-md bg-background border border-foreground/15 outline-none focus:border-primary text-sm"
      />
    </div>
  );

  return (
    <div className="pb-24">
      <PageHeader
        eyebrow="settings"
        title="your profile"
        description="This is what the agency sees when curating you for brand briefs."
        actions={<StatusPill status={p.status ?? "pending"} />}
      />

      <div className="mb-6 border border-foreground/10 rounded-xl p-5 bg-card/40 flex items-center gap-4">
        <div className="flex-1">
          <div className="text-[11px] font-mono uppercase tracking-spaced text-foreground/50">profile strength</div>
          <div className="font-display text-2xl mt-1">{strength}%</div>
          <Progress value={strength} className="h-1.5 mt-2" />
        </div>
        <div className="text-xs text-foreground/50 hidden sm:block max-w-[200px]">
          Complete more fields to get matched to more campaigns.
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="bg-transparent border-b border-foreground/10 rounded-none w-full justify-start h-auto p-0 gap-2">
          {[
            { v: "overview", l: "overview" },
            { v: "socials", l: "socials & reach" },
            { v: "audience", l: "audience" },
            { v: "media", l: "media kit" },
          ].map((t) => (
            <TabsTrigger
              key={t.v}
              value={t.v}
              className="lowercase rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-3 py-2.5 text-sm"
            >
              {t.l}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview" className="mt-6 flex flex-col gap-6">
          <SectionCard title="photo & identity">
            <div className="flex items-start gap-5">
              <label className="cursor-pointer group">
                <div className="w-24 h-24 rounded-full bg-foreground/5 border border-foreground/10 overflow-hidden grid place-items-center relative">
                  {p.photo_url ? (
                    <img src={p.photo_url} alt="avatar" className="w-full h-full object-cover" />
                  ) : (
                    <Camera className="w-6 h-6 text-foreground/30" />
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity grid place-items-center text-white text-[10px] font-mono uppercase">
                    change
                  </div>
                </div>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && uploadPhoto(e.target.files[0])} />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                {field("display_name", "display name")}
                {field("location", "location")}
              </div>
            </div>
          </SectionCard>

          <SectionCard title="about">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-mono uppercase tracking-wider text-foreground/50">age group</label>
                <select value={p.age_group ?? ""} onChange={(e) => setP({ ...p, age_group: e.target.value })}
                  className="w-full mt-1.5 px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm">
                  <option value="">—</option>
                  {AGE_GROUPS.map((a) => <option key={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-mono uppercase tracking-wider text-foreground/50">availability</label>
                <select value={p.availability} onChange={(e) => setP({ ...p, availability: e.target.value })}
                  className="w-full mt-1.5 px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm">
                  <option value="open">open to work</option>
                  <option value="busy">busy</option>
                </select>
              </div>
            </div>
            <div className="mt-4">
              <label className="text-[11px] font-mono uppercase tracking-wider text-foreground/50">bio</label>
              <textarea value={p.bio ?? ""} onChange={(e) => setP({ ...p, bio: e.target.value })} rows={4}
                placeholder="Tell brands what makes you, you…"
                className="w-full mt-1.5 px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm" />
            </div>
            <div className="mt-4">
              <label className="text-[11px] font-mono uppercase tracking-wider text-foreground/50">niches</label>
              <div className="flex flex-wrap gap-2 mt-2">
                {NICHES.map((n) => {
                  const active = p.niches?.includes(n);
                  return (
                    <button key={n} type="button" onClick={() => toggleNiche(n)}
                      className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${active ? "bg-primary text-primary-foreground border-primary" : "border-foreground/15 text-foreground/60 hover:border-foreground/30"}`}>
                      {n}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="mt-4">
              {field("collaboration_preferences", "collaboration preferences")}
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="socials" className="mt-6 flex flex-col gap-6">
          <SectionCard title="social handles">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { k: "instagram_handle", l: "instagram", I: Instagram },
                { k: "tiktok_handle", l: "tiktok", I: Music2 },
                { k: "youtube_handle", l: "youtube", I: Youtube },
                { k: "x_handle", l: "x / twitter", I: Twitter },
              ].map(({ k, l, I }) => (
                <div key={k}>
                  <label className="text-[11px] font-mono uppercase tracking-wider text-foreground/50 flex items-center gap-1.5">
                    <I className="w-3 h-3" /> {l}
                  </label>
                  <div className="mt-1.5 flex items-center rounded-md bg-background border border-foreground/15 focus-within:border-primary">
                    <span className="pl-3 text-foreground/40 text-sm">@</span>
                    <input
                      value={p[k] ?? ""}
                      onChange={(e) => setP({ ...p, [k]: e.target.value.replace(/^@/, "") })}
                      className="flex-1 px-2 py-2.5 bg-transparent outline-none text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
          <SectionCard title="reach metrics">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-mono uppercase tracking-wider text-foreground/50">follower range</label>
                <select value={p.follower_range ?? ""} onChange={(e) => setP({ ...p, follower_range: e.target.value })}
                  className="w-full mt-1.5 px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm">
                  <option value="">—</option>
                  {FOLLOWER_RANGES.map((f) => <option key={f}>{f}</option>)}
                </select>
              </div>
              {field("engagement_rate", "engagement rate (%)", "number")}
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="audience" className="mt-6">
          <SectionCard title="audience demographics">
            <div className="text-sm text-foreground/60 mb-4">Optional — give brands a feel for who your audience is.</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {["top_country", "gender_split", "age_range", "interests"].map((k) => (
                <div key={k}>
                  <label className="text-[11px] font-mono uppercase tracking-wider text-foreground/50">{k.replace(/_/g, " ")}</label>
                  <input
                    value={p.audience_demographics?.[k] ?? ""}
                    onChange={(e) => setP({ ...p, audience_demographics: { ...(p.audience_demographics ?? {}), [k]: e.target.value } })}
                    className="w-full mt-1.5 px-3 py-2.5 rounded-md bg-background border border-foreground/15 text-sm"
                  />
                </div>
              ))}
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="media" className="mt-6">
          <SectionCard title="media kit">
            <div className="flex items-center gap-4">
              <FileText className="w-10 h-10 text-foreground/30" />
              <div className="flex-1">
                <div className="text-sm">
                  {p.media_kit_url ? "Media kit uploaded ✓" : "No media kit uploaded yet"}
                </div>
                <div className="text-xs text-foreground/50">PDF or ZIP, max 25MB.</div>
              </div>
              <label className="cursor-pointer">
                <span className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md border border-foreground/15 hover:bg-foreground/5 lowercase">
                  <Upload className="w-4 h-4" /> {p.media_kit_url ? "replace" : "upload"}
                </span>
                <input type="file" accept=".pdf,.zip" className="hidden" onChange={(e) => e.target.files?.[0] && uploadKit(e.target.files[0])} />
              </label>
            </div>
          </SectionCard>
        </TabsContent>
      </Tabs>

      {/* Sticky save bar */}
      <div className="fixed bottom-0 left-0 right-0 lg:left-[var(--sidebar-width,16rem)] border-t border-foreground/10 bg-background/95 backdrop-blur px-6 py-3 flex items-center justify-end gap-3 z-10">
        <span className="text-xs text-foreground/50 mr-2">Changes are pending admin review.</span>
        <Button onClick={save} disabled={saving} className="lowercase rounded-full">
          {saving ? "saving…" : "save profile"}
        </Button>
      </div>
    </div>
  );
};

// ───────── Opportunities ─────────
const Opportunities = () => {
  const { user } = useAuth();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase.from("proposal_influencers")
      .select("*, proposals(*)")
      .eq("influencer_user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => { setItems(data ?? []); setLoading(false); });
  }, [user]);

  return (
    <div>
      <PageHeader eyebrow="campaigns" title="opportunities" description="Campaigns the agency has matched you to." />
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-32 w-full" />)}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={Sparkles}
          title="no opportunities yet"
          description="Once your profile is approved, the agency will pitch you to brand briefs that match."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((o) => (
            <div key={o.id} className="border border-foreground/10 rounded-xl p-5 bg-card/40 hover:border-foreground/20 transition-colors">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="font-display text-xl">{o.proposals?.title ?? "Untitled"}</div>
                <StatusPill status={o.proposals?.status} />
              </div>
              {o.proposals?.notes && (
                <div className="text-sm text-foreground/70 whitespace-pre-wrap line-clamp-3">{o.proposals.notes}</div>
              )}
              {o.agency_pitch && (
                <div className="mt-3 text-xs text-foreground/70 italic border-l-2 border-primary pl-3">
                  "{o.agency_pitch}"
                </div>
              )}
              <div className="mt-3 text-[10px] font-mono uppercase tracking-spaced text-foreground/40">
                added {formatDistanceToNow(new Date(o.created_at), { addSuffix: true })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ───────── Notifications ─────────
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
        <EmptyState icon={Bell} title="no notifications yet" />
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

import MediaKitPreview from "./influencer/MediaKitPreview";
import Earnings from "./influencer/Earnings";
import Messages from "./influencer/Messages";
import { DollarSign, MessageSquare } from "lucide-react";

const NAV: PortalNavItem[] = [
  { to: "/connect/influencer", label: "dashboard", icon: LayoutDashboard, group: "workspace", end: true },
  { to: "/connect/influencer/profile", label: "profile", icon: UserIcon, group: "workspace" },
  { to: "/connect/influencer/media-kit", label: "media kit", icon: FileText, group: "workspace" },
  { to: "/connect/influencer/opportunities", label: "opportunities", icon: Sparkles, group: "campaigns" },
  { to: "/connect/influencer/earnings", label: "earnings", icon: DollarSign, group: "campaigns" },
  { to: "/connect/influencer/messages", label: "messages", icon: MessageSquare, group: "inbox" },
  { to: "/connect/influencer/notifications", label: "notifications", icon: Bell, group: "inbox" },
];

const InfluencerPortal = () => (
  <PortalShell brandLabel="influencer" nav={NAV}>
    <Routes>
      <Route index element={<Dashboard />} />
      <Route path="profile" element={<ProfileEditor />} />
      <Route path="media-kit" element={<MediaKitPreview />} />
      <Route path="opportunities" element={<Opportunities />} />
      <Route path="earnings" element={<Earnings />} />
      <Route path="messages" element={<Messages />} />
      <Route path="notifications" element={<Notifications />} />
      <Route path="*" element={<Navigate to="/connect/influencer" replace />} />
    </Routes>
  </PortalShell>
);
export default InfluencerPortal;
