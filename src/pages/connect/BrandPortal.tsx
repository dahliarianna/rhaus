import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/ConnectAuth";
import { PortalLayout } from "@/components/connect/PortalLayout";
import { toast } from "sonner";
import { Check, X } from "lucide-react";

const TIERS = [
  { id: "starter", name: "Starter", price: "Free", features: ["1 brief/month", "1 proposal package", "Standard review time"] },
  { id: "growth", name: "Growth", price: "$97/mo", features: ["3 briefs/month", "3 proposal packages", "48hr review"] },
  { id: "pro", name: "Pro", price: "$297/mo", features: ["Unlimited briefs", "5 proposals per brief", "24hr review", "Dedicated contact", "Campaign recaps"] },
  { id: "elite", name: "Elite", price: "From $997/mo", features: ["Full agency involvement", "Dedicated team", "Strategy calls", "Full campaign management", "Content review", "Custom packages"] },
];

const BRIEF_STAGES = ["received", "in_review", "proposal_sent", "in_progress", "complete"];

const Status = ({ s }: { s: string }) => {
  const colors: Record<string, string> = {
    pending: "bg-yellow-500/20 text-yellow-400",
    approved: "bg-green-500/20 text-green-400",
    rejected: "bg-red-500/20 text-red-400",
    received: "bg-blue-500/20 text-blue-400",
    in_review: "bg-yellow-500/20 text-yellow-400",
    proposal_sent: "bg-purple-500/20 text-purple-400",
    in_progress: "bg-orange-500/20 text-orange-400",
    complete: "bg-green-500/20 text-green-400",
    sent: "bg-blue-500/20 text-blue-400",
    declined: "bg-red-500/20 text-red-400",
  };
  return <span className={`px-2 py-1 text-xs rounded ${colors[s] ?? "bg-foreground/10"}`}>{s.replace(/_/g, " ")}</span>;
};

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

  if (loading) return <div>Loading…</div>;

  const Field = ({ k, label, type = "text" }: any) => (
    <div>
      <label className="text-xs lowercase text-foreground/60">{label}</label>
      <input type={type} value={p[k] ?? ""} onChange={(e) => setP({ ...p, [k]: e.target.value })}
        className="w-full mt-1 px-3 py-2 rounded-md bg-background border border-foreground/15 outline-none focus:border-primary" />
    </div>
  );

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl lowercase">company profile</h1>
          <div className="mt-2 flex items-center gap-3 text-sm text-foreground/60">status: <Status s={p.status ?? "pending"} /></div>
        </div>
        <button onClick={save} disabled={saving} className="bg-foreground text-background px-5 py-2.5 rounded-full text-sm lowercase">
          {saving ? "saving…" : "save"}
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded bg-foreground/10 overflow-hidden">
          {p.logo_url && <img src={p.logo_url} className="w-full h-full object-cover" alt="logo" />}
        </div>
        <label className="text-sm text-primary cursor-pointer lowercase">
          upload logo
          <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && uploadLogo(e.target.files[0])} />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field k="company_name" label="company name" />
        <Field k="industry" label="industry" />
        <Field k="website" label="website" />
        <Field k="budget_range" label="budget range" />
        <div>
          <label className="text-xs lowercase text-foreground/60">preferred influencer tier</label>
          <select value={p.preferred_tier ?? ""} onChange={(e) => setP({ ...p, preferred_tier: e.target.value || null })}
            className="w-full mt-1 px-3 py-2 rounded-md bg-background border border-foreground/15">
            <option value="">—</option>
            <option value="nano">Nano (&lt;10K)</option>
            <option value="micro">Micro (10K–100K)</option>
            <option value="macro">Macro (100K–1M)</option>
            <option value="mega">Mega (1M+)</option>
          </select>
        </div>
      </div>
      <div>
        <label className="text-xs lowercase text-foreground/60">campaign goals</label>
        <textarea value={p.campaign_goals ?? ""} onChange={(e) => setP({ ...p, campaign_goals: e.target.value })} rows={3}
          className="w-full mt-1 px-3 py-2 rounded-md bg-background border border-foreground/15" />
      </div>
      <div>
        <label className="text-xs lowercase text-foreground/60">target audience</label>
        <textarea value={p.target_audience ?? ""} onChange={(e) => setP({ ...p, target_audience: e.target.value })} rows={3}
          className="w-full mt-1 px-3 py-2 rounded-md bg-background border border-foreground/15" />
      </div>
    </div>
  );
};

