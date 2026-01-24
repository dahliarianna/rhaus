import { motion, useScroll, useTransform } from "framer-motion";
import { Search, Lightbulb, Palette, Rocket, ArrowRight } from "lucide-react";
import AnimatedCharacter from "./AnimatedCharacter";
import { useRef } from "react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discovery",
    description: "We dive deep into your brand, audience, and goals to understand what makes you unique.",
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Strategy",
    description: "We craft a comprehensive brand strategy that positions you for success in your market.",
  },
  {
    icon: Palette,
    number: "03",
    title: "Creation",
    description: "Our creative team brings your brand to life with stunning visuals and cohesive design.",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Launch",
    description: "We deploy your new brand across all touchpoints and set you up for ongoing success.",
  }
];

const Process = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.5], ["0%", "100%"]);

  return (
    <section ref={containerRef} id="process" className="py-32 bg-charcoal relative overflow-hidden">
      {/* Animated background blob */}
      <motion.div
        className="absolute top-1/4 right-0 w-96 h-96 text-gold/5 pointer-events-none"
        animate={{ 
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <AnimatedCharacter variant="blob" />
      </motion.div>

      <div className="container mx-auto px-6 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className="text-gold text-sm font-bold tracking-[0.3em] uppercase block mb-4">
            [Process]
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tighter">
            How we
            <span className="text-gradient-gold"> work.</span>
          </h2>
        </motion.div>

        {/* Process steps - vertical timeline */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Steps */}
          <div className="relative">
            {/* Animated progress line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border/30 hidden md:block">
              <motion.div
                style={{ height: lineHeight }}
                className="w-full bg-gold origin-top"
              />
            </div>

            <div className="space-y-12">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.2,
                    type: "spring",
                    stiffness: 100
                  }}
                  className="relative group"
                >
                  <div className="flex gap-8">
                    {/* Number circle */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      className="relative z-10 w-16 h-16 rounded-full border-2 border-border group-hover:border-gold bg-charcoal flex items-center justify-center transition-colors duration-300"
                    >
                      <span className="text-2xl font-display font-bold text-muted-foreground group-hover:text-gold transition-colors">
                        {step.number}
                      </span>
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1 pt-2">
                      <motion.h3 
                        className="text-3xl md:text-4xl font-display font-bold uppercase tracking-tight mb-4 group-hover:text-gold transition-colors"
                      >
                        {step.title}
                      </motion.h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right - Decorative visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="sticky top-32">
              {/* Giant animated number */}
              <div className="relative">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  className="text-[25vw] font-display font-bold text-foreground/[0.03] leading-none"
                >
                  04
                </motion.div>
                
                {/* Floating characters */}
                <motion.div
                  className="absolute top-1/4 left-1/4 w-24 h-24 text-gold/30"
                  animate={{ 
                    y: [0, -20, 0],
                    rotate: [0, 10, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <AnimatedCharacter variant="eye" />
                </motion.div>

                <motion.div
                  className="absolute bottom-1/4 right-1/4 w-20 h-20 text-gold/20"
                  animate={{ 
                    y: [0, 15, 0],
                    rotate: [0, -15, 0]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  <AnimatedCharacter variant="spiral" />
                </motion.div>

                <motion.div
                  className="absolute top-1/2 right-1/3 w-16 h-16 text-gold/25"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <AnimatedCharacter variant="star" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-4 text-2xl md:text-3xl font-display font-bold uppercase tracking-tight text-foreground hover:text-gold transition-colors"
          >
            Start your journey
            <motion.div
              className="w-14 h-14 rounded-full border-2 border-border group-hover:border-gold group-hover:bg-gold flex items-center justify-center transition-all duration-300"
              whileHover={{ rotate: 45 }}
            >
              <ArrowRight className="w-6 h-6 text-muted-foreground group-hover:text-background transition-colors" />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
