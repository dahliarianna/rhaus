import { motion, useScroll, useTransform } from "framer-motion";
import { TrendingUp, DollarSign, Palette, Target, BarChart3, Zap, ArrowUpRight } from "lucide-react";
import AnimatedCharacter from "./AnimatedCharacter";
import { useRef } from "react";

const services = [
  {
    icon: TrendingUp,
    title: "Strategic Marketing",
    number: "01",
    description:
      "Data-driven campaigns that position your brand at the forefront of your industry and capture high-value clients.",
  },
  {
    icon: DollarSign,
    title: "Financial Solutions",
    number: "02",
    description:
      "Expert financing strategies to fuel your growth, from capital acquisition to investment optimization.",
  },
  {
    icon: Palette,
    title: "Premium Content",
    number: "03",
    description:
      "Compelling content that tells your story, builds trust, and converts your audience into loyal customers.",
  },
  {
    icon: Target,
    title: "Brand Positioning",
    number: "04",
    description:
      "Define your unique value proposition and establish authority in your market with precision branding.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    number: "05",
    description:
      "Deep insights and reporting that measure what matters and inform strategic decisions.",
  },
  {
    icon: Zap,
    title: "Growth Acceleration",
    number: "06",
    description:
      "Rapid scaling strategies designed for businesses ready to dominate their sector.",
  },
];

const Services = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const decorY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section id="services" ref={containerRef} className="py-32 bg-background relative overflow-hidden">
      {/* Floating decorative elements */}
      <motion.div
        style={{ y: decorY }}
        className="absolute top-20 right-10 w-20 h-20 text-gold/10 pointer-events-none"
      >
        <AnimatedCharacter variant="spiral" />
      </motion.div>

      <div className="container mx-auto px-6">
        {/* Header - brutalist style with animated underline */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 relative"
        >
          <span className="text-gold text-sm font-bold tracking-[0.3em] uppercase block mb-4">
            [Services]
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tighter">
            What we
            <span className="text-gradient-gold"> do.</span>
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute -bottom-4 left-0 h-1 bg-gold origin-left"
            style={{ width: "150px" }}
          />
        </motion.div>

        {/* Services list - editorial style */}
        <div className="space-y-0">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group border-t border-border/30 py-8 md:py-12 cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                {/* Number with animation */}
                <motion.span 
                  className="text-gold/50 font-display text-lg md:text-xl font-medium"
                  whileHover={{ scale: 1.2, color: "hsl(var(--gold))" }}
                >
                  {service.number}
                </motion.span>
                
                {/* Title - with stagger effect */}
                <motion.h3 
                  className="text-3xl md:text-5xl lg:text-6xl font-display font-bold uppercase tracking-tight flex-1 group-hover:text-gold transition-colors duration-300"
                >
                  {service.title.split("").map((char, i) => (
                    <motion.span
                      key={i}
                      className="inline-block"
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </motion.h3>

                {/* Icon - appears on hover with rotation */}
                <motion.div
                  initial={{ opacity: 0, rotate: -45 }}
                  whileInView={{ opacity: 1, rotate: 0 }}
                  whileHover={{ rotate: 45, scale: 1.1 }}
                  className="hidden md:flex w-16 h-16 rounded-full border-2 border-border group-hover:border-gold group-hover:bg-gold items-center justify-center transition-all duration-300"
                >
                  <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-background transition-colors duration-300" />
                </motion.div>
              </div>

              {/* Description - reveals on hover with slide animation */}
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                whileHover={{ height: "auto", opacity: 1 }}
                className="overflow-hidden"
              >
                <p className="mt-4 md:mt-6 md:ml-16 text-muted-foreground text-lg max-w-2xl">
                  {service.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
          {/* Bottom border */}
          <div className="border-t border-border/30" />
        </div>
      </div>
    </section>
  );
};

export default Services;
