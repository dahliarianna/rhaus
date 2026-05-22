import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";

// Anonymized niche-based titles (no company names)
const anonTitleBySlug: Record<string, string> = {
  "lumiere-nail-spa": "luxury nail studio",
  "ironclad-roofing": "regional roofing operator",
  "maison-gateau": "couture cake atelier",
  "elite-med-spa": "medical aesthetics group",
  "noir-dental-studio": "cosmetic dental practice",
  "atlas-luxury-auto": "exotic auto dealership",
};

export const getAnonTitle = (slug: string, fallback: string) =>
  anonTitleBySlug[slug] ?? fallback;

const filterDefs = [
  { code: "All", label: "all" },
  { code: "SMM", label: "social" },
  { code: "MA", label: "media ads" },
  { code: "WD", label: "web" },
  { code: "GD", label: "brand" },
  { code: "SEO", label: "seo" },
  { code: "VP", label: "video" },
];

const filters = filterDefs.map((f) => ({
  ...f,
  count:
    f.code === "All"
      ? caseStudies.length
      : caseStudies.filter((p) => p.category.includes(f.code)).length,
}));

const CaseStudies = () => {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All"
      ? caseStudies
      : caseStudies.filter((p) => p.category.includes(active));

  return (
    <section id="case-studies" className="py-14 md:py-24 bg-background">
      <div className="container mx-auto px-5 md:px-6">
        <div className="flex items-center gap-3 mb-6 md:mb-8 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>[ proof, not promises ]</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-[16vw] sm:text-[12vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-4"
        >
          <em className="italic text-primary">results</em>
        </motion.h2>

        <p className="text-base md:text-lg text-foreground/70 max-w-2xl mb-10 md:mb-14">
          Real outcomes from operators across luxury, home services, healthcare,
          hospitality and beyond. Client identities withheld — the numbers speak
          for themselves.
        </p>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 md:gap-3 mb-10 md:mb-14">
          {filters.map((f) => {
            const isActive = active === f.code;
            return (
              <button
                key={f.code}
                onClick={() => setActive(f.code)}
                className={`flex items-center gap-2 px-3 py-1.5 md:px-5 md:py-2.5 rounded-full border transition-all lowercase ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-foreground/20 text-foreground hover:border-foreground"
                }`}
              >
                <span className="font-mono-display text-[10px] md:text-xs opacity-60">
                  [{f.count}]
                </span>
                <span className="font-mono-display text-[11px] md:text-sm">
                  {f.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {filtered.map((p, i) => {
            const title = getAnonTitle(p.slug, p.industry);
            return (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.05 }}
              >
                <Link
                  to={`/case-studies/${p.slug}`}
                  className="group flex flex-col h-full bg-card border border-foreground/15 rounded-2xl p-6 md:p-8 hover:border-primary hover:bg-foreground/[0.02] transition-colors"
                >
                  {/* Industry tag */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono-display text-[10px] md:text-[11px] lowercase tracking-spaced text-foreground/60 border border-foreground/15 rounded-full px-3 py-1">
                      {p.industry}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-foreground/40 group-hover:text-primary group-hover:rotate-45 transition-all" />
                  </div>

                  {/* Big metric */}
                  <div className="font-display text-5xl md:text-6xl lowercase text-primary leading-none mb-4 tracking-tight">
                    {p.metric}
                  </div>

                  {/* Anonymized title */}
                  <div className="font-display text-xl md:text-2xl lowercase text-foreground mb-4 leading-tight">
                    {title}
                  </div>

                  {/* Outcome teaser */}
                  <p className="text-sm md:text-[15px] text-foreground/70 leading-relaxed line-clamp-3 mb-6">
                    {p.outcome}
                  </p>

                  {/* Service tags */}
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-4 border-t border-foreground/10">
                    {p.services.map((s) => (
                      <span
                        key={s}
                        className="font-mono-display text-[10px] lowercase tracking-spaced text-foreground/55"
                      >
                        {s}
                      </span>
                    )).reduce<React.ReactNode[]>((acc, el, idx) => {
                      if (idx > 0) acc.push(<span key={`d${idx}`} className="text-foreground/25 text-[10px]">·</span>);
                      acc.push(el);
                      return acc;
                    }, [])}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-14 md:mt-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="font-display italic text-3xl md:text-5xl lowercase text-foreground">
            want results like these?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-3 bg-foreground text-background px-7 py-4 rounded-full lowercase text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            start your project
            <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
