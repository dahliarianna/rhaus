import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "how do you price engagements?", a: "every engagement is custom. most retainers start at $8k/mo for ongoing work, and projects start at $15k. we'll quote you only after a discovery call." },
  { q: "what industries do you specialize in?", a: "high-ticket services, luxury brands, financial services, real estate, and premium e-commerce." },
  { q: "do you guarantee results?", a: "we guarantee process and partnership. results we forecast based on data — and we hit them, but we won't promise numbers no one can." },
  { q: "how long until i see results?", a: "expect early signal in 30 days, traction in 60–90, and compounding growth from month four." },
  { q: "do you work internationally?", a: "yes — we have clients across north america, europe, and asia. we're a remote-first studio." },
];

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-40 bg-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center gap-3 mb-8 font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>[ faq ]</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-[12vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-16"
        >
          good <em className="italic text-primary">questions</em>
        </motion.h2>

        <div className="border-t border-foreground/15">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-foreground/15">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-6 md:py-8 text-left group"
                >
                  <span className="font-display text-2xl md:text-4xl lowercase text-foreground group-hover:italic transition-all">
                    {f.q}
                  </span>
                  <span className="shrink-0 w-10 h-10 rounded-full border border-foreground/30 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 text-base md:text-lg text-foreground/70 leading-relaxed max-w-3xl">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
