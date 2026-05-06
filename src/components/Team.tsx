import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import teamGroup from "@/assets/team-group.jpg";

const members = [
  { name: "dary kadyrova", role: "founder", img: teamGroup },
  { name: "alina kondratyuk", role: "ceo", img: teamGroup },
  { name: "marcus reyes", role: "creative director", img: teamGroup },
  { name: "sofia laurent", role: "head of growth", img: teamGroup },
];

const Team = () => {
  return (
    <section id="team" className="py-24 md:py-40 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-3 mb-8 font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>[ who will you cooperate with? ]</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-[12vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-20"
        >
          meet the <em className="italic text-primary">people</em>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted mb-4">
                <img
                  src={m.img}
                  alt={m.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 font-mono-display text-[10px] lowercase tracking-spaced text-white bg-black/40 backdrop-blur px-2.5 py-1 rounded-full">
                  [ 0{i + 1} ]
                </div>
                <a
                  href="#"
                  className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-2xl lowercase text-foreground">{m.name}</h3>
              </div>
              <p className="font-mono-display text-xs lowercase tracking-spaced text-foreground/60 mt-1">
                [ {m.role} ]
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
