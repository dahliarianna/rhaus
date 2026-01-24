import { motion } from "framer-motion";
import { TrendingUp, DollarSign, Palette, Target, BarChart3, Zap, ArrowUpRight } from "lucide-react";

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
  return (
    <section id="services" className="py-32 bg-background relative">
      <div className="container mx-auto px-6">
        {/* Header - brutalist style */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className="text-gold text-sm font-bold tracking-[0.3em] uppercase block mb-4">
            [Services]
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tighter">
            What we
            <span className="text-gradient-gold"> do.</span>
          </h2>
        </motion.div>

        {/* Services list - editorial style */}
        <div className="space-y-0">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group border-t border-border/30 py-8 md:py-12 cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                {/* Number */}
                <span className="text-gold/50 font-display text-lg md:text-xl font-medium">
                  {service.number}
                </span>
                
                {/* Title - expands on hover */}
                <motion.h3 
                  className="text-3xl md:text-5xl lg:text-6xl font-display font-bold uppercase tracking-tight flex-1 group-hover:text-gold transition-colors duration-300"
                >
                  {service.title}
                </motion.h3>

                {/* Icon - appears on hover */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="hidden md:flex w-16 h-16 rounded-full border-2 border-border group-hover:border-gold group-hover:bg-gold items-center justify-center transition-all duration-300"
                >
                  <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-background transition-colors duration-300" />
                </motion.div>
              </div>

              {/* Description - reveals on hover */}
              <motion.p 
                className="mt-4 md:mt-6 md:ml-16 text-muted-foreground text-lg max-w-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 md:translate-y-2 group-hover:translate-y-0"
              >
                {service.description}
              </motion.p>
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
