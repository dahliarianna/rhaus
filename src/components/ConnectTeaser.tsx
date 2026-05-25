import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Users, Building2 } from "lucide-react";

const ConnectTeaser = () => {
  return (
    <section id="connect" className="py-24 md:py-32 border-t border-foreground/10 bg-foreground/[0.02]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-10 items-end"
        >
          <div className="lg:col-span-7">
            <div className="font-mono-display text-xs lowercase tracking-spaced text-foreground/50 mb-4">
              [ revenhaus connect ]
            </div>
            <h2 className="font-display text-5xl md:text-7xl lowercase leading-[0.95] mb-6">
              the platform <em className="italic text-primary">behind</em> the campaigns.
            </h2>
            <p className="text-foreground/70 text-lg max-w-xl">
              A curated creator + brand workspace built on the same playbook that runs our 4x+ ROAS
              campaigns. Now open to outside brands and creators.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/connect"
                className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 rounded-full lowercase text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                explore revenhaus connect{" "}
                <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              </Link>
              <Link
                to="/connect/auth?mode=signin"
                className="inline-flex items-center gap-2 border border-foreground/20 px-6 py-3.5 rounded-full lowercase text-sm hover:border-foreground transition-colors"
              >
                sign in
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {[
              { I: Users, t: "creators", b: "get matched to paid briefs" },
              { I: Building2, t: "brands", b: "curated creator packages" },
            ].map((c) => (
              <Link
                key={c.t}
                to="/connect"
                className="group border border-foreground/15 rounded-2xl p-6 hover:border-primary hover:bg-primary/5 transition-colors"
              >
                <c.I className="w-6 h-6 text-primary mb-4" />
                <div className="font-display text-xl lowercase">{c.t}</div>
                <p className="text-xs text-foreground/60 mt-1">{c.b}</p>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ConnectTeaser;
