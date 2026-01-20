import { motion } from "framer-motion";
import { Search, Lightbulb, Palette, Rocket } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discovery",
    description: "We dive deep into your brand, audience, and goals to understand what makes you unique.",
    color: "from-gold/20 to-gold/5"
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Strategy",
    description: "We craft a comprehensive brand strategy that positions you for success in your market.",
    color: "from-gold/25 to-gold/10"
  },
  {
    icon: Palette,
    number: "03",
    title: "Design",
    description: "Our creative team brings your brand to life with stunning visuals and cohesive design.",
    color: "from-gold/30 to-gold/15"
  },
  {
    icon: Rocket,
    number: "04",
    title: "Launch",
    description: "We deploy your new brand across all touchpoints and set you up for ongoing success.",
    color: "from-gold/35 to-gold/20"
  }
];

const Process = () => {
  return (
    <section id="process" className="py-20 md:py-32 bg-charcoal relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold uppercase tracking-widest text-sm font-medium">
            How We Work
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
            Our Proven <span className="text-gradient-gold">Process</span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
            A streamlined approach that transforms your vision into a powerful brand identity.
          </p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden md:block relative">
          {/* Connecting line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute top-24 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-gold/30 to-transparent origin-left"
          />

          <div className="grid grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 100
                }}
                className="relative text-center group"
              >
                {/* Step number badge */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`relative mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} border border-gold/20 flex items-center justify-center mb-6 group-hover:border-gold/50 transition-all duration-300 shadow-lg shadow-gold/5`}
                >
                  <step.icon className="w-8 h-8 text-gold" />
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gold text-charcoal text-sm font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                </motion.div>

                <h3 className="text-xl font-display font-bold mb-3 group-hover:text-gold transition-colors">
                  {step.title}
                </h3>
                <p className="text-foreground/60 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex gap-4 group"
            >
              <div className="relative flex flex-col items-center">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} border border-gold/20 flex items-center justify-center group-hover:border-gold/50 transition-all`}>
                  <step.icon className="w-6 h-6 text-gold" />
                </div>
                {index < steps.length - 1 && (
                  <div className="w-0.5 h-full bg-gold/20 mt-2" />
                )}
              </div>
              <div className="flex-1 pb-8">
                <span className="text-gold text-sm font-medium">{step.number}</span>
                <h3 className="text-lg font-display font-bold mb-2 group-hover:text-gold transition-colors">
                  {step.title}
                </h3>
                <p className="text-foreground/60 text-sm">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-charcoal font-semibold rounded-full hover:bg-gold-light transition-all duration-300 hover:scale-105 shadow-lg shadow-gold/20"
          >
            Start Your Journey
            <Rocket className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
