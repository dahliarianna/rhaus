import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowDown } from "lucide-react";
import Marquee from "./Marquee";
import AnimatedCharacter from "./AnimatedCharacter";
import { useRef } from "react";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  // Letter animation for "UNFORGETTABLE"
  const unforgettableLetters = "UNFORGETTABLE".split("");

  return (
    <section ref={containerRef} className="min-h-screen flex flex-col relative overflow-hidden bg-background">
      {/* Animated characters */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute top-20 right-[10%] w-24 h-24 text-gold/20"
        >
          <AnimatedCharacter variant="eye" />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-40 left-[5%] w-32 h-32 text-gold"
        >
          <AnimatedCharacter variant="star" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.05 }}
          transition={{ delay: 1.5 }}
          className="absolute top-1/3 right-[5%] w-64 h-64 text-gold"
        >
          <AnimatedCharacter variant="blob" />
        </motion.div>
      </div>

      {/* Main content */}
      <motion.div 
        style={{ y, opacity }}
        className="flex-1 flex flex-col justify-center pt-24 pb-12"
      >
        <div className="container mx-auto px-6">
          {/* Provocative tagline */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 flex items-center gap-4"
          >
            <motion.div
              className="w-12 h-12 text-gold"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <AnimatedCharacter variant="star" />
            </motion.div>
            <span className="inline-block px-6 py-3 border-2 border-gold text-gold text-sm md:text-base font-bold uppercase tracking-[0.3em]">
              Why blend in when you can stand out?
            </span>
          </motion.div>

          {/* Giant headline - brutalist style with letter animation */}
          <div className="space-y-4 mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 50 }}
              className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-display font-bold leading-[0.85] tracking-tighter uppercase"
            >
              We make brands
            </motion.h1>
            
            {/* Animated letters */}
            <div className="flex flex-wrap">
              {unforgettableLetters.map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 100, rotate: -10 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.5 + index * 0.05,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    scale: 1.2, 
                    color: "hsl(var(--gold-light))",
                    rotate: Math.random() * 10 - 5 
                  }}
                  className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-display font-bold leading-[0.85] tracking-tighter uppercase text-gradient-gold cursor-default inline-block"
                >
                  {letter}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, type: "spring" }}
                className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-display font-bold leading-[0.85] text-gradient-gold inline-block"
              >
                .
              </motion.span>
            </div>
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
                  className="bg-gold hover:bg-gold-light text-background font-bold text-lg px-8 py-6 uppercase tracking-wider group relative overflow-hidden"
                >
                  <motion.span
                    className="relative z-10 flex items-center"
                    whileHover={{ x: 5 }}
                  >
                    Let's Talk
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </motion.span>
                </Button>
              </div>
            </motion.div>

            {/* Stats - bold presentation with animated counters */}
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
                <motion.div 
                  key={index} 
                  className="text-right group cursor-default"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div 
                    className="text-4xl md:text-6xl font-display font-bold text-gradient-gold"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + index * 0.1 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-widest mt-2">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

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
