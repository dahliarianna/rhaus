import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Building2,
  Users,
  Search,
  FileText,
  Send,
  Briefcase,
  CreditCard,
  Activity,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";
import ConnectNavbar from "@/components/connect/ConnectNavbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useAuth } from "@/contexts/ConnectAuth";

const features = [
  { icon: Search, title: "Discovery", body: "Filter creators by niche, platform, reach, audience and engagement." },
  { icon: FileText, title: "Briefs", body: "Submit campaign briefs in a guided builder — goals, deliverables, budget." },
  { icon: Send, title: "Curated proposals", body: "Receive hand-picked creator packages with agency pitch notes." },
  { icon: Briefcase, title: "Campaigns", body: "Track every campaign from kickoff to wrap with a clear timeline." },
  { icon: Sparkles, title: "Auto media kits", body: "Creator profiles render into shareable media kits — no design work." },
  { icon: CreditCard, title: "Payouts", body: "Centralized invoicing and creator payouts with full visibility." },
  { icon: Activity, title: "Analytics", body: "Impressions, engagement, spend and ROAS per creator and campaign." },
  { icon: MessageSquare, title: "Messaging", body: "Threaded comms between brand, creator and the agency." },
];

const steps = [
  { n: "01", t: "Apply", b: "Brands and creators apply. The agency vets every account." },
  { n: "02", t: "Get matched", b: "We curate creators against each brief — no spray-and-pray." },
  { n: "03", t: "Run campaign", b: "Approve creators, brief them, ship content, track in-app." },
  { n: "04", t: "Track ROAS", b: "Performance, payouts and reporting — all in one place." },
];

const faqs = [
  { q: "Who is Revenhaus Connect for?", a: "High-ticket brands that want curated creator partnerships, and creators who want serious paid work without the cold-DM grind." },
  { q: "How is this different from a creator marketplace?", a: "It's not self-serve. Every match is curated by the Revenhaus team — the same team behind our 4x+ ROAS campaigns." },
  { q: "Do creators pay to join?", a: "No. Creators apply for free. Brands subscribe by tier." },
  { q: "How long does approval take?", a: "Most accounts are reviewed within 48 hours." },
  { q: "Can I still work with Revenhaus on full-service campaigns?", a: "Yes — Connect is the operating layer underneath our agency work. Existing clients get access by default." },
];

