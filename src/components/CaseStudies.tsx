import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import strategyFlatlay from "@/assets/strategy-flatlay.jpg";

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
  count: f.code === "All" ? caseStudies.length : caseStudies.filter((p) => p.category.includes(f.code)).length,
}));

const CaseStudies = () => {
  const [active, setActive] = useState("All");
  const [open, setOpen] = useState<string | null>(null);
  const filtered = active === "All" ? caseStudies : caseStudies.filter((p) => p.category.includes(active));

  return (
    <section id="case-studies" className="py-20 md:py-40 bg-background">
      <div className="container mx-auto px-5 md:px-6">
        <div className="flex items-center gap-3 mb-6 md:mb-8 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>[ selected work ]</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-[16vw] sm:text-[12vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-4"
        >
          selected <em className="italic text-primary">work</em>
        </motion.h2>
        <div className="grid md:grid-cols-12 gap-8 md:gap-10 mb-10 md:mb-16 items-end">
          <p className="md:col-span-6 text-base md:text-lg text-foreground/70 max-w-2xl">
            <strong className="font-bold text-foreground">High-ticket operators</strong> — nail spas, roofers, cake ateliers,
            med spas, dental groups, real estate teams, luxury auto. Tap any row to read the full story.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-6 relative aspect-[16/10] overflow-hidden rounded-2xl border border-foreground/10"
          >
            <img
              src={strategyFlatlay}
              alt="campaign performance analytics and strategy decks"
              loading="lazy"
              width={1600}
              height={1200}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 font-mono-display text-[10px] lowercase tracking-spaced text-white bg-black/50 backdrop-blur px-3 py-1.5 rounded-full">
              [ data → decisions → revenue ]
            </div>
          </motion.div>
        </div>

        <div className="flex flex-wrap gap-2 md:gap-3 mb-10">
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
                <span className="font-mono-display text-[10px] md:text-xs opacity-60">[{f.count}]</span>
                <span className="font-mono-display text-[11px] md:text-sm">{f.label}</span>
              </button>
            );
          })}
        </div>

        <div className="border-t border-foreground/15">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => {
              const isOpen = open === p.slug;
              return (
                <motion.div
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-b border-foreground/15"
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : p.slug)}
                    className="w-full grid grid-cols-12 gap-2 md:gap-4 items-center py-4 md:py-7 text-left hover:bg-foreground/[0.03] transition-colors px-2 -mx-2"
                  >
                    <div className="col-span-2 md:col-span-1 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/50">
                      [{String(i + 1).padStart(2, "0")}]
                    </div>
                    <div className="col-span-7 md:col-span-5">
                      <span className="font-display text-xl sm:text-2xl md:text-4xl lowercase text-foreground">
                        {p.name}
                      </span>
                      <div className="md:hidden font-mono-display text-[10px] lowercase text-primary mt-1">
                        {p.metric}
                      </div>
                    </div>
                    <div className="hidden md:block md:col-span-3 font-mono-display text-xs lowercase text-foreground/60">
                      {p.industry}
                    </div>
                    <div className="hidden md:block md:col-span-2 font-mono-display text-xs lowercase text-primary">
                      {p.metric}
                    </div>
                    <div className="col-span-3 md:col-span-1 flex justify-end">
                      <ChevronDown
                        className={`w-4 h-4 md:w-5 md:h-5 text-foreground/40 transition-transform ${
                          isOpen ? "rotate-180 text-primary" : ""
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid md:grid-cols-12 gap-6 md:gap-10 py-6 md:py-10 md:pl-[8.33%]">
                          <div className="md:col-span-7 space-y-5">
                            <div>
                              <div className="font-mono-display text-[10px] lowercase tracking-spaced text-foreground/50 mb-2">
                                [ the challenge ]
                              </div>
                              <p className="text-foreground/80 leading-relaxed">{p.challenge}</p>
                            </div>
                            <div>
                              <div className="font-mono-display text-[10px] lowercase tracking-spaced text-foreground/50 mb-2">
                                [ how we did it ]
                              </div>
                              <ul className="space-y-2">
                                {p.approach.map((a, idx) => (
                                  <li key={idx} className="flex gap-3 text-foreground/80">
                                    <span className="font-mono-display text-xs text-primary pt-1.5">0{idx + 1}</span>
                                    <span>{a}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <div className="font-mono-display text-[10px] lowercase tracking-spaced text-foreground/50 mb-2">
                                [ the outcome ]
                              </div>
                              <p className="text-foreground leading-relaxed">
                                <strong className="font-bold">{p.outcome}</strong>
                              </p>
                            </div>
                          </div>
                          <div className="md:col-span-5 space-y-5">
                            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6">
                              <div className="font-display text-4xl md:text-5xl text-primary lowercase leading-none mb-2">
                                {p.metric}
                              </div>
                              <div className="font-mono-display text-[10px] lowercase tracking-spaced text-foreground/60">
                                [ headline result ]
                              </div>
                            </div>
                            <blockquote className="border-l-2 border-primary pl-4">
                              <p className="font-display italic text-xl md:text-2xl text-foreground lowercase leading-snug">
                                "{p.testimonial.quote}"
                              </p>
                              <footer className="font-mono-display text-[10px] lowercase tracking-spaced text-foreground/50 mt-3">
                                — {p.testimonial.author}
                              </footer>
                            </blockquote>
                            <Link
                              to={`/case-studies/${p.slug}`}
                              className="group inline-flex items-center gap-2 text-sm lowercase text-foreground hover:text-primary transition-colors"
                            >
                              read the full case study
                              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="mt-16 md:mt-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="font-display italic text-3xl md:text-5xl lowercase text-foreground">
            found yourself among projects?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-3 bg-foreground text-background px-7 py-4 rounded-full lowercase text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            contact us today
            <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
