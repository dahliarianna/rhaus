import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 overflow-hidden paper-texture">
      <div className="container mx-auto px-6 relative">
        {/* Top meta row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="flex items-center justify-between text-xs font-mono-display tracking-spaced lowercase text-foreground/60 mb-12"
        >
          <span>[ marketing studio · est. 2024 ]</span>
          <span className="hidden sm:block">[ new york · global ]</span>
        </motion.div>

        {/* Main statement */}
        <div className="max-w-6xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.6 }}
            className="text-sm lowercase font-mono-display tracking-spaced text-foreground/70 mb-8"
          >
            [ we believe ]
          </motion.p>

          <h1 className="font-display text-[14vw] sm:text-[10vw] lg:text-[8vw] leading-[0.95] tracking-tight text-foreground lowercase">
            {["there's no", "bad business,", "there's bad", "marketing."].map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 2.4 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block"
                >
                  {i === 2 ? (
                    <>
                      there's <em className="italic text-primary">bad</em>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* Guarantee badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 3.1 }}
          className="mt-12 inline-flex items-center gap-3 bg-primary/10 border border-primary/30 rounded-full px-5 py-2.5"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-mono-display text-xs lowercase tracking-spaced text-primary">
            guarantee results or we work for free
          </span>
        </motion.div>

        {/* Lower grid */}
        <div className="grid md:grid-cols-12 gap-8 mt-16 md:mt-24 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.2 }}
            className="md:col-span-5"
          >
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed">
              <span className="font-display italic text-foreground">[ revenhaus ]</span> is a
              creative marketing studio for high-ticket brands. we find the quick and
              effective solution that turns attention into revenue.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.3 }}
            className="md:col-span-4 md:col-start-7"
          >
            <div className="space-y-1 font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
              <div className="flex justify-between border-t border-foreground/20 py-2">
                <span>illuminate</span>
                <span>+</span>
              </div>
              <div className="flex justify-between border-t border-foreground/20 py-2">
                <span>elevate</span>
                <span>+</span>
              </div>
              <div className="flex justify-between border-t border-b border-foreground/20 py-2">
                <span>convert</span>
                <span>+</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.4 }}
            className="md:col-span-3 md:col-start-10 flex md:justify-end"
          >
            <button
              onClick={scrollToContact}
              className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 rounded-full lowercase text-sm hover:bg-foreground hover:text-background transition-colors"
            >
              start a project
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Giant brand watermark */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 3.6 }}
          className="mt-24 md:mt-32 overflow-hidden"
        >
          <div className="flex items-center justify-between gap-1 lowercase font-display text-[18vw] md:text-[20vw] leading-none text-foreground/90 tracking-tighter">
            {"revenhaus".split("").map((ch, i) => (
              <span key={i}>{ch}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
