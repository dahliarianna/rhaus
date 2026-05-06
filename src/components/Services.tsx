import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import paperTexture from "@/assets/paper-texture.jpg";

const services = [
  { code: "GD", name: "graphic design", count: 12, desc: "identity systems, art direction, print." },
  { code: "SMM", name: "social media", count: 24, desc: "content engines built for growth." },
  { code: "SD", name: "strategy & dev", name2: "strategy", count: 9, desc: "positioning, narrative, GTM." },
  { code: "MA", name: "media ads", count: 31, desc: "paid media that pays back." },
  { code: "GA", name: "growth analytics", count: 17, desc: "data → decisions → revenue." },
  { code: "WD", name: "web design", count: 14, desc: "high-conversion sites & funnels." },
  { code: "MO", name: "marketing ops", count: 8, desc: "automations, CRM, lifecycle." },
];

const Services = () => {
  return (
    <section
      id="services"
      className="py-24 md:py-40 relative overflow-hidden"
      style={{ backgroundImage: `url(${paperTexture})`, backgroundSize: "cover" }}
    >
      <div className="absolute inset-0 bg-background/85" />
      <div className="container mx-auto px-6 relative">
        <div className="flex items-center gap-3 mb-12 font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>[ our services ]</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-[10vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-20"
        >
          what we do<span className="text-primary">.</span>
        </motion.h2>

        <div className="border-t border-foreground/15">
          {services.map((s, i) => (
            <motion.div
              key={s.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="group grid grid-cols-12 gap-4 items-center py-6 md:py-8 border-b border-foreground/15 hover:bg-foreground/[0.03] transition-colors cursor-default"
            >
              <div className="col-span-2 font-mono-display text-xs lowercase tracking-spaced text-foreground/50">
                [ {String(i + 1).padStart(2, "0")} ]
              </div>
              <div className="col-span-2 font-mono-display text-sm text-primary">{s.code}</div>
              <div className="col-span-5 md:col-span-5">
                <span className="font-display text-3xl md:text-5xl lowercase text-foreground group-hover:italic transition-all">
                  {s.name}
                </span>
              </div>
              <div className="hidden md:block col-span-2 text-sm text-foreground/60 lowercase">
                {s.desc}
              </div>
              <div className="col-span-3 md:col-span-1 text-right text-foreground/40 font-mono-display text-xs">
                [ {s.count} ]
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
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
