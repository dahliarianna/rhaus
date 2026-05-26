import { Link, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Sparkles,
  Building2,
  Users,
  FileText,
  Send,
  Briefcase,
  CreditCard,
  Activity,
  Zap,
  TrendingUp,
  Target,
  DollarSign,
} from "lucide-react";
import ConnectNavbar from "@/components/connect/ConnectNavbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useAuth } from "@/contexts/ConnectAuth";

// Creator portrait marquee — uses Unsplash for placeholders so it works without uploading anything.
const CREATOR_AVATARS = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&h=200&fit=crop&crop=face",
];

const ACTIVITY = [
  { icon: FileText, txt: "halonutrition.co submitted a brief", t: "2m" },
  { icon: Sparkles, txt: "@ariarossi matched to skincare campaign", t: "5m" },
  { icon: TrendingUp, txt: "atlas apparel hit 5.4x roas", t: "11m" },
  { icon: DollarSign, txt: "payout cleared — $3,800 to @jordan.maven", t: "18m" },
  { icon: Send, txt: "northstar coffee approved proposal", t: "27m" },
  { icon: Users, txt: "+12 new creators joined this week", t: "1h" },
];

const PortraitRow = ({ direction = 1, offset = 0 }: { direction?: 1 | -1; offset?: number }) => {
  const items = [...CREATOR_AVATARS, ...CREATOR_AVATARS];
  return (
    <div className="overflow-hidden py-2">
      <motion.div
        className="flex gap-3"
        animate={{ x: direction === 1 ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration: 40 + offset, repeat: Infinity, ease: "linear" }}
      >
        {items.map((src, i) => (
          <div
            key={i}
            className="relative shrink-0 w-28 h-36 md:w-32 md:h-44 rounded-xl overflow-hidden border border-border/40 group"
          >
            <img src={src} alt="" loading="lazy" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-2 left-2 right-2 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))]" />
              <span className="text-[9px] font-mono uppercase tracking-wider text-foreground/80">live</span>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const ConnectLanding = () => {
  const { user, role, loading } = useAuth();
  const [activityIdx, setActivityIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActivityIdx((i) => (i + 1) % ACTIVITY.length), 2400);
    return () => clearInterval(t);
  }, []);

  if (!loading && user && role) {
    return <Navigate to={`/connect/${role}`} replace />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Revenhaus Connect — Where Brands Meet High-Converting Creators"
        description="The connect platform pairing high-ticket brands with creators that actually convert. Briefs in, campaigns out."
        path="/connect"
      />

      <ConnectNavbar />

      {/* Continue bar */}
      {user && role && (
        <div className="fixed top-[68px] inset-x-0 z-40 bg-primary text-primary-foreground">
          <div className="container mx-auto px-6 py-2.5 flex items-center justify-between text-sm">
            <span className="lowercase">you're signed in as {role}</span>
            <Link to={`/connect/${role}`} className="inline-flex items-center gap-1.5 lowercase font-medium hover:underline">
              continue to your portal <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* HERO with animated creator marquee */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden">
        {/* aurora */}
        <motion.div
          aria-hidden
          className="absolute -top-40 -left-32 w-[700px] h-[700px] rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--primary)), transparent 70%)" }}
          animate={{ x: [0, 80, -30, 0], y: [0, 50, -40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute -bottom-32 -right-20 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--pink-light)), transparent 70%)" }}
          animate={{ x: [0, -60, 40, 0], y: [0, -40, 50, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* grid */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--foreground)/0.06)_1px,transparent_0)] [background-size:32px_32px] pointer-events-none" />

        <div className="container mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-2 mb-6 font-mono text-xs lowercase tracking-spaced text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_hsl(var(--primary))]" />
              [ revenhaus connect — live network ]
            </div>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] lowercase tracking-tight">
              where brands meet <br />
              creators that <em className="italic text-primary">actually convert</em>.
            </h1>
            <p className="mt-7 text-base md:text-lg text-muted-foreground max-w-2xl">
              briefs in. campaigns out. the connect platform built around the only metric that matters — performance.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/connect/auth?role=brand"
                className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-full lowercase text-sm font-medium hover:shadow-gold transition-shadow"
              >
                i'm a brand <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              </Link>
              <Link
                to="/connect/auth?role=influencer"
                className="inline-flex items-center gap-2 border border-border/60 px-6 py-3.5 rounded-full lowercase text-sm hover:border-primary hover:text-primary transition-colors"
              >
                i'm a creator <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Creator marquee — animated visual replacing banner video */}
        <div className="relative mt-16 md:mt-20">
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          <PortraitRow direction={1} />
          <PortraitRow direction={-1} offset={6} />
          <PortraitRow direction={1} offset={12} />

          {/* floating live chips */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute top-4 right-8 hidden md:flex items-center gap-2 bg-card/90 border border-border/50 rounded-full px-3 py-1.5 backdrop-blur-sm"
          >
            <Zap className="w-3 h-3 text-primary" />
            <span className="text-[10px] font-mono uppercase tracking-wider text-foreground">brief matched</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="absolute bottom-6 left-8 hidden md:flex items-center gap-2 bg-card/90 border border-border/50 rounded-full px-3 py-1.5 backdrop-blur-sm"
          >
            <DollarSign className="w-3 h-3 text-primary" />
            <span className="text-[10px] font-mono uppercase tracking-wider text-foreground">payout cleared</span>
          </motion.div>
        </div>
      </section>

      {/* FOR BRANDS / FOR CREATORS */}
      <section className="py-20 border-t border-border/30">
        <div className="container mx-auto px-6">
          <div className="font-mono text-xs lowercase tracking-spaced text-muted-foreground mb-4">[ two sides. one engine. ]</div>
          <h2 className="font-display text-4xl md:text-6xl lowercase leading-[0.95] mb-14 max-w-3xl">
            built for the <em className="italic text-primary">work</em>, not the spreadsheet.
          </h2>

          <div className="grid lg:grid-cols-2 gap-5">
            {/* For brands */}
            <motion.div
              whileHover={{ y: -4 }}
              className="relative border border-border/40 rounded-3xl p-8 md:p-10 bg-card overflow-hidden group"
            >
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-colors" />
              <div className="relative">
                <Building2 className="w-7 h-7 text-primary mb-6" />
                <div className="font-display text-3xl lowercase mb-3">for brands</div>
                <p className="text-sm text-muted-foreground mb-6 max-w-md">
                  submit a brief. get a curated creator package back. run the campaign. track every dollar. no spray-and-pray.
                </p>
                <ul className="flex flex-col gap-2.5 text-sm">
                  {[
                    { I: FileText, t: "guided brief builder" },
                    { I: Sparkles, t: "curated creator shortlists" },
                    { I: Briefcase, t: "campaign workspace + kanban" },
                    { I: Activity, t: "live ROAS dashboard" },
                  ].map((f) => (
                    <li key={f.t} className="flex items-center gap-2.5 text-foreground/80">
                      <f.I className="w-4 h-4 text-primary shrink-0" /> {f.t}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/connect/auth?role=brand"
                  className="mt-8 inline-flex items-center gap-2 text-sm lowercase font-medium text-primary hover:gap-3 transition-all"
                >
                  start a brief <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* For creators */}
            <motion.div
              whileHover={{ y: -4 }}
              className="relative border border-border/40 rounded-3xl p-8 md:p-10 bg-card overflow-hidden group"
            >
              <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-colors" />
              <div className="relative">
                <Users className="w-7 h-7 text-primary mb-6" />
                <div className="font-display text-3xl lowercase mb-3">for creators</div>
                <p className="text-sm text-muted-foreground mb-6 max-w-md">
                  apply once. get matched to paid campaigns the agency thinks you'll crush. no cold dms.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <Stat v="$2.8k" k="avg payout" />
                  <Stat v="6 days" k="to first deal" />
                </div>
                <ul className="flex flex-col gap-2.5 text-sm">
                  <li className="flex items-center gap-2.5 text-foreground/80"><Target className="w-4 h-4 text-primary" /> auto-generated media kit</li>
                  <li className="flex items-center gap-2.5 text-foreground/80"><DollarSign className="w-4 h-4 text-primary" /> earnings & payout tracking</li>
                </ul>
                <Link
                  to="/connect/auth?role=influencer"
                  className="mt-8 inline-flex items-center gap-2 text-sm lowercase font-medium text-primary hover:gap-3 transition-all"
                >
                  join the network <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LIVE NETWORK FEED */}
      <section className="py-20 border-t border-border/30">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="font-mono text-xs lowercase tracking-spaced text-muted-foreground mb-4">[ live network ]</div>
              <h2 className="font-display text-4xl md:text-5xl lowercase leading-[0.95]">
                always <em className="italic text-primary">moving</em>.
              </h2>
              <p className="mt-5 text-muted-foreground text-sm max-w-md">
                a real-time feed of briefs, matches, approvals and payouts flowing through the platform right now.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-3 max-w-md">
                <Stat v="1.2k+" k="creators" />
                <Stat v="340" k="campaigns" />
                <Stat v="4.6x" k="avg roas" />
              </div>
            </div>

            <div className="relative border border-border/40 rounded-2xl bg-card overflow-hidden">
              <div className="px-5 py-3 border-b border-border/40 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[10px] font-mono uppercase tracking-spaced text-muted-foreground">live activity</span>
              </div>
              <div className="p-2 max-h-[360px] overflow-hidden">
                <AnimatePresence initial={false}>
                  {ACTIVITY.map((a, i) => {
                    const I = a.icon;
                    const isActive = i === activityIdx;
                    return (
                      <motion.div
                        key={a.txt}
                        initial={{ opacity: 0.4 }}
                        animate={{ opacity: isActive ? 1 : 0.5, scale: isActive ? 1 : 0.99 }}
                        transition={{ duration: 0.4 }}
                        className={`flex items-center gap-3 px-3 py-3 rounded-lg ${isActive ? "bg-primary/10 border border-primary/30" : "border border-transparent"}`}
                      >
                        <div className="w-8 h-8 rounded-full grid place-items-center bg-secondary text-primary shrink-0">
                          <I className="w-3.5 h-3.5" />
                        </div>
                        <div className="text-sm text-foreground/90 flex-1 truncate">{a.txt}</div>
                        <div className="text-[10px] font-mono uppercase text-muted-foreground">{a.t}</div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 border-t border-border/30">
        <div className="container mx-auto px-6">
          <div className="font-mono text-xs lowercase tracking-spaced text-muted-foreground mb-4">[ flow ]</div>
          <h2 className="font-display text-4xl md:text-6xl lowercase leading-[0.95] mb-14 max-w-3xl">
            from apply <em className="italic text-primary">→ paid</em>, in four moves.
          </h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { n: "01", t: "apply", b: "brands & creators apply. the agency vets every account." },
              { n: "02", t: "match", b: "we curate creators against each brief — no spray-and-pray." },
              { n: "03", t: "run", b: "approve creators, ship content, track everything in-app." },
              { n: "04", t: "report", b: "performance, payouts and roas — all in one workspace." },
            ].map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="border border-border/40 rounded-2xl p-6 bg-card hover:border-primary/50 transition-colors"
              >
                <div className="font-mono text-xs text-primary mb-3">{s.n}</div>
                <div className="font-display text-2xl lowercase mb-2">{s.t}</div>
                <p className="text-sm text-muted-foreground">{s.b}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 border-t border-border/30 relative overflow-hidden">
        <motion.div
          aria-hidden
          className="absolute inset-0 opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle at center, hsl(var(--primary)), transparent 60%)" }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <div className="relative container mx-auto px-6 text-center">
          <h3 className="font-display text-5xl md:text-7xl lowercase leading-[0.95] mb-3">
            ready to <em className="italic text-primary">connect</em>?
          </h3>
          <p className="text-muted-foreground mb-10 max-w-lg mx-auto">
            create your account in 30 seconds. get matched within 48 hours.
          </p>
          <Link
            to="/connect/auth"
            className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-4 rounded-full lowercase text-sm font-medium hover:shadow-gold transition-shadow"
          >
            create your account <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const Stat = ({ v, k }: { v: string; k: string }) => (
  <div className="border border-border/40 rounded-lg p-3 bg-card/60">
    <div className="font-display text-2xl text-primary leading-none">{v}</div>
    <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mt-1.5">{k}</div>
  </div>
);

export default ConnectLanding;