const Briefs = () => {
  const { user } = useAuth();
  const [briefs, setBriefs] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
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
    setShowForm(false);
    setForm({ title: "", description: "", goals: "", budget: "", target_audience: "", preferred_tier: null });
    load();
  };

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl lowercase">campaign briefs</h1>
        <button onClick={() => setShowForm(!showForm)} className="bg-foreground text-background px-5 py-2.5 rounded-full text-sm lowercase">
          {showForm ? "cancel" : "new brief"}
        </button>
      </div>

      {showForm && (
        <div className="border border-foreground/10 rounded-xl p-6 mb-6 flex flex-col gap-3">
          <input placeholder="Brief title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="px-3 py-2 rounded-md bg-background border border-foreground/15" />
          <textarea placeholder="Description" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="px-3 py-2 rounded-md bg-background border border-foreground/15" />
          <textarea placeholder="Goals" rows={2} value={form.goals} onChange={(e) => setForm({ ...form, goals: e.target.value })}
            className="px-3 py-2 rounded-md bg-background border border-foreground/15" />
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Budget" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}
              className="px-3 py-2 rounded-md bg-background border border-foreground/15" />
            <select value={form.preferred_tier ?? ""} onChange={(e) => setForm({ ...form, preferred_tier: e.target.value || null })}
              className="px-3 py-2 rounded-md bg-background border border-foreground/15">
              <option value="">Preferred tier (any)</option>
              <option value="nano">Nano</option><option value="micro">Micro</option>
              <option value="macro">Macro</option><option value="mega">Mega</option>
            </select>
          </div>
          <textarea placeholder="Target audience" rows={2} value={form.target_audience} onChange={(e) => setForm({ ...form, target_audience: e.target.value })}
            className="px-3 py-2 rounded-md bg-background border border-foreground/15" />
          <button onClick={submit} className="bg-primary text-primary-foreground py-2.5 rounded-md lowercase">submit brief</button>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {briefs.length === 0 && <div className="text-foreground/50">No briefs yet.</div>}
        {briefs.map((b) => (
          <div key={b.id} className="border border-foreground/10 rounded-lg p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-display text-xl">{b.title}</div>
                <div className="text-sm text-foreground/60 mt-1">{b.description}</div>
              </div>
              <Status s={b.status} />
            </div>
            <div className="mt-4 flex items-center gap-1">
              {BRIEF_STAGES.map((stage, i) => {
                const idx = BRIEF_STAGES.indexOf(b.status);
                const active = i <= idx;
                return (
                  <div key={stage} className="flex-1 flex items-center gap-1">
                    <div className={`flex-1 h-1 rounded ${active ? "bg-primary" : "bg-foreground/10"}`} />
                  </div>
                );
              })}
            </div>
            <div className="mt-2 grid grid-cols-5 text-[10px] uppercase tracking-wider text-foreground/40">
              {BRIEF_STAGES.map((s) => <div key={s}>{s.replace(/_/g, " ")}</div>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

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
    <div className="max-w-4xl">
      <h1 className="font-display text-3xl lowercase mb-6">proposals from the agency</h1>
      {proposals.length === 0 && <div className="text-foreground/50">No proposals yet. The agency will send curated influencer packages here.</div>}
      <div className="flex flex-col gap-4">
        {proposals.map((p) => {
          const cards = revealed[p.id];
          const count = p.proposal_influencers?.length ?? 0;
          return (
            <div key={p.id} className="border border-foreground/10 rounded-xl p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="font-display text-xl">{p.title}</div>
                  <div className="text-sm text-foreground/60 mt-2 whitespace-pre-wrap">{p.notes}</div>
                  <div className="mt-3 text-xs text-foreground/50">
                    {count} influencer{count === 1 ? "" : "s"} curated
                  </div>
                </div>
                <Status s={p.status} />
              </div>

              {!cards && count > 0 && (
                <button onClick={() => reveal(p.id)} className="mt-4 text-sm text-primary lowercase">
                  view curated influencers →
                </button>
              )}

              {cards && (
                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {cards.map((c: any) => (
                    <div key={c.user_id} className="border border-foreground/10 rounded-lg p-4 flex gap-3">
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
                <div className="flex gap-2 mt-4">
                  <button onClick={() => respond(p.id, "approved")} className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm lowercase flex items-center gap-1">
                    <Check className="w-4 h-4" /> approve
                  </button>
                  <button onClick={() => respond(p.id, "declined")} className="border border-foreground/20 px-4 py-2 rounded-md text-sm lowercase flex items-center gap-1">
                    <X className="w-4 h-4" /> decline
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Pricing = () => {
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
    toast.success("Plan updated — billing is handled by the agency.");
  };

  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-3xl lowercase mb-6">pricing</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {TIERS.map((t) => (
          <div key={t.id} className={`border rounded-xl p-6 flex flex-col ${current === t.id ? "border-primary" : "border-foreground/10"}`}>
            <div className="text-xs lowercase text-foreground/50">{t.name}</div>
            <div className="font-display text-2xl mt-1">{t.price}</div>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-foreground/70 flex-1">
              {t.features.map((f) => <li key={f} className="flex gap-2"><Check className="w-4 h-4 text-primary shrink-0 mt-0.5" /> {f}</li>)}
            </ul>
            <button disabled={current === t.id} onClick={() => choose(t.id)}
              className={`mt-5 py-2.5 rounded-md text-sm lowercase ${current === t.id ? "bg-foreground/10 text-foreground/50" : "bg-foreground text-background"}`}>
              {current === t.id ? "current plan" : "switch to " + t.name.toLowerCase()}
            </button>
          </div>
        ))}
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
  }, [user]);
  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl lowercase mb-6">notifications</h1>
      {items.length === 0 && <div className="text-foreground/50">No notifications.</div>}
      <div className="flex flex-col gap-3">
        {items.map((n) => (
          <div key={n.id} className="border border-foreground/10 rounded-lg p-4">
            <div className="font-medium">{n.title}</div>
            <div className="text-sm text-foreground/60 mt-1">{n.message}</div>
            <div className="text-xs text-foreground/40 mt-2">{new Date(n.created_at).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const BrandPortal = () => (
  <PortalLayout title="Brand" nav={[
    { to: "/connect/brand", label: "profile" },
    { to: "/connect/brand/briefs", label: "briefs" },
    { to: "/connect/brand/proposals", label: "proposals" },
    { to: "/connect/brand/pricing", label: "pricing" },
    { to: "/connect/brand/notifications", label: "notifications" },
  ]}>
    <Routes>
      <Route index element={<BrandProfile />} />
      <Route path="briefs" element={<Briefs />} />
      <Route path="proposals" element={<Proposals />} />
      <Route path="pricing" element={<Pricing />} />
      <Route path="notifications" element={<Notifications />} />
      <Route path="*" element={<Navigate to="/connect/brand" replace />} />
    </Routes>
  </PortalLayout>
);
export default BrandPortal;
