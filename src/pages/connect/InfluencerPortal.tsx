import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/ConnectAuth";
import { PortalLayout } from "@/components/connect/PortalLayout";
import { toast } from "sonner";
import { Routes, Route, Navigate } from "react-router-dom";

const NICHES = ["Lifestyle", "Beauty", "Tech", "Fitness", "Fashion", "Food", "Travel", "Gaming", "Finance", "Parenting"];
const FOLLOWER_RANGES = ["<10K (Nano)", "10K–100K (Micro)", "100K–1M (Macro)", "1M+ (Mega)"];
const AGE_GROUPS = ["18–24", "25–34", "35–44", "45+"];

const Status = ({ s }: { s: string }) => {
  const map: Record<string, string> = {
    pending: "bg-yellow-500/20 text-yellow-400",
    approved: "bg-green-500/20 text-green-400",
    rejected: "bg-red-500/20 text-red-400",
  };
  return <span className={`px-2 py-1 text-xs rounded ${map[s] ?? "bg-foreground/10"}`}>{s}</span>;
};

const ProfileView = () => {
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
    const payload = { ...p, user_id: user.id };
    const { error } = await supabase.from("influencer_profiles").upsert(payload, { onConflict: "user_id" });
    setSaving(false);
    if (error) toast.error(error.message);
    else toast.success("Saved — pending admin review");
  };

  const uploadPhoto = async (file: File) => {
    if (!user) return;
    const path = `${user.id}/avatar-${Date.now()}.${file.name.split(".").pop()}`;
    const { error } = await supabase.storage.from("avatars").upload(path, file, { upsert: true });
    if (error) return toast.error(error.message);
    const { data } = supabase.storage.from("avatars").getPublicUrl(path);
    setP({ ...p, photo_url: data.publicUrl });
  };

  const uploadKit = async (file: File) => {
    if (!user) return;
    const path = `${user.id}/media-kit-${Date.now()}.${file.name.split(".").pop()}`;
    const { error } = await supabase.storage.from("media-kits").upload(path, file, { upsert: true });
    if (error) return toast.error(error.message);
    setP({ ...p, media_kit_url: path });
    toast.success("Media kit uploaded");
  };

  if (loading) return <div>Loading…</div>;

  const toggleNiche = (n: string) => {
    const has = p.niches?.includes(n);
    setP({ ...p, niches: has ? p.niches.filter((x: string) => x !== n) : [...(p.niches ?? []), n] });
  };

  const Input = ({ k, label, type = "text" }: any) => (
    <div>
      <label className="text-xs lowercase text-foreground/60">{label}</label>
      <input
        type={type}
        value={p[k] ?? ""}
        onChange={(e) => setP({ ...p, [k]: type === "number" ? parseFloat(e.target.value) : e.target.value })}
        className="w-full mt-1 px-3 py-2 rounded-md bg-background border border-foreground/15 outline-none focus:border-primary"
      />
    </div>
  );

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl lowercase">your profile</h1>
          <div className="mt-2 flex items-center gap-3 text-sm text-foreground/60">
            status: <Status s={p.status ?? "pending"} />
          </div>
        </div>
        <button onClick={save} disabled={saving} className="bg-foreground text-background px-5 py-2.5 rounded-full text-sm lowercase">
          {saving ? "saving…" : "save profile"}
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-foreground/10 overflow-hidden">
          {p.photo_url && <img src={p.photo_url} alt="avatar" className="w-full h-full object-cover" />}
        </div>
        <label className="text-sm text-primary cursor-pointer lowercase">
          upload photo
          <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && uploadPhoto(e.target.files[0])} />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input k="display_name" label="display name" />
        <div>
          <label className="text-xs lowercase text-foreground/60">age group</label>
          <select value={p.age_group ?? ""} onChange={(e) => setP({ ...p, age_group: e.target.value })}
            className="w-full mt-1 px-3 py-2 rounded-md bg-background border border-foreground/15">
            <option value="">—</option>
            {AGE_GROUPS.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
        <Input k="location" label="location" />
        <div>
          <label className="text-xs lowercase text-foreground/60">availability</label>
          <select value={p.availability} onChange={(e) => setP({ ...p, availability: e.target.value })}
            className="w-full mt-1 px-3 py-2 rounded-md bg-background border border-foreground/15">
            <option value="open">open</option>
            <option value="busy">busy</option>
          </select>
        </div>
      </div>

      <div>
        <label className="text-xs lowercase text-foreground/60">bio</label>
        <textarea value={p.bio ?? ""} onChange={(e) => setP({ ...p, bio: e.target.value })} rows={3}
          className="w-full mt-1 px-3 py-2 rounded-md bg-background border border-foreground/15" />
      </div>

      <div>
        <label className="text-xs lowercase text-foreground/60">niches</label>
        <div className="flex flex-wrap gap-2 mt-2">
          {NICHES.map((n) => (
            <button key={n} type="button" onClick={() => toggleNiche(n)}
              className={`px-3 py-1.5 text-xs rounded-full border ${p.niches?.includes(n) ? "bg-primary text-primary-foreground border-primary" : "border-foreground/15 text-foreground/60"}`}>
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input k="instagram_handle" label="instagram" />
        <Input k="tiktok_handle" label="tiktok" />
        <Input k="youtube_handle" label="youtube" />
        <Input k="x_handle" label="x / twitter" />
        <div>
          <label className="text-xs lowercase text-foreground/60">follower range</label>
          <select value={p.follower_range ?? ""} onChange={(e) => setP({ ...p, follower_range: e.target.value })}
            className="w-full mt-1 px-3 py-2 rounded-md bg-background border border-foreground/15">
            <option value="">—</option>
            {FOLLOWER_RANGES.map(f => <option key={f}>{f}</option>)}
          </select>
        </div>
        <Input k="engagement_rate" label="engagement rate (%)" type="number" />
      </div>

      <Input k="collaboration_preferences" label="collaboration preferences" />

      <div>
        <label className="text-xs lowercase text-foreground/60">media kit</label>
        <div className="mt-2">
          <label className="text-sm text-primary cursor-pointer lowercase">
            {p.media_kit_url ? "replace media kit" : "upload media kit (pdf)"}
            <input type="file" accept=".pdf,.zip" className="hidden" onChange={(e) => e.target.files?.[0] && uploadKit(e.target.files[0])} />
          </label>
        </div>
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
      {items.length === 0 && <div className="text-foreground/50">No notifications yet.</div>}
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

const InfluencerPortal = () => {
  return (
    <PortalLayout
      title="Influencer"
      nav={[
        { to: "/connect/influencer", label: "profile" },
        { to: "/connect/influencer/notifications", label: "notifications" },
      ]}
    >
      <Routes>
        <Route index element={<ProfileView />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="*" element={<Navigate to="/connect/influencer" replace />} />
      </Routes>
    </PortalLayout>
  );
};
export default InfluencerPortal;
