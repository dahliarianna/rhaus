import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import paperTexture from "@/assets/paper-texture.jpg";

const services = [
  { code: "FS", name: "full service", count: 16, desc: "we run your entire growth stack." },
  { code: "MA", name: "media ads", count: 94, desc: "paid media that pays back." },
  { code: "WD", name: "web design", count: 56, desc: "high-conversion sites & funnels." },
  { code: "MO", name: "marketing ops", count: 38, desc: "automations, crm, lifecycle." },
    { code: "BR", name: "brand strategy", count: 24, desc: "positioning that commands premium." },
  { code: "GD", name: "graphic design", count: 42, desc: "identity systems, art direction, print." },
  { code: "SMM", name: "social media", count: 68, desc: "content engines built for growth." },
  { code: "SD", name: "strategy", count: 31, desc: "positioning, narrative, GTM." },
  { code: "GA", name: "growth analytics", count: 47, desc: "data → decisions → revenue." },
  { code: "CN", name: "consulting", count: 29, desc: "board-level advisory & coaching." },
  { code: "FN", name: "financing", count: 18, desc: "growth capital & ad-spend financing." },
  { code: "PR", name: "pr & influence", count: 22, desc: "press, partnerships, creator deals." },
  { code: "VP", name: "video & production", count: 33, desc: "ugc, reels, broadcast-ready film." },
  { code: "SEO", name: "seo & content", count: 41, desc: "organic pipelines that compound." },
];

const VISIBLE = 5;

const Services = () => {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? services : services.slice(0, VISIBLE);

  return (
    <section
      id="services"
      className="py-14 md:py-24 relative overflow-hidden"
      style={{ backgroundImage: `url(${paperTexture})`, backgroundSize: "cover" }}
    >
      <div className="absolute inset-0 bg-background/85" />
      <div className="container mx-auto px-6 relative">
        <div className="flex items-center gap-3 mb-8 font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>[ our services ]</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-[14vw] sm:text-[10vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-4"
        >
          what we do<span className="text-primary">.</span>
        </motion.h2>
        <div className="grid md:grid-cols-12 gap-8 md:gap-10 mb-8 md:mb-14 items-end">
          <p className="md:col-span-7 text-base md:text-lg text-foreground/70 max-w-2xl">
            A full-service growth partner — from brand and creative to media, ops,
            consulting, and even financing your next scale-up.
          </p>
          {/* <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-5 relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-2xl border border-foreground/10"
          >
            <img
              src={campaignShoot}
              alt="revenhaus creative campaign production"
              loading="lazy"
              width={1280}
              height={1600}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 font-mono-display text-[10px] lowercase tracking-spaced text-white bg-black/50 backdrop-blur px-3 py-1.5 rounded-full">
              [ creative · production · media ]
            </div>
          </motion.div> */}
        </div>

        <div className="border-t border-foreground/15">
          <AnimatePresence initial={false}>
            {visible.map((s, i) => (
              <motion.div
                key={s.code}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ delay: i < VISIBLE ? i * 0.05 : (i - VISIBLE) * 0.04, duration: 0.4 }}
                className="group grid grid-cols-12 gap-2 md:gap-4 items-center py-4 md:py-8 border-b border-foreground/15 hover:bg-foreground/[0.03] transition-colors cursor-default"
              >
                <div className="col-span-2 md:col-span-2 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/50">
                  [{String(i + 1).padStart(2, "0")}]
                </div>
                <div className="col-span-2 font-mono-display text-xs md:text-sm text-primary">{s.code}</div>
                <div className="col-span-7 md:col-span-5">
                  <span className="font-display text-xl sm:text-2xl md:text-5xl lowercase text-foreground group-hover:italic transition-all">
                    {s.name}
                  </span>
                </div>
                <div className="hidden md:block col-span-2 text-sm text-foreground/60 lowercase">
                  {s.desc}
                </div>
                <div className="col-span-1 text-right text-foreground/40 font-mono-display text-[10px] md:text-xs">
                  [{s.count}]
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Expand / collapse row */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="group w-full flex items-center justify-between py-5 md:py-6 border-b border-foreground/15 hover:bg-foreground/[0.03] transition-colors"
          >
            <span className="font-mono-display text-xs lowercase tracking-spaced text-foreground/50 group-hover:text-foreground transition-colors">
              {expanded
                ? `[ hide ${services.length - VISIBLE} services ]`
                : `[ + ${services.length - VISIBLE} more services ]`}
            </span>
            <span className="w-9 h-9 rounded-full border border-foreground/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-colors">
              {expanded ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            </span>
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <p className="font-display text-3xl md:text-5xl lowercase text-foreground italic">
            don't see what you need?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-3 border border-foreground/30 hover:bg-primary hover:border-primary hover:text-primary-foreground rounded-full px-6 py-3 lowercase text-sm transition-all"
          >
            ask us anything
            <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
