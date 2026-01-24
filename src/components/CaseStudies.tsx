import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const caseStudies = [
  {
    id: 1,
    client: "LuxeFinance Co.",
    industry: "Financial Services",
    result: "5.2x ROAS",
    revenue: "$2.4M",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
  },
  {
    id: 2,
    client: "Elite Properties Group",
    industry: "Luxury Real Estate",
    result: "8.7x ROAS",
    revenue: "$18M",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop"
  },
  {
    id: 3,
    client: "Premier Medical Aesthetics",
    industry: "Healthcare & Beauty",
    result: "4.8x ROAS",
    revenue: "$1.8M",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop"
  }
];

const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-32 bg-charcoal relative overflow-hidden">
      {/* Giant background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-[20vw] font-display font-bold text-foreground/[0.02] uppercase tracking-tighter select-none">
          WORK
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
            [Selected Work]
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tighter">
            Results that
            <span className="text-gradient-gold"> speak.</span>
          </h2>
        </motion.div>

        {/* Case studies grid - asymmetric */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`group relative cursor-pointer ${
                index === 0 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              {/* Image container */}
              <div className={`relative overflow-hidden ${
                index === 0 ? "aspect-[16/9]" : "aspect-[4/5]"
              }`}>
                <img
                  src={study.image}
                  alt={study.client}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-700"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-background/60 group-hover:bg-background/40 transition-colors duration-500" />
                
                {/* Content overlay */}
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                  {/* Top - Industry tag */}
                  <div className="flex justify-between items-start">
                    <span className="text-xs uppercase tracking-widest text-gold font-bold">
                      {study.industry}
                    </span>
                    <motion.div
                      className="w-12 h-12 rounded-full border-2 border-foreground/30 group-hover:border-gold group-hover:bg-gold flex items-center justify-center transition-all duration-300"
                    >
                      <ArrowUpRight className="w-5 h-5 text-foreground/50 group-hover:text-background transition-colors duration-300" />
                    </motion.div>
                  </div>

                  {/* Bottom - Details */}
                  <div>
                    <h3 className="text-2xl md:text-4xl font-display font-bold uppercase tracking-tight text-foreground mb-4 group-hover:text-gold transition-colors duration-300">
                      {study.client}
                    </h3>
                    
                    <div className="flex gap-8">
                      <div>
                        <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">
                          Result
                        </span>
                        <span className="text-xl md:text-2xl font-display font-bold text-gradient-gold">
                          {study.result}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">
                          Revenue
                        </span>
                        <span className="text-xl md:text-2xl font-display font-bold text-foreground">
                          {study.revenue}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-4 text-2xl md:text-3xl font-display font-bold uppercase tracking-tight text-foreground hover:text-gold transition-colors group"
          >
            Become our next success story
            <ArrowUpRight className="w-8 h-8 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies;
