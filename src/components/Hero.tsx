import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import FloatingShapes from "./FloatingShapes";
import RevenhausMarquee from "./RevenhausMarquee";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 overflow-hidden paper-texture">
      <FloatingShapes />
      <div className="container mx-auto px-5 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="flex items-center justify-between text-[10px] md:text-xs font-mono-display tracking-spaced lowercase text-foreground/60 mb-10 md:mb-12"
        >
          <span>[ marketing studio · est. 2015 ]</span>
          <span className="hidden sm:block">[ houston, tx · global ]</span>
        </motion.div>

        <div className="max-w-6xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.6 }}
            className="text-xs md:text-sm lowercase font-mono-display tracking-spaced text-foreground/70 mb-6 md:mb-8"
          >
            [ we believe ]
          </motion.p>

          <h1 className="font-display text-[14vw] sm:text-[10vw] lg:text-[8vw] leading-[0.95] tracking-tight text-foreground lowercase">
            {[
              { text: "there's no", emphasis: null },
              { text: "bad business,", emphasis: "BUSINESS" },
              { text: "there's bad", emphasis: "BAD" },
              { text: "marketing.", emphasis: "MARKETING" },
            ].map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 2.4 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block"
                >
                  {line.emphasis === "BAD" ? (
                    <>
                      there's{" "}
                      <em className="italic text-primary not-italic font-bold uppercase text-[1.35em] tracking-tighter">
                        bad
                      </em>
                    </>
                  ) : line.emphasis === "MARKETING" ? (
                    <span className="font-bold uppercase tracking-tighter text-[1.15em]">marketing.</span>
                  ) : line.emphasis === "BUSINESS" ? (
                    <>
                      bad <span className="font-bold uppercase tracking-tighter text-[1.15em]">business</span>,
                    </>
                  ) : (
                    line.text
                  )}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 3.1 }}
          className="mt-10 md:mt-12 inline-flex items-center gap-3 bg-primary/10 border border-primary/30 rounded-full px-4 md:px-5 py-2 md:py-2.5"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-primary">
            guaranteed results in 90 days — or we work for free
          </span>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-8 mt-14 md:mt-24 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.2 }}
            className="md:col-span-5"
          >
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed">
              <span className="font-display italic text-foreground">[ revenhaus ]</span> is a{" "}
              <strong className="font-bold text-foreground">premium marketing studio for high-ticket brands</strong>.
              since 2015 we've helped founders, agencies, and operators turn paid attention into measurable revenue
              through performance media, brand strategy, content, financing, and consulting.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.3 }}
            className="md:col-span-4 md:col-start-7"
          >
            <div className="space-y-1 font-mono-display text-[11px] md:text-xs lowercase tracking-spaced text-foreground/60">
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

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 3.6 }}
          className="mt-20 md:mt-32 overflow-hidden"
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
