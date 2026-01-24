import { motion, useScroll, useTransform } from "framer-motion";
import { Star, Quote } from "lucide-react";
import AnimatedCharacter from "./AnimatedCharacter";
import { useRef } from "react";

const testimonials = [
  {
    name: "Michael Chen",
    role: "CEO, Apex Ventures",
    content:
      "Brand Precision transformed our entire digital presence. Within 6 months, we saw a 5.2x ROAS and our lead quality improved dramatically.",
    rating: 5,
  },
  {
    name: "Sarah Williams",
    role: "Founder, Luxe Properties",
    content:
      "Working with Brand Precision was a game-changer. Their strategic approach to content and paid media generated over $2M in closed deals.",
    rating: 5,
  },
  {
    name: "David Rodriguez",
    role: "Managing Partner, Elite Advisory",
    content:
      "The team's precision and attention to detail is unmatched. They build systems that consistently deliver 4-6x returns on ad spend.",
    rating: 5,
  },
  {
    name: "Jennifer Park",
    role: "COO, Meridian Capital",
    content:
      "We've worked with many agencies, but none come close to Brand Precision's expertise. They helped us scale from $500K to $3M.",
    rating: 5,
  },
];

const Testimonials = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="py-32 bg-background relative overflow-hidden">
      {/* Giant scrolling background text */}
      <motion.div 
        style={{ x }}
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none"
      >
        <span className="text-[20vw] font-display font-bold text-foreground/[0.02] uppercase tracking-tighter">
          TESTIMONIALS • TESTIMONIALS • TESTIMONIALS •
        </span>
      </motion.div>

      {/* Decorative character */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.15 }}
        viewport={{ once: true }}
        className="absolute top-20 left-10 w-32 h-32 text-gold pointer-events-none"
      >
        <AnimatedCharacter variant="eye" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className="text-gold text-sm font-bold tracking-[0.3em] uppercase block mb-4">
            [Testimonials]
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tighter">
            What they
            <span className="text-gradient-gold"> say.</span>
          </h2>
        </motion.div>

        {/* Testimonials - staggered masonry style */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50, rotate: index % 2 === 0 ? -2 : 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.15,
                type: "spring",
                stiffness: 80
              }}
              whileHover={{ 
                scale: 1.02, 
                rotate: index % 2 === 0 ? 1 : -1,
                transition: { duration: 0.3 } 
              }}
              className={`p-8 border border-border/50 hover:border-gold/50 transition-all duration-300 relative group ${
                index % 3 === 0 ? "md:translate-y-8" : ""
              }`}
            >
              {/* Quote mark */}
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Quote className="w-12 h-12 text-gold/20 mb-6" />
              </motion.div>
              
              {/* Stars with stagger */}
              <motion.div 
                className="flex gap-1 mb-6"
              >
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      delay: 0.4 + index * 0.1 + i * 0.05,
                      type: "spring",
                      stiffness: 200
                    }}
                  >
                    <Star className="w-5 h-5 fill-gold text-gold" />
                  </motion.div>
                ))}
              </motion.div>
              
              {/* Quote text */}
              <p className="text-foreground text-lg md:text-xl mb-8 leading-relaxed font-display">
                "{testimonial.content}"
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-4">
                <motion.div
                  className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-lg"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                >
                  {testimonial.name.charAt(0)}
                </motion.div>
                <div>
                  <p className="font-display font-bold text-foreground uppercase tracking-wide">
                    {testimonial.name}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold/30 group-hover:border-gold transition-colors" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold/30 group-hover:border-gold transition-colors" />
            </motion.div>
          ))}
        </div>

        {/* ROAS Highlight - more dramatic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring" }}
          className="mt-20 text-center py-16 border-y border-border/30 relative"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 text-gold/10 pointer-events-none"
          >
            <AnimatedCharacter variant="star" />
          </motion.div>
          
          <motion.div 
            className="text-7xl md:text-9xl font-display font-bold text-gradient-gold mb-4"
            whileHover={{ scale: 1.05 }}
          >
            4x+
          </motion.div>
          <p className="text-xl md:text-2xl text-muted-foreground uppercase tracking-widest">
            Average Return on Ad Spend
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
