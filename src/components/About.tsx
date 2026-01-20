import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import aboutBg from "@/assets/about-bg.jpg";

const features = [
  "Exclusive focus on high-ticket clients",
  "Proven track record of measurable ROI",
  "Dedicated account management",
  "Cutting-edge marketing strategies",
  "Transparent reporting & communication",
  "Long-term partnership approach",
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
              Precision in Every <span className="text-gradient-gold">Detail</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              At Brand Precision, we don't just run campaigns — we architect success. 
              Our team of elite strategists, creatives, and analysts work in harmony 
              to deliver results that exceed expectations.
            </p>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              We understand that high-ticket clients require a different approach. 
              That's why we invest deeply in understanding your unique position, 
              challenges, and aspirations before crafting a bespoke strategy.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-foreground font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              {/* Background image */}
              <img 
                src={aboutBg} 
                alt="Brand Precision Excellence" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Overlay for better text readability */}
              <div className="absolute inset-0 bg-charcoal/40" />
              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-8xl font-display font-bold text-gradient-gold mb-4">
                    BP
                  </div>
                  <p className="text-foreground text-lg font-medium">
                    Excellence in Every Engagement
                  </p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-gold/30 rounded-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-gold/20 rounded-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
