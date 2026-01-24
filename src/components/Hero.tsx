import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowDown } from "lucide-react";
import Marquee from "./Marquee";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex flex-col relative overflow-hidden bg-background">
      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center pt-24 pb-12">
        <div className="container mx-auto px-6">
          {/* Provocative tagline */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <span className="inline-block px-6 py-3 border-2 border-gold text-gold text-sm md:text-base font-bold uppercase tracking-[0.3em]">
              Why blend in when you can stand out?
            </span>
          </motion.div>

          {/* Giant headline - brutalist style */}
          <div className="space-y-4 mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 50 }}
              className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-display font-bold leading-[0.85] tracking-tighter uppercase"
            >
              We make brands
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, type: "spring", stiffness: 50 }}
              className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-display font-bold leading-[0.85] tracking-tighter uppercase text-gradient-gold"
            >
              Unforgettable.
            </motion.h1>
          </div>

          {/* Subtext and CTA - asymmetric layout */}
          <div className="grid md:grid-cols-2 gap-12 items-end">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="max-w-md"
            >
              <p className="text-lg md:text-xl text-muted-foreground font-body leading-relaxed mb-8">
                High-ticket marketing, financing solutions, and content that cuts through the noise. 
                For brands that refuse to be ordinary.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={scrollToContact}
                  size="lg"
                  className="bg-gold hover:bg-gold-light text-background font-bold text-lg px-8 py-6 uppercase tracking-wider group"
                >
                  Let's Talk
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </Button>
              </div>
            </motion.div>

            {/* Stats - bold presentation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex gap-12 justify-end"
            >
              {[
                { value: "4x+", label: "Avg. ROAS" },
                { value: "$50M+", label: "Revenue" },
                { value: "98%", label: "Success" },
              ].map((stat, index) => (
                <div key={index} className="text-right">
                  <div className="text-4xl md:text-6xl font-display font-bold text-gradient-gold">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-widest mt-2">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Infinite marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="border-y border-border/50 py-8 bg-charcoal"
      >
        <Marquee 
          items={["SHARP Strategy", "CRISP Creative", "BOLD Results", "PREMIUM Service"]} 
          speed={30}
        />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        onClick={scrollToServices}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-gold transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
