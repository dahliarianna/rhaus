import { motion } from "framer-motion";

const logos = [
  { name: "Acme Corp", initials: "AC" },
  { name: "Stellar Inc", initials: "SI" },
  { name: "Nova Labs", initials: "NL" },
  { name: "Zenith Co", initials: "ZC" },
  { name: "Apex Digital", initials: "AD" },
  { name: "Prism Media", initials: "PM" },
];

const ClientLogos = () => {
  return (
    <section className="py-12 md:py-16 bg-charcoal-light border-y border-gold/10">
      <div className="container mx-auto px-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-foreground/50 text-sm uppercase tracking-widest mb-8"
        >
          Trusted by Industry Leaders
        </motion.p>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
              className="group cursor-pointer"
            >
              <div className="flex items-center justify-center w-24 h-12 md:w-32 md:h-14 rounded-lg bg-charcoal/50 border border-gold/10 hover:border-gold/30 transition-all duration-300">
                <span className="text-xl md:text-2xl font-display font-bold text-foreground/40 group-hover:text-gold transition-colors duration-300">
                  {logo.initials}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
