import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const filters = [
  { code: "All", count: 18 },
  { code: "GD", count: 7 },
  { code: "SMM", count: 5 },
  { code: "SD", count: 3 },
  { code: "MA", count: 4 },
  { code: "GA", count: 2 },
  { code: "WD", count: 6 },
  { code: "MO", count: 1 },
];

interface Project {
  name: string;
  services: string[];
  category: string[];
  metric: string;
}

const projects: Project[] = [
  { name: "prosvita", services: ["brand identity", "web design", "ads"], category: ["GD", "WD", "MA"], metric: "+340% leads" },
  { name: "11spa", services: ["smm", "content"], category: ["SMM"], metric: "+2.1M reach" },
  { name: "legal services", services: ["strategy", "ads"], category: ["SD", "MA"], metric: "$4.2M pipeline" },
  { name: "e-commerce perfumery", services: ["web design", "ads"], category: ["WD", "MA"], metric: "5.8x roas" },
  { name: "cleaning service", services: ["growth", "ops"], category: ["GA", "MO"], metric: "+180% mrr" },
  { name: "zeinmarine", services: ["brand identity", "web"], category: ["GD", "WD"], metric: "luxury rebrand" },
  { name: "consulting firm", services: ["strategy", "smm"], category: ["SD", "SMM"], metric: "+90% inbound" },
  { name: "khrystyna rachytska", services: ["personal brand"], category: ["GD", "SMM"], metric: "100k followers" },
  { name: "garden of eden 2.0", services: ["web", "ads"], category: ["WD", "MA"], metric: "sold out launch" },
  { name: "pilot republic", services: ["brand", "web"], category: ["GD", "WD"], metric: "category leader" },
  { name: "soda bolt", services: ["smm", "content"], category: ["SMM"], metric: "+450% engagement" },
  { name: "panorama podcast studio", services: ["brand identity"], category: ["GD"], metric: "full identity system" },
];

const CaseStudies = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category.includes(active));

  return (
    <section id="case-studies" className="py-24 md:py-40 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-3 mb-8 font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>[ cases ]</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-[12vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-16"
        >
          selected <em className="italic text-primary">work</em>
        </motion.h2>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-3 mb-12">
          {filters.map((f) => {
            const isActive = active === f.code;
            return (
              <button
                key={f.code}
                onClick={() => setActive(f.code)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all lowercase ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-foreground/20 text-foreground hover:border-foreground"
                }`}
              >
                <span className="font-mono-display text-xs opacity-60">[ {f.count} ]</span>
                <span className="font-mono-display text-sm">{f.code.toLowerCase()}</span>
              </button>
            );
          })}
        </div>

        {/* Project rows */}
        <div className="border-t border-foreground/15">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.a
                key={p.name}
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: i * 0.04 }}
                className="group grid grid-cols-12 gap-4 items-center py-6 md:py-8 border-b border-foreground/15 hover:bg-foreground/[0.03] transition-colors"
              >
                <div className="col-span-2 font-mono-display text-xs lowercase tracking-spaced text-foreground/50">
                  [ {String(i + 1).padStart(2, "0")} ]
                </div>
                <div className="col-span-5 md:col-span-4">
                  <span className="font-display text-3xl md:text-5xl lowercase text-foreground group-hover:italic transition-all">
                    {p.name}
                  </span>
                </div>
                <div className="hidden md:flex md:col-span-3 flex-wrap gap-2">
                  {p.services.map((s) => (
                    <span
                      key={s}
                      className="font-mono-display text-[11px] lowercase tracking-spaced text-foreground/60 border border-foreground/15 px-2.5 py-1 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="col-span-4 md:col-span-2 font-mono-display text-xs lowercase text-primary">
                  {p.metric}
                </div>
                <div className="col-span-1 flex justify-end">
                  <ArrowUpRight className="w-5 h-5 text-foreground/40 group-hover:text-primary group-hover:rotate-45 transition-all" />
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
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
