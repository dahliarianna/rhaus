import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/ConnectAuth";
import { PageHeader } from "@/components/connect/PageHeader";
import { SectionCard } from "@/components/connect/SectionCard";
import { StatusPill } from "@/components/connect/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Instagram,
  Music2,
  Youtube,
  Twitter,
  MapPin,
  Sparkles,
  Users,
  TrendingUp,
  Printer,
  ArrowLeft,
} from "lucide-react";

const SOCIALS = [
  { k: "instagram_handle", l: "Instagram", I: Instagram, url: (h: string) => `https://instagram.com/${h}` },
  { k: "tiktok_handle", l: "TikTok", I: Music2, url: (h: string) => `https://tiktok.com/@${h}` },
  { k: "youtube_handle", l: "YouTube", I: Youtube, url: (h: string) => `https://youtube.com/@${h}` },
  { k: "x_handle", l: "X / Twitter", I: Twitter, url: (h: string) => `https://x.com/${h}` },
];

const MediaKitPreview = () => {
  const { user } = useAuth();
  const [p, setP] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("influencer_profiles")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        setP(data);
        setLoading(false);
      });
  }, [user]);

  if (loading) {
    return (
      <div>
        <PageHeader eyebrow="media kit" title="preview" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!p) {
    return (
      <div>
        <PageHeader eyebrow="media kit" title="preview" />
        <div className="border border-foreground/10 rounded-xl p-10 text-center text-foreground/60">
          Fill out your profile first to generate your media kit.
        </div>
      </div>
    );
  }

  const socials = SOCIALS.filter((s) => p[s.k]);

  return (
    <div className="pb-20">
      <div className="flex items-center justify-between mb-6 print:hidden">
        <Link
          to="/connect/influencer/profile"
          className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground lowercase"
        >
          <ArrowLeft className="w-4 h-4" /> back to profile
        </Link>
        <Button onClick={() => window.print()} className="gap-2 rounded-full lowercase">
          <Printer className="w-4 h-4" /> print / save as pdf
        </Button>
      </div>

      <div className="border border-foreground/10 rounded-2xl overflow-hidden bg-background print:border-0 print:rounded-none">
        {/* Hero */}
        <div className="relative bg-gradient-to-br from-primary/20 via-background to-background p-10 md:p-14 border-b border-foreground/10">
          <div className="font-mono-display text-[10px] uppercase tracking-spaced text-foreground/50 mb-6">
            [ media kit · revenhaus connect ]
          </div>
          <div className="flex flex-col md:flex-row md:items-end gap-8">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-background shadow-2xl shrink-0 bg-foreground/5">
              {p.photo_url ? (
                <img src={p.photo_url} alt={p.display_name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full grid place-items-center text-foreground/30 text-3xl font-display">
                  {(p.display_name ?? "?").slice(0, 1)}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-display text-5xl md:text-7xl lowercase leading-[0.95] tracking-tight">
                {p.display_name ?? "Unnamed Creator"}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-foreground/60">
                {p.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> {p.location}
                  </span>
                )}
                {p.availability && <StatusPill status={p.availability} />}
                {p.status && <StatusPill status={p.status} />}
              </div>
              {(p.niches?.length ?? 0) > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.niches.map((n: string) => (
                    <span
                      key={n}
                      className="px-3 py-1 text-xs rounded-full bg-foreground text-background lowercase"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-foreground/10 border-b border-foreground/10">
          {[
            { I: Users, l: "reach", v: p.follower_range ?? "—" },
            { I: TrendingUp, l: "engagement", v: p.engagement_rate != null ? `${p.engagement_rate}%` : "—" },
            { I: Sparkles, l: "age group", v: p.age_group ?? "—" },
            { I: Users, l: "platforms", v: socials.length },
          ].map((s) => (
            <div key={s.l} className="bg-background p-6">
              <s.I className="w-4 h-4 text-primary mb-3" />
              <div className="text-[10px] font-mono uppercase tracking-spaced text-foreground/50">
                {s.l}
              </div>
              <div className="font-display text-2xl md:text-3xl lowercase mt-1">{s.v}</div>
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="p-10 md:p-14 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-10">
            {p.bio && (
              <section>
                <div className="font-mono-display text-[10px] uppercase tracking-spaced text-foreground/50 mb-3">
                  [ about ]
                </div>
                <p className="font-display text-2xl md:text-3xl lowercase leading-snug">{p.bio}</p>
              </section>
            )}

            {p.collaboration_preferences && (
              <section>
                <div className="font-mono-display text-[10px] uppercase tracking-spaced text-foreground/50 mb-3">
                  [ collaboration ]
                </div>
                <p className="text-foreground/75 leading-relaxed">{p.collaboration_preferences}</p>
              </section>
            )}

            {p.audience_demographics && Object.values(p.audience_demographics).some(Boolean) && (
              <section>
                <div className="font-mono-display text-[10px] uppercase tracking-spaced text-foreground/50 mb-3">
                  [ audience ]
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(p.audience_demographics)
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <div key={k} className="border border-foreground/10 rounded-lg p-4">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/50">
                          {k.replace(/_/g, " ")}
                        </div>
                        <div className="mt-1 text-sm font-medium">{String(v)}</div>
                      </div>
                    ))}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-6">
            <SectionCard title="channels">
              {socials.length === 0 ? (
                <div className="text-sm text-foreground/50">No social handles added yet.</div>
              ) : (
                <ul className="flex flex-col gap-3">
                  {socials.map((s) => (
                    <li key={s.k}>
                      <a
                        href={s.url(p[s.k])}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 text-sm hover:text-primary"
                      >
                        <s.I className="w-4 h-4" />
                        <span className="flex-1">{s.l}</span>
                        <span className="text-foreground/50">@{p[s.k]}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </SectionCard>

            <SectionCard title="contact">
              <div className="text-sm text-foreground/70">
                Inquiries via Revenhaus Connect.<br />
                <a href="mailto:support@revenhaus.co" className="text-primary hover:underline">
                  support@revenhaus.co
                </a>
              </div>
            </SectionCard>
          </aside>
        </div>

        <div className="px-10 md:px-14 py-6 border-t border-foreground/10 flex items-center justify-between text-[10px] font-mono uppercase tracking-spaced text-foreground/40">
          <span>powered by revenhaus connect</span>
          <span>revenhaus.co/connect</span>
        </div>
      </div>
    </div>
  );
};

export default MediaKitPreview;
