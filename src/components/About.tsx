import { motion } from "framer-motion";
import aboutBg from "@/assets/about-bg.jpg";

const stats = [
  { value: "200+", label: "Partners Served" },
  { value: "$50M+", label: "Revenue Generated" },
  { value: "98%", label: "Success Rate" },
];

const About = () => {
  return (
    <section id="about" className="py-32 bg-charcoal relative overflow-hidden">
      {/* Giant background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="text-[30vw] font-display font-bold text-foreground/[0.02] uppercase tracking-tighter select-none">
          BP
        </span>
      </div>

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
            [About]
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tighter max-w-4xl">
            Why blend in when you can
            <span className="text-gradient-gold"> stand out?</span>
          </h2>
        </motion.div>

        {/* Two column layout */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left column - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img 
                src={aboutBg} 
                alt="Brand Precision Excellence" 
                className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-8 left-8 right-8 bg-background/90 backdrop-blur-sm border border-border p-6"
              >
                <div className="text-6xl md:text-7xl font-display font-bold text-gradient-gold mb-2">
                  BP
                </div>
                <p className="text-foreground text-lg font-medium uppercase tracking-wider">
                  Excellence in Every Engagement
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right column - Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:pt-12"
          >
            <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-8">
              At Brand Precision, we don't just run campaigns — we architect success.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-12">
              Our team of elite strategists, creatives, and analysts work in harmony 
              to deliver results that exceed expectations. We understand that high-ticket 
              clients require a different approach. That's why we invest deeply in 
              understanding your unique position, challenges, and aspirations before 
              crafting a bespoke strategy.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-8 border-t border-border/30 pt-12">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gradient-gold mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-widest">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
