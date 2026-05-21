import { motion } from "framer-motion";
import fashionBrand from "@/assets/fashionbrand.jpg";
import roofer from "@/assets/roofer.jpg";





const About = () => {
  const stats = [
    { value: "$100M+", label: "[ client profit ]" },
    { value: "410%", label: "[ avg roas ]" },
    { value: "250+", label: "[ completed works ]" },
    { value: "100%", label: "[ results guaranteed ]" },
  ];

  return (
    <section id="about" className="py-14 md:py-24 bg-background relative overflow-hidden">
      
      <div className="container mx-auto px-6 relative">
        <div className="flex items-center gap-3 mb-8 font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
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
              <strong className="font-bold not-italic uppercase text-[1.4em] tracking-tighter">years</strong> of building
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
            {/* <p className="text-lg text-foreground/80 leading-relaxed">
              <strong className="font-bold text-foreground">Established in 2020</strong>, Revenhaus partners with
              founders, agencies, and high-ticket operators ready to scale with intent. Our team has placed over
              $80M in paid media across home services, medical aesthetics, luxury auto, hospitality, and
              professional services.
            </p> */}
            <p className="text-base text-foreground/60 leading-relaxed">
              <strong className="font-bold text-foreground">Every engagement</strong> is custom-built around your audience, your offer, and your math.
              No recycled playbooks. No templates. No fluff.
            </p>
          </motion.div>
        </div>

        {/* Editorial image pair */}


<div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-10 md:mt-16 items-start">
  {/* LEFT IMAGE */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="w-full max-w-[520px] mx-auto md:max-w-none md:mx-0 md:col-span-7 relative aspect-[4/2.8] overflow-hidden rounded-2xl border border-foreground/10"
  >
    <img
      src={fashionBrand}
      alt="revenhaus marketing studio team working in houston"
      loading="lazy"
      width={1080}
      height={1300}
      className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition duration-300"
    />

    <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-white bg-black/50 backdrop-blur px-3 py-1.5 rounded-full">
      [ fashion brand ]
    </div>
  </motion.div>

  {/* RIGHT IMAGE + TEXT */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: 0.15 }}
    className="w-full max-w-[520px] mx-auto md:max-w-none md:mx-0 md:col-span-5 flex flex-col"
  >
    <div className="relative aspect-[4/2.8] overflow-hidden rounded-2xl border border-foreground/10">
      <img
        src={roofer}
        alt="contractor working on site"
        loading="lazy"
        width={1600}
        height={1000}
        className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition duration-300"
      />

      <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-white bg-black/50 backdrop-blur px-3 py-1.5 rounded-full">
        [ contractors ]
      </div>
    </div>

    <p className="mt-5 font-display text-[7vw] md:text-[4vw] leading-[0.95] lowercase tracking-tight text-foreground text-center">
      you build the <em className="italic text-primary">company</em>.
      <br />
      we build the{" "}
      <strong className="font-bold not-italic uppercase text-[.8em] tracking-tighter">presence</strong>.
    </p>
  </motion.div>
</div>



        {/* Stats row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-foreground/15 mt-10 border border-foreground/15">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              className="bg-background p-6 md:p-8"
            >
              <div className="font-display text-5xl sm:text-5xl md:text-6xl text-foreground lowercase mb-3 whitespace-nowrap">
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
