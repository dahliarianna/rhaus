import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { PortalLayout } from "@/components/connect/PortalLayout";
import { toast } from "sonner";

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
    draft: "bg-foreground/10",
    planning: "bg-blue-500/20 text-blue-400",
    outreach: "bg-purple-500/20 text-purple-400",
    active: "bg-orange-500/20 text-orange-400",
    wrap_up: "bg-yellow-500/20 text-yellow-400",
  };
  return <span className={`px-2 py-1 text-xs rounded ${colors[s] ?? "bg-foreground/10"}`}>{s.replace(/_/g, " ")}</span>;
};

const notify = async (user_id: string, title: string, message: string) => {
  await supabase.from("notifications").insert({ user_id, title, message });
};

const Influencers = () => {
  const [list, setList] = useState<any[]>([]);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const [selected, setSelected] = useState<any>(null);
  const [notes, setNotes] = useState<any[]>([]);
  const [newNote, setNewNote] = useState("");

  const load = () => {
    supabase.from("influencer_profiles").select("*").order("created_at", { ascending: false })
      .then(({ data }) => setList(data ?? []));
  };
  useEffect(load, []);

  const openProfile = async (p: any) => {
    setSelected(p);
    const { data } = await supabase.from("admin_notes").select("*").eq("target_user_id", p.user_id).order("created_at", { ascending: false });
    setNotes(data ?? []);
  };

  const setStatus = async (p: any, status: string) => {
    const { error } = await supabase.from("influencer_profiles").update({ status: status as any }).eq("id", p.id);
    if (error) return toast.error(error.message);
    await notify(p.user_id, `Profile ${status}`, `Your influencer profile has been ${status}.`);
    toast.success("Updated");
    load(); if (selected) openProfile({ ...p, status });
  };

  const addNote = async () => {
    if (!selected || !newNote.trim()) return;
    const { data: u } = await supabase.auth.getUser();
    const { error } = await supabase.from("admin_notes").insert({
      target_user_id: selected.user_id, target_type: "influencer", note: newNote, created_by: u.user?.id,
    });
    if (error) return toast.error(error.message);
    setNewNote(""); openProfile(selected);
  };

  const filtered = list.filter(l => {
    if (filter !== "all" && l.status !== filter) return false;
    if (q && !(`${l.display_name} ${l.location} ${(l.niches ?? []).join(" ")}`.toLowerCase().includes(q.toLowerCase()))) return false;
    return true;
  });

  return (
    <div>
      <h1 className="font-display text-3xl lowercase mb-6">influencers</h1>
      <div className="flex gap-3 mb-4">
        <input placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)}
          className="flex-1 px-3 py-2 rounded-md bg-background border border-foreground/15" />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 rounded-md bg-background border border-foreground/15">
          <option value="all">All</option><option value="pending">Pending</option>
          <option value="approved">Approved</option><option value="rejected">Rejected</option>
        </select>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {filtered.map(p => (
          <div key={p.id} className="border border-foreground/10 rounded-lg p-4 flex gap-3">
            <div className="w-12 h-12 rounded-full bg-foreground/10 overflow-hidden shrink-0">
              {p.photo_url && <img src={p.photo_url} className="w-full h-full object-cover" alt="" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="font-medium truncate">{p.display_name || "(no name)"}</div>
                <Status s={p.status} />
              </div>
              <div className="text-xs text-foreground/50 truncate">{p.location} · {p.follower_range}</div>
              <div className="text-xs text-foreground/60 mt-1 truncate">{(p.niches ?? []).join(", ")}</div>
              <div className="flex gap-2 mt-2 text-xs">
                <button onClick={() => openProfile(p)} className="text-primary lowercase">view</button>
                <button onClick={() => setStatus(p, "approved")} className="text-green-400 lowercase">approve</button>
                <button onClick={() => setStatus(p, "rejected")} className="text-red-400 lowercase">reject</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/70 z-50 grid place-items-center p-6" onClick={() => setSelected(null)}>
          <div className="bg-background border border-foreground/15 rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="font-display text-2xl">{selected.display_name}</div>
                <div className="text-sm text-foreground/60">{selected.location} · {selected.age_group}</div>
              </div>
              <button onClick={() => setSelected(null)} className="text-foreground/60">×</button>
            </div>
            <div className="text-sm whitespace-pre-wrap text-foreground/80">{selected.bio}</div>
            <div className="grid grid-cols-2 gap-2 mt-4 text-sm">
              <div><span className="text-foreground/50">IG:</span> {selected.instagram_handle}</div>
              <div><span className="text-foreground/50">TT:</span> {selected.tiktok_handle}</div>
              <div><span className="text-foreground/50">YT:</span> {selected.youtube_handle}</div>
              <div><span className="text-foreground/50">X:</span> {selected.x_handle}</div>
              <div><span className="text-foreground/50">Followers:</span> {selected.follower_range}</div>
              <div><span className="text-foreground/50">Engagement:</span> {selected.engagement_rate}%</div>
            </div>
            <div className="mt-4">
              <div className="text-xs lowercase text-foreground/50 mb-2">collab preferences</div>
              <div className="text-sm">{selected.collaboration_preferences}</div>
            </div>
            <hr className="my-5 border-foreground/10" />
            <div className="text-xs lowercase text-foreground/50 mb-2">internal notes (private)</div>
            <div className="flex gap-2 mb-3">
              <input value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder="Add a note…"
                className="flex-1 px-3 py-2 rounded-md bg-background border border-foreground/15" />
              <button onClick={addNote} className="bg-foreground text-background px-4 py-2 rounded-md text-sm lowercase">add</button>
            </div>
            <div className="flex flex-col gap-2">
              {notes.map((n) => (
                <div key={n.id} className="text-sm border border-foreground/10 rounded-md p-3">
                  <div>{n.note}</div>
                  <div className="text-xs text-foreground/40 mt-1">{new Date(n.created_at).toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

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

  const filtered = list.filter(b => !q || `${b.company_name} ${b.industry}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <h1 className="font-display text-3xl lowercase mb-6">brands</h1>
      <input placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)}
        className="w-full px-3 py-2 rounded-md bg-background border border-foreground/15 mb-4" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {filtered.map((b) => (
          <div key={b.id} className="border border-foreground/10 rounded-lg p-4 flex gap-3">
            <div className="w-12 h-12 rounded bg-foreground/10 overflow-hidden shrink-0">
              {b.logo_url && <img src={b.logo_url} className="w-full h-full object-cover" alt="" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="font-medium truncate">{b.company_name || "(no name)"}</div>
                <Status s={b.status} />
              </div>
              <div className="text-xs text-foreground/50">{b.industry} · {b.subscription_tier}</div>
              <div className="text-xs text-foreground/60 mt-1">budget: {b.budget_range}</div>
              <div className="flex gap-2 mt-2 text-xs">
                <button onClick={() => setStatus(b, "approved")} className="text-green-400 lowercase">approve</button>
                <button onClick={() => setStatus(b, "rejected")} className="text-red-400 lowercase">reject</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Proposals = () => {
  const [briefs, setBriefs] = useState<any[]>([]);
  const [influencers, setInfluencers] = useState<any[]>([]);
  const [selectedBrief, setSelectedBrief] = useState<any>(null);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [existing, setExisting] = useState<any[]>([]);

  const load = () => {
    supabase.from("campaign_briefs").select("*").order("created_at", { ascending: false }).then(({ data }) => setBriefs(data ?? []));
    supabase.from("influencer_profiles").select("*").eq("status", "approved").then(({ data }) => setInfluencers(data ?? []));
    supabase.from("proposals").select("*, proposal_influencers(*)").order("created_at", { ascending: false }).then(({ data }) => setExisting(data ?? []));
  };
  useEffect(load, []);

  const send = async () => {
    if (!selectedBrief || !title || picked.length === 0) return toast.error("Brief, title, and at least one influencer required");
    const { data: u } = await supabase.auth.getUser();
    const { data: prop, error } = await supabase.from("proposals").insert({
      brief_id: selectedBrief.id, brand_user_id: selectedBrief.brand_user_id,
      title, notes, status: "sent", created_by: u.user?.id,
    }).select().single();
    if (error || !prop) return toast.error(error?.message ?? "Failed");
    const links = picked.map(uid => ({ proposal_id: prop.id, influencer_user_id: uid }));
    await supabase.from("proposal_influencers").insert(links);
    await supabase.from("campaign_briefs").update({ status: "proposal_sent" }).eq("id", selectedBrief.id);
    await notify(selectedBrief.brand_user_id, "New proposal received", `"${title}" — review in your proposals tab.`);
    for (const uid of picked) await notify(uid, "You were matched to a campaign", `You're included in proposal "${title}".`);
    toast.success("Proposal sent");
    setSelectedBrief(null); setTitle(""); setNotes(""); setPicked([]); load();
  };

  return (
    <div>
      <h1 className="font-display text-3xl lowercase mb-6">proposals</h1>

      <div className="border border-foreground/10 rounded-xl p-6 mb-8">
        <div className="text-xs lowercase text-foreground/50 mb-3">build a new proposal</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <select value={selectedBrief?.id ?? ""} onChange={(e) => setSelectedBrief(briefs.find(b => b.id === e.target.value))}
            className="px-3 py-2 rounded-md bg-background border border-foreground/15">
            <option value="">Select a brief…</option>
            {briefs.map(b => <option key={b.id} value={b.id}>{b.title} ({b.status})</option>)}
          </select>
          <input placeholder="Proposal title" value={title} onChange={(e) => setTitle(e.target.value)}
            className="px-3 py-2 rounded-md bg-background border border-foreground/15" />
        </div>
        <textarea placeholder="Pitch notes for the brand…" value={notes} onChange={(e) => setNotes(e.target.value)} rows={3}
          className="w-full mt-3 px-3 py-2 rounded-md bg-background border border-foreground/15" />
        <div className="mt-4">
          <div className="text-xs lowercase text-foreground/50 mb-2">curate influencers</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-h-64 overflow-y-auto">
            {influencers.map(i => (
              <label key={i.id} className={`border rounded-md p-2 flex gap-2 cursor-pointer text-sm ${picked.includes(i.user_id) ? "border-primary bg-primary/5" : "border-foreground/10"}`}>
                <input type="checkbox" checked={picked.includes(i.user_id)}
                  onChange={(e) => setPicked(e.target.checked ? [...picked, i.user_id] : picked.filter(x => x !== i.user_id))} />
                <div className="min-w-0">
                  <div className="truncate">{i.display_name}</div>
                  <div className="text-xs text-foreground/50 truncate">{i.follower_range}</div>
                </div>
              </label>
            ))}
          </div>
        </div>
        <button onClick={send} className="mt-4 bg-foreground text-background px-5 py-2.5 rounded-full text-sm lowercase">
          send proposal to brand
        </button>
      </div>

      <div className="text-xs lowercase text-foreground/50 mb-2">existing proposals</div>
      <div className="flex flex-col gap-2">
        {existing.map(p => (
          <div key={p.id} className="border border-foreground/10 rounded-lg p-4 flex justify-between items-center">
            <div>
              <div className="font-medium">{p.title}</div>
              <div className="text-xs text-foreground/50">{p.proposal_influencers?.length ?? 0} influencers</div>
            </div>
            <Status s={p.status} />
          </div>
        ))}
      </div>
    </div>
  );
};

const Kanban = () => {
  const COLS = ["planning", "outreach", "active", "wrap_up", "complete"] as const;
  const [items, setItems] = useState<any[]>([]);
  const load = () => { supabase.from("campaigns").select("*").order("created_at", { ascending: false }).then(({ data }) => setItems(data ?? [])); };
  useEffect(load, []);

  const move = async (id: string, status: string) => {
    await supabase.from("campaigns").update({ kanban_status: status as any }).eq("id", id);
    load();
  };

  return (
    <div>
      <h1 className="font-display text-3xl lowercase mb-6">campaign board</h1>
      {items.length === 0 && <div className="text-foreground/50 mb-4">No campaigns yet. They're created automatically when proposals are approved (or add manually below).</div>}
      <div className="grid grid-cols-5 gap-3">
        {COLS.map(col => (
          <div key={col} className="border border-foreground/10 rounded-lg p-3 min-h-[200px]">
            <div className="text-xs lowercase text-foreground/50 mb-3">{col.replace(/_/g, " ")}</div>
            <div className="flex flex-col gap-2">
              {items.filter(i => i.kanban_status === col).map(i => (
                <div key={i.id} className="border border-foreground/10 rounded p-2 text-sm">
                  <div className="truncate">{i.title}</div>
                  <select value={i.kanban_status} onChange={(e) => move(i.id, e.target.value)}
                    className="mt-2 w-full text-xs bg-background border border-foreground/10 rounded px-1 py-0.5">
                    {COLS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AdminPortal = () => (
  <PortalLayout title="Admin" nav={[
    { to: "/connect/admin", label: "influencers" },
    { to: "/connect/admin/brands", label: "brands" },
    { to: "/connect/admin/proposals", label: "proposals" },
    { to: "/connect/admin/kanban", label: "campaign board" },
  ]}>
    <Routes>
      <Route index element={<Influencers />} />
      <Route path="brands" element={<Brands />} />
      <Route path="proposals" element={<Proposals />} />
      <Route path="kanban" element={<Kanban />} />
      <Route path="*" element={<Navigate to="/connect/admin" replace />} />
    </Routes>
  </PortalLayout>
);
export default AdminPortal;
