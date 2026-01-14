import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Michael Chen",
    role: "CEO, Apex Ventures",
    content:
      "Brand Precision transformed our entire digital presence. Within 6 months, we saw a 5.2x ROAS and our lead quality improved dramatically. They truly understand high-ticket sales.",
    rating: 5,
  },
  {
    name: "Sarah Williams",
    role: "Founder, Luxe Properties",
    content:
      "Working with Brand Precision was a game-changer. Their strategic approach to content and paid media generated over $2M in closed deals in our first quarter together.",
    rating: 5,
  },
  {
    name: "David Rodriguez",
    role: "Managing Partner, Elite Advisory",
    content:
      "The team's precision and attention to detail is unmatched. They don't just run campaigns—they build systems that consistently deliver 4-6x returns on ad spend.",
    rating: 5,
  },
  {
    name: "Jennifer Park",
    role: "COO, Meridian Capital",
    content:
      "We've worked with many agencies, but none come close to Brand Precision's level of expertise. They helped us scale from $500K to $3M in annual revenue.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-wider uppercase">
            Client Success
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-4 mb-6">
            Trusted by <span className="text-gradient-gold">Industry Leaders</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't just take our word for it — hear from the brands we've helped scale.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.15,
                type: "spring",
                stiffness: 80
              }}
              whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
              className="p-8 rounded-2xl bg-card border border-border/50 hover:border-gold/30 transition-all duration-300 shadow-card relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-gold/20" />
              
              <motion.div 
                className="flex gap-1 mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1 + i * 0.05 }}
                  >
                    <Star className="w-5 h-5 fill-gold text-gold" />
                  </motion.div>
                ))}
              </motion.div>
              
              <p className="text-foreground text-lg mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div>
                <p className="font-display font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-muted-foreground text-sm">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ROAS Highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center p-8 rounded-2xl bg-gradient-to-r from-gold/10 via-gold/5 to-gold/10 border border-gold/20"
        >
          <div className="text-5xl md:text-6xl font-display font-bold text-gradient-gold mb-3">
            4x+ Average ROAS
          </div>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Our clients consistently achieve 4x or higher return on ad spend. 
            We don't just promise results — we deliver them.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
