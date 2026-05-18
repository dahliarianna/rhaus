import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Project {
  name: string;
  services: string[];
  category: string[];
  metric: string;
}

const projects: Project[] = [
  { name: "lumière nail spa", services: ["smm", "ads", "web"], category: ["SMM", "MA", "WD"], metric: "+520% bookings" },
  { name: "ironclad roofing co.", services: ["ads", "ops", "seo"], category: ["MA", "MO", "SEO"], metric: "$8.4M pipeline" },
  { name: "maison gâteau", services: ["brand", "web", "smm"], category: ["GD", "WD", "SMM"], metric: "+340% orders" },
  { name: "elite med spa", services: ["ads", "funnel"], category: ["MA", "WD"], metric: "6.2x roas" },
  { name: "noir dental studio", services: ["brand", "ads"], category: ["GD", "MA"], metric: "+280% new patients" },
  { name: "atlas luxury auto", services: ["video", "ads"], category: ["VP", "MA"], metric: "$12M in sales" },
  { name: "verdant landscaping", services: ["seo", "ads"], category: ["SEO", "MA"], metric: "+410% leads" },
  { name: "haven interiors", services: ["brand", "web"], category: ["GD", "WD"], metric: "luxury rebrand" },
  { name: "skyline real estate", services: ["smm", "video"], category: ["SMM", "VP"], metric: "$28M closed" },
  { name: "boutique fitness club", services: ["smm", "ads"], category: ["SMM", "MA"], metric: "+190% members" },
  { name: "platinum legal", services: ["strategy", "seo"], category: ["SD", "SEO"], metric: "$4.2M pipeline" },
  { name: "aurelia jewelry", services: ["brand", "ecom"], category: ["GD", "WD"], metric: "sold out launch" },
  { name: "zenith hvac", services: ["ads", "ops"], category: ["MA", "MO"], metric: "+220% service calls" },
  { name: "the cake atelier", services: ["smm", "brand"], category: ["SMM", "GD"], metric: "180k followers" },
  { name: "summit roofing group", services: ["financing", "ads"], category: ["FN", "MA"], metric: "$2M financed" },
  { name: "velvet med aesthetics", services: ["consulting", "smm"], category: ["CN", "SMM"], metric: "+95% inbound" },
  { name: "harbor yacht club", services: ["brand", "web"], category: ["GD", "WD"], metric: "category leader" },
  { name: "claro orthodontics", services: ["ads", "funnel"], category: ["MA", "WD"], metric: "+360% consults" },
];

const filterDefs = [
  { code: "All", label: "all" },
  { code: "SMM", label: "social" },
  { code: "MA", label: "media ads" },
  { code: "WD", label: "web" },
  { code: "GD", label: "brand" },
  { code: "SEO", label: "seo" },
  { code: "VP", label: "video" },
  { code: "FN", label: "financing" },
  { code: "CN", label: "consulting" },
];
const filters = filterDefs.map((f) => ({
  ...f,
  count: f.code === "All" ? projects.length : projects.filter((p) => p.category.includes(f.code)).length,
}));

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
          className="font-display text-[16vw] sm:text-[12vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-4"
        >
          selected <em className="italic text-primary">work</em>
        </motion.h2>
        <p className="text-base md:text-lg text-foreground/70 max-w-2xl mb-12 md:mb-16">
          we partner with high-ticket operators — nail spas, roofers, cake ateliers,
          med spas, dental groups, real estate teams, luxury auto, and beyond.
        </p>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-3 mb-12">
          {filters.map((f) => {
            const isActive = active === f.code;
            return (
              <button
                key={f.code}
                onClick={() => setActive(f.code)}
                className={`flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-full border transition-all lowercase ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-foreground/20 text-foreground hover:border-foreground"
                }`}
              >
                <span className="font-mono-display text-[10px] md:text-xs opacity-60">[{f.count}]</span>
                <span className="font-mono-display text-xs md:text-sm">{f.label}</span>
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
                className="group grid grid-cols-12 gap-2 md:gap-4 items-center py-4 md:py-8 border-b border-foreground/15 hover:bg-foreground/[0.03] transition-colors"
              >
                <div className="col-span-2 md:col-span-2 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/50">
                  [{String(i + 1).padStart(2, "0")}]
                </div>
                <div className="col-span-7 md:col-span-4">
                  <span className="font-display text-xl sm:text-2xl md:text-5xl lowercase text-foreground group-hover:italic transition-all">
                    {p.name}
                  </span>
                  <div className="md:hidden font-mono-display text-[10px] lowercase text-primary mt-1">
                    {p.metric}
                  </div>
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
                <div className="hidden md:block md:col-span-2 font-mono-display text-xs lowercase text-primary">
                  {p.metric}
                </div>
                <div className="col-span-3 md:col-span-1 flex justify-end">
                  <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-foreground/40 group-hover:text-primary group-hover:rotate-45 transition-all" />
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