const ConnectLanding = () => {
  const { user, role, loading } = useAuth();

  // Signed-in users with a role get sent straight to their portal.
  if (!loading && user && role) {
    return <Navigate to={`/connect/${role}`} replace />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">

      <SEO
        title="Revenhaus Connect — Creator + Brand Operating System"
        description="The curated creator marketplace and campaign workspace behind Revenhaus's 4x+ ROAS campaigns. For high-ticket brands and serious creators."
        path="/connect"
      />
      <ConnectNavbar />

      {/* Continue bar for signed-in users */}
      {user && role && (
        <div className="fixed top-[68px] inset-x-0 z-40 bg-primary text-primary-foreground">
          <div className="container mx-auto px-6 py-2.5 flex items-center justify-between text-sm">
            <span className="lowercase">you're signed in as {role}</span>
            <Link
              to={`/connect/${role}`}
              className="inline-flex items-center gap-1.5 lowercase font-medium hover:underline"
            >
              continue to your portal <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* HERO */}
      <section className="relative pt-40 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.12),transparent_60%)] pointer-events-none" />
        <div className="container mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-2 mb-6 font-mono-display text-xs lowercase tracking-spaced text-foreground/50">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              [ revenhaus connect — now open ]
            </div>
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.9] lowercase tracking-tight">
              the operating system <br />
              behind <em className="italic text-primary">4x+ roas</em> <br />
              creator campaigns.
            </h1>
            <p className="mt-8 text-lg md:text-xl text-foreground/70 max-w-2xl">
              A curated workspace for brands and creators — discovery, briefs, proposals, campaigns,
              payouts and analytics. Powered by the Revenhaus agency team.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                to="/connect/auth"
                className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 rounded-full lowercase text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                get started <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              </Link>
              <Link
                to="/connect/auth?mode=signin"
                className="inline-flex items-center gap-2 border border-foreground/20 px-6 py-3.5 rounded-full lowercase text-sm hover:border-foreground transition-colors"
              >
                sign in
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHAT IT IS — 3-up */}
      <section className="py-20 border-t border-foreground/10">
        <div className="container mx-auto px-6">
          <div className="font-mono-display text-xs lowercase tracking-spaced text-foreground/50 mb-4">[ what it is ]</div>
          <h2 className="font-display text-4xl md:text-6xl lowercase leading-[0.95] mb-14 max-w-3xl">
            one platform. <em className="italic text-primary">three sides</em> of the campaign.
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { I: Users, t: "for creators", b: "Build a profile, get matched to paid brand briefs, manage proposals and earnings in one place. No cold DMs." },
              { I: Building2, t: "for brands", b: "Skip the spreadsheets. Submit a brief, get a curated creator package back, and run the campaign without juggling 10 tools." },
              { I: Sparkles, t: "for ops", b: "The Revenhaus team uses the same workspace to curate, broker and report — so nothing falls through the cracks." },
            ].map((c) => (
              <div key={c.t} className="border border-foreground/10 rounded-2xl p-7 hover:border-primary/40 transition-colors">
                <c.I className="w-6 h-6 text-primary mb-5" />
                <div className="font-display text-2xl lowercase mb-2">{c.t}</div>
                <p className="text-sm text-foreground/65 leading-relaxed">{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — timeline */}
      <section className="py-20 border-t border-foreground/10 bg-foreground/[0.02]">
        <div className="container mx-auto px-6">
          <div className="font-mono-display text-xs lowercase tracking-spaced text-foreground/50 mb-4">[ how it works ]</div>
          <h2 className="font-display text-4xl md:text-6xl lowercase leading-[0.95] mb-14 max-w-3xl">
            from apply <em className="italic text-primary">→ paid</em> in four steps.
          </h2>
          <div className="grid md:grid-cols-4 gap-px bg-foreground/10 border border-foreground/10 rounded-2xl overflow-hidden">
            {steps.map((s) => (
              <div key={s.n} className="bg-background p-7">
                <div className="font-mono text-xs text-primary mb-4">{s.n}</div>
                <div className="font-display text-2xl lowercase mb-2">{s.t}</div>
                <p className="text-sm text-foreground/60">{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE BENTO */}
      <section className="py-20 border-t border-foreground/10">
        <div className="container mx-auto px-6">
          <div className="font-mono-display text-xs lowercase tracking-spaced text-foreground/50 mb-4">[ what's inside ]</div>
          <h2 className="font-display text-4xl md:text-6xl lowercase leading-[0.95] mb-14 max-w-3xl">
            everything you need. <em className="italic text-primary">nothing you don't.</em>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((f) => (
              <div key={f.title} className="border border-foreground/10 rounded-xl p-5 hover:bg-foreground/[0.03] transition-colors">
                <f.icon className="w-5 h-5 text-primary mb-4" />
                <div className="font-display text-lg lowercase mb-1.5">{f.title}</div>
                <p className="text-xs text-foreground/60 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF STRIP */}
      <section className="py-24 border-t border-foreground/10 bg-foreground text-background">
        <div className="container mx-auto px-6 text-center">
          <div className="font-display text-7xl md:text-9xl lowercase leading-none">
            4x+ <em className="italic text-primary">roas</em>
          </div>
          <p className="mt-6 max-w-2xl mx-auto text-background/70 text-lg">
            The platform behind the campaigns that built Revenhaus's reputation. Now open to the
            creators and brands who want a shot at the same numbers.
          </p>
        </div>
      </section>

      {/* ROLE-AWARE CTA */}
      <section className="py-24 border-t border-foreground/10">
        <div className="container mx-auto px-6">
          <div className="font-mono-display text-xs lowercase tracking-spaced text-foreground/50 mb-4 text-center">
            [ pick your side ]
          </div>
          <h2 className="font-display text-4xl md:text-6xl lowercase leading-[0.95] mb-14 text-center">
            are you a <em className="italic text-primary">creator</em> or a <em className="italic text-primary">brand</em>?
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { I: Users, t: "i'm a creator", b: "Get matched to paid brand campaigns curated by the agency team.", to: "/connect/auth?role=influencer" },
              { I: Building2, t: "i'm a brand", b: "Submit your first brief and get a curated creator package back.", to: "/connect/auth?role=brand" },
            ].map((c) => (
              <Link
                key={c.t}
                to={c.to}
                className="group relative border border-foreground/15 rounded-2xl p-10 hover:border-primary hover:bg-primary/5 transition-colors overflow-hidden"
              >
                <c.I className="w-8 h-8 text-primary mb-6" />
                <div className="font-display text-3xl lowercase mb-2">{c.t}</div>
                <p className="text-sm text-foreground/65 mb-8">{c.b}</p>
                <div className="inline-flex items-center gap-2 text-sm lowercase font-medium">
                  get started <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 border-t border-foreground/10">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="font-mono-display text-xs lowercase tracking-spaced text-foreground/50 mb-4">[ faq ]</div>
          <h2 className="font-display text-4xl md:text-6xl lowercase leading-[0.95] mb-12">
            common <em className="italic text-primary">questions</em>.
          </h2>
          <div className="divide-y divide-foreground/10 border-y border-foreground/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="font-display text-xl lowercase pr-4">{f.q}</span>
                  <span className="text-primary text-2xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-foreground/65 text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 border-t border-foreground/10 bg-foreground/[0.02]">
        <div className="container mx-auto px-6 text-center">
          <h3 className="font-display text-5xl md:text-7xl lowercase leading-[0.95] mb-8">
            ready to <em className="italic text-primary">connect</em>?
          </h3>
          <Link
            to="/connect/auth"
            className="group inline-flex items-center gap-2 bg-foreground text-background px-7 py-4 rounded-full lowercase text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            create your account <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ConnectLanding;
