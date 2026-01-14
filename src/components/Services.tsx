import { motion } from "framer-motion";
import { TrendingUp, DollarSign, Palette, Target, BarChart3, Zap } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Strategic Marketing",
    description:
      "Data-driven campaigns that position your brand at the forefront of your industry and capture high-value clients.",
  },
  {
    icon: DollarSign,
    title: "Financial Solutions",
    description:
      "Expert financing strategies to fuel your growth, from capital acquisition to investment optimization.",
  },
  {
    icon: Palette,
    title: "Premium Content",
    description:
      "Compelling content that tells your story, builds trust, and converts your audience into loyal customers.",
  },
  {
    icon: Target,
    title: "Brand Positioning",
    description:
      "Define your unique value proposition and establish authority in your market with precision branding.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description:
      "Deep insights and reporting that measure what matters and inform strategic decisions.",
  },
  {
    icon: Zap,
    title: "Growth Acceleration",
    description:
      "Rapid scaling strategies designed for businesses ready to dominate their sector.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-charcoal relative">
      <div className="absolute inset-0 bg-gradient-radial opacity-50" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-wider uppercase">
            What We Offer
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-4 mb-6">
            Services Built for <span className="text-gradient-gold">Success</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive solutions tailored for ambitious brands seeking exceptional results.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-gold/30 transition-all duration-300 shadow-card hover:shadow-gold"
            >
              <motion.div 
                className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mb-6"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </motion.div>
              <h3 className="text-xl font-display font-semibold mb-3 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
