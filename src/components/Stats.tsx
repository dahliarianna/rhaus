import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { TrendingUp, Users, Award, Target } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: 4,
    suffix: "x+",
    label: "Average ROAS",
    description: "Return on ad spend"
  },
  {
    icon: Users,
    value: 150,
    suffix: "+",
    label: "Clients Served",
    description: "Brands transformed"
  },
  {
    icon: Award,
    value: 98,
    suffix: "%",
    label: "Client Retention",
    description: "Long-term partnerships"
  },
  {
    icon: Target,
    value: 12,
    suffix: "M+",
    label: "Revenue Generated",
    description: "For our clients"
  }
];

const CountUp = ({ end, suffix, inView }: { end: number; suffix: string; inView: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, inView]);

  return (
    <span className="text-gradient-gold">
      {count}{suffix}
    </span>
  );
};

const Stats = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-charcoal to-charcoal-light relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05),transparent_70%)]" />
      
      <div className="container mx-auto px-4 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-gold uppercase tracking-widest text-sm font-medium">
            Proven Results
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-3">
            Numbers That <span className="text-gradient-gold">Speak</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              className="text-center p-6 rounded-2xl bg-charcoal/50 border border-gold/10 hover:border-gold/30 transition-all duration-300 group"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/10 mb-4 group-hover:bg-gold/20 transition-colors">
                <stat.icon className="w-6 h-6 text-gold" />
              </div>
              <div className="text-4xl md:text-5xl font-display font-bold mb-2">
                <CountUp end={stat.value} suffix={stat.suffix} inView={isInView} />
              </div>
              <div className="text-lg font-medium text-foreground mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-foreground/50">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
