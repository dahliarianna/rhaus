import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";
import t4 from "@/assets/team-4.jpg";
import t5 from "@/assets/team-5.jpg";
import t6 from "@/assets/team-6.jpg";
import t7 from "@/assets/team-7.jpg";
import t8 from "@/assets/team-8.jpg";

const members = [
  { name: "dary kadyrova", role: "founder & ceo", img: t1, bio: "12 years scaling dtc & high-ticket service brands. ex-mckinsey." },
  { name: "amara okafor", role: "head of growth", img: t2, bio: "performance lead who has placed over $80m in paid media." },
  { name: "diego morales", role: "creative director", img: t3, bio: "art-directed campaigns for hospitality, auto, and fashion houses." },
  { name: "mei tanaka", role: "head of strategy", img: t4, bio: "positioning specialist for premium offers and category leaders." },
  { name: "james bennett", role: "media director", img: t5, bio: "20 years buying media — google, meta, ctv, programmatic." },
  { name: "priya sharma", role: "client partner", img: t6, bio: "runs day-to-day with our flagship clients. obsessed with retention." },
  { name: "omar haddad", role: "lead designer", img: t7, bio: "identity, web, and motion. shipped 60+ launches in 5 years." },
  { name: "sofia laurent", role: "ops & finance", img: t8, bio: "keeps the trains running. former cfo at a 9-figure agency." },
];

const Team = () => {
  return (
    <section id="team" className="py-20 md:py-40 bg-background">
      <div className="container mx-auto px-5 md:px-6">
        <div className="flex items-center gap-3 mb-6 md:mb-8 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>[ who will you cooperate with? ]</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-[16vw] sm:text-[12vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-4"
        >
          meet the <em className="italic text-primary">people</em>
        </motion.h2>
        <p className="text-base md:text-lg text-foreground/70 max-w-2xl mb-12 md:mb-20">
          a senior team of <strong className="font-bold text-foreground">operators, designers, and media buyers</strong> — each with 8+ years
          scaling high-ticket brands.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {members.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl md:rounded-2xl bg-muted mb-3 md:mb-4">
                <img
                  src={m.img}
                  alt={m.name}
                  loading="lazy"
                  width={768}
                  height={1024}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute top-2 left-2 md:top-3 md:left-3 font-mono-display text-[9px] md:text-[10px] lowercase tracking-spaced text-white bg-black/40 backdrop-blur px-2 py-0.5 md:py-1 rounded-full">
                  [ {String(i + 1).padStart(2, "0")} ]
                </div>
                <a
                  href="#"
                  className="absolute bottom-2 right-2 md:bottom-3 md:right-3 w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/90 text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Linkedin className="w-3.5 h-3.5 md:w-4 md:h-4" />
                </a>
              </div>
              <h3 className="font-display text-lg md:text-2xl lowercase text-foreground leading-tight">{m.name}</h3>
              <p className="font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/60 mt-1">
                [ {m.role} ]
              </p>
              <p className="text-xs md:text-sm text-foreground/70 mt-2 leading-relaxed">
                {m.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
