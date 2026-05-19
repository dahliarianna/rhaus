import { motion } from "framer-motion";
import FloatingShapes from "./FloatingShapes";


const About = () => {
  const stats = [
    { value: "$300M+", label: "[ client profit ]" },
    { value: "410%", label: "[ avg roas ]" },
    { value: "750+", label: "[ completed works ]" },
    { value: "100%", label: "[ results guaranteed ]" },
  ];

  return (
    <section id="about" className="py-24 md:py-40 bg-background relative overflow-hidden">
      <FloatingShapes />
      <div className="container mx-auto px-6 relative">
        <div className="flex items-center gap-3 mb-12 font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>[ about us ]</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-[10vw] lg:text-[6vw] leading-[0.95] lowercase text-foreground tracking-tight">
              a <strong className="font-bold not-italic uppercase text-[1.4em] tracking-tighter">decade</strong> of building
              <br />
              <span className="italic text-primary">personalized</span>{" "}
              <strong className="font-bold not-italic uppercase text-[1.3em] tracking-tighter">growth</strong>
              <br />
              for premium brands
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 lg:pt-12 space-y-8"
          >
            <p className="text-lg text-foreground/80 leading-relaxed">
              <strong className="font-bold text-foreground">established in 2015</strong>, revenhaus partners with
              founders, agencies, and high-ticket operators ready to scale with intent. our team has placed over
              $80m in paid media across home services, medical aesthetics, luxury auto, hospitality, and
              professional services.
            </p>
            <p className="text-base text-foreground/60 leading-relaxed">
              every engagement is custom-built around your audience, your offer, and your math.
              no recycled playbooks. no templates. no fluff.
            </p>
          </motion.div>
        </div>

        {/* Stats row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-foreground/15 mt-20 border border-foreground/15">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              className="bg-background p-8 md:p-12"
            >
              <div className="font-display text-5xl sm:text-6xl md:text-8xl text-foreground lowercase mb-3 break-all">
                {s.value}
              </div>
              <div className="font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
