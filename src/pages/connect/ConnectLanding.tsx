import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Building2,
  Users,
  FileText,
  Briefcase,
  Activity,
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
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const ConnectLanding = () => {
  const { user, role, loading } = useAuth();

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
              [ revenhaus connect ]
            </div>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight">
              Where brands meet <br />
              creators that <em className="italic text-primary">actually convert</em>.
            </h1>
            <p className="mt-7 text-base md:text-lg text-muted-foreground max-w-2xl">
              Briefs in. Campaigns out. The connect platform built around the only metric that matters — performance.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/connect/auth?role=brand"
                className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-full text-sm font-medium hover:shadow-gold transition-shadow"
              >
                I'm a brand <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              </Link>
              <Link
                to="/connect/auth?role=influencer"
                className="inline-flex items-center gap-2 border border-border/60 px-6 py-3.5 rounded-full text-sm hover:border-primary hover:text-primary transition-colors"
              >
                I'm a creator <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Creator marquee — animated visual replacing banner video */}
        {/* <div className="relative mt-16 md:mt-20">
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          <PortraitRow direction={1} />
          <PortraitRow direction={-1} offset={6} />
          <PortraitRow direction={1} offset={12} />
        </div> */}
      </section>

      {/* FOR BRANDS / FOR CREATORS */}
      <section className="py-20 border-t border-border/30">
        <div className="container mx-auto px-6">
          <div className="font-mono text-xs tracking-spaced text-muted-foreground mb-4">[ Two sides. One engine. ]</div>
          <h2 className="font-display text-4xl md:text-6xl leading-[0.95] mb-14 max-w-3xl">
            Built for the <em className="italic text-primary">work</em>, not the spreadsheet.
          </h2>

          <div className="grid lg:grid-cols-2 gap-5">
            {/* For brands */}
            <motion.div
              whileHover={{ y: -4 }}
              className="relative border border-border/40 rounded-3xl p-8 md:p-10 bg-card overflow-hidden group"
            >
              <div className="relative">
                <Building2 className="w-7 h-7 text-primary mb-6" />
                <div className="font-display text-3xl mb-3">For Brands</div>
                <p className="text-sm text-muted-foreground mb-6 max-w-md">
                  Submit a brief. Get a curated creator package back. Run the campaign. Track every dollar. No spray-and-pray.
                </p>
                <ul className="flex flex-col gap-2.5 text-sm">
                  {[
                    { I: FileText, t: "Guided brief builder" },
                    { I: Sparkles, t: "Curated creator shortlists" },
                    { I: Briefcase, t: "Campaign workspace + kanban" },
                    { I: Activity, t: "Live ROAS dashboard" },
                  ].map((f) => (
                    <li key={f.t} className="flex items-center gap-2.5 text-foreground/80">
                      <f.I className="w-4 h-4 text-primary shrink-0" /> {f.t}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/connect/auth?role=brand"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                >
                  Start a brief <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* For creators */}
            <motion.div
              whileHover={{ y: -4 }}
              className="relative border border-border/40 rounded-3xl p-8 md:p-10 bg-card overflow-hidden group"
            >
              <div className="relative">
                <Users className="w-7 h-7 text-primary mb-6" />
                <div className="font-display text-3xl mb-3">For Creators</div>
                <p className="text-sm text-muted-foreground mb-6 max-w-md">
                  Apply once. Get matched to paid campaigns the agency thinks you'll crush. No cold DMs.
                </p>
                <ul className="flex flex-col gap-2.5 text-sm">
                  {[
                    { I: Target, t: "Auto-generated media kit" },
                    { I: Sparkles, t: "Agency-backed pitches to brands" },
                    { I: DollarSign, t: "Earnings & payout tracking" },
                    { I: Activity, t: "Campaign messaging in-app" },
                  ].map((f) => (
                    <li key={f.t} className="flex items-center gap-2.5 text-foreground/80">
                      <f.I className="w-4 h-4 text-primary shrink-0" /> {f.t}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/connect/auth?role=influencer"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                >
                  Join the network <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 border-t border-border/30">
        <div className="container mx-auto px-6">
          <div className="font-mono text-xs tracking-spaced text-muted-foreground mb-4">[ Flow ]</div>
          <h2 className="font-display text-4xl md:text-6xl leading-[0.95] mb-14 max-w-3xl">
            From apply <em className="italic text-primary">→ paid</em>, in four moves.
          </h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { n: "01", t: "Apply", b: "Brands & creators apply. The agency vets every account." },
              { n: "02", t: "Match", b: "We curate creators against each brief — no spray-and-pray." },
              { n: "03", t: "Run", b: "Approve creators, ship content, track everything in-app." },
              { n: "04", t: "Report", b: "Performance, payouts and ROAS — all in one workspace." },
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
                <div className="font-display text-2xl mb-2">{s.t}</div>
                <p className="text-sm text-muted-foreground">{s.b}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 border-t border-border/30 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <h3 className="font-display text-5xl md:text-7xl leading-[0.95] mb-10">
            Ready to <em className="italic text-primary">connect</em>?
          </h3>
          <Link
            to="/connect/auth"
            className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-4 rounded-full text-sm font-medium hover:shadow-gold transition-shadow"
          >
            Create your account <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ConnectLanding;
