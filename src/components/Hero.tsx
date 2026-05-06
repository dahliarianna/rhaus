import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import heroVideoAsset from "@/assets/hero-bg.mp4.asset.json";
const heroVideo = heroVideoAsset.url;

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      ref={containerRef} 
      className="min-h-screen flex flex-col relative overflow-hidden bg-background"
    >
      {/* Video background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-40 dark:opacity-30"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      </div>

      {/* Floating accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
      />

      {/* Main content */}
      <motion.div 
        style={{ y, opacity, scale }}
        className="flex-1 flex flex-col justify-center pt-32 pb-24"
      >
        <div className="container mx-auto px-6">
          {/* Top row - label and year */}
          <div className="flex items-center justify-between mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-4"
            >
              <div className="w-2 h-2 rounded-full bg-gold" />
              <span className="text-sm uppercase tracking-[0.3em] text-muted-foreground font-medium">
                Revenhaus
              </span>
            </motion.div>
            
            <motion.span
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-sm uppercase tracking-[0.3em] text-muted-foreground font-medium hidden md:block"
            >
              Est. 2024
            </motion.span>
          </div>

          {/* Main headline - editorial style */}
          <div className="relative mb-20">
            {/* Background watermark */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.02 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute -top-20 -left-10 text-[25vw] font-display font-bold leading-none text-foreground pointer-events-none select-none"
            >
              RH
            </motion.div>

            <div className="relative z-10 space-y-6">
              {/* Line 1 */}
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[11vw] md:text-[9vw] lg:text-[7vw] font-display font-medium leading-[0.9] tracking-tight"
                >
                  We craft brands
                </motion.h1>
              </div>

              {/* Line 2 with accent */}
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[11vw] md:text-[9vw] lg:text-[7vw] font-display font-medium leading-[0.9] tracking-tight"
                >
                  that{" "}
                  <span className="relative inline-block">
                    <span className="text-gradient-gold italic">resonate</span>
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute -bottom-2 left-0 w-full h-0.5 bg-gold origin-left"
                    />
                  </span>
                </motion.h1>
              </div>

              {/* Line 3 */}
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[11vw] md:text-[9vw] lg:text-[7vw] font-display font-medium leading-[0.9] tracking-tight text-muted-foreground/60"
                >
                  & endure.
                </motion.h1>
              </div>
            </div>
          </div>

          {/* Bottom grid - description and CTA */}
          <div className="grid md:grid-cols-12 gap-8 items-end">
            {/* Left - description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="md:col-span-5 lg:col-span-4"
            >
              <p className="text-base md:text-lg text-muted-foreground font-body leading-relaxed">
                High-impact marketing, strategic financing, and content that commands attention. 
                For brands ready to lead, not follow.
              </p>
            </motion.div>

            {/* Center - enhanced metrics */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="md:col-span-4 lg:col-span-5 flex justify-center"
            >
              <div className="flex gap-6 md:gap-8">
                {[
                  { value: "4x+", label: "Avg ROAS", icon: "↗" },
                  { value: "$50M", label: "Generated", icon: "$" },
                  { value: "150+", label: "Clients", icon: "★" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.15, duration: 0.5 }}
                    className="relative group"
                  >
                    {/* Glowing background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-gold/5 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Card content */}
                    <div className="relative px-5 py-4 md:px-6 md:py-5 border border-border/30 rounded-2xl bg-background/50 backdrop-blur-sm hover:border-gold/30 transition-all duration-300">
                      {/* Top icon */}
                      <div className="text-gold/60 text-xs mb-2 font-mono">
                        {stat.icon}
                      </div>
                      
                      {/* Value */}
                      <div className="text-2xl md:text-3xl lg:text-4xl font-display font-semibold text-foreground mb-1">
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1.2 + index * 0.15 }}
                        >
                          {stat.value}
                        </motion.span>
                      </div>
                      
                      {/* Label */}
                      <div className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {stat.label}
                      </div>
                      
                      {/* Accent line */}
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 1.4 + index * 0.1, duration: 0.6 }}
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-transparent via-gold/50 to-transparent"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right - CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="md:col-span-3 flex md:justify-end"
            >
              <Button
                onClick={scrollToContact}
                variant="outline"
                size="lg"
                className="border-foreground/20 hover:border-gold hover:bg-gold/5 text-foreground font-medium px-8 py-6 uppercase tracking-widest text-sm group transition-all duration-300"
              >
                <span>Start a Project</span>
                <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom accent */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-0 left-0 w-full"
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between py-8 border-t border-border/30">
            <div className="flex items-center gap-8">
              {["Strategy", "Creative", "Growth"].map((item, index) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4 + index * 0.1 }}
                  className="text-xs uppercase tracking-widest text-muted-foreground/60 hidden sm:block"
                >
                  {item}
                </motion.span>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground/60"
            >
              <span>Scroll</span>
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="w-px h-4 bg-gold/50"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
