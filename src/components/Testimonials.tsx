import { motion } from "framer-motion";

const reviews = [
  {
    quote:
      "They didn't just rebrand us - they rebuilt the way we think about our customers. Revenue is up 240% in seven months.",
    name: "elena vargas",
    role: "ceo",
  },
  {
    quote:
      "Every other agency talked. Revenhaus actually delivered results.”",
    name: "mike ng",
    role: "founder",
  },
  {
    quote:
      "The strategy work alone was worth 10x what we paid. The execution made it 50x.",
    name: "sarah brown",
    role: "cmo",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 md:py-40 bg-background border-y border-foreground/10">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-3 mb-8 font-mono-display text-xs tracking-spaced text-foreground/60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>[ kind words ]</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-[12vw] lg:text-[7vw] leading-[0.95] text-foreground tracking-tight mb-20"
        >
          what clients <em className="italic text-primary">say</em>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="paper-texture rounded-2xl p-8 border border-foreground/10 flex flex-col justify-between min-h-[320px]"
            >
              <blockquote className="font-display text-2xl lg:text-3xl text-foreground leading-snug">
                <span className="text-primary">"</span>
                {r.quote}
                <span className="text-primary">"</span>
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-foreground/15">
                <div className="font-display text-xl text-foreground">{r.name}</div>
                <div className="font-mono-display text-xs tracking-spaced text-foreground/60 mt-1">
                  [ {r.role} ]
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
