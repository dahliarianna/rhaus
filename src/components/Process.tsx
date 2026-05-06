import { motion } from "framer-motion";
import paperTexture from "@/assets/paper-texture.jpg";
import teamGroup from "@/assets/team-group.jpg";
import movieDay from "@/assets/movie-day.jpg";
import picnic from "@/assets/picnic.jpg";

interface Card {
  type: "image" | "text";
  title: string;
  date?: string;
  body?: string;
  image?: string;
  span?: string;
}

const cards: Card[] = [
  { type: "image", title: "cooperative", date: "08.07.24", image: teamGroup, span: "md:col-span-4 md:row-span-2" },
  { type: "text", title: "we create worldwide", body: "from new york to tokyo — we partner with brands across 14+ countries.", span: "md:col-span-4" },
  { type: "text", title: "we play the long game", body: "we don't chase trends. we build compounding systems that work in 5 years.", span: "md:col-span-4" },
  { type: "image", title: "movie day", date: "12.08.24", image: movieDay, span: "md:col-span-4 md:row-span-2" },
  { type: "text", title: "we are always near", body: "weekly syncs, shared dashboards, and a slack channel that actually answers.", span: "md:col-span-4" },
  { type: "image", title: "picnic", date: "24.09.24", image: picnic, span: "md:col-span-4" },
  { type: "text", title: "comprehensive approach", body: "strategy, creative, media, and ops — under one roof, on one timeline.", span: "md:col-span-8" },
];

const Process = () => {
  return (
    <section
      id="process"
      className="py-24 md:py-40 relative overflow-hidden"
      style={{ backgroundImage: `url(${paperTexture})`, backgroundSize: "cover" }}
    >
      <div className="absolute inset-0 bg-background/80" />
      <div className="container mx-auto px-6 relative">
        <div className="flex items-center gap-3 mb-8 font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>[ why we are loved ]</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-[12vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-20 max-w-5xl"
        >
          why we are <em className="italic text-primary">loved</em>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 auto-rows-[260px] md:auto-rows-[280px]">
          {cards.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
              className={`relative overflow-hidden rounded-2xl border border-foreground/10 ${c.span ?? ""}`}
            >
              {c.type === "image" ? (
                <>
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                  <div className="absolute top-4 right-4 font-mono-display text-xs text-white/90 bg-black/40 backdrop-blur px-3 py-1 rounded-full">
                    {c.date}
                  </div>
                  <div className="absolute bottom-5 left-5 font-display text-3xl md:text-4xl text-white lowercase">
                    {c.title}
                  </div>
                </>
              ) : (
                <div className="paper-texture h-full w-full p-6 md:p-8 flex flex-col justify-between">
                  <div className="font-mono-display text-[10px] tracking-spaced lowercase text-foreground/50">
                    [ {String(i + 1).padStart(2, "0")} / 07 ]
                  </div>
                  <div>
                    <h3 className="font-display text-3xl md:text-4xl text-foreground lowercase mb-3 leading-tight">
                      {c.title}
                    </h3>
                    <p className="text-sm text-foreground/70 leading-relaxed">{c.body}</p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="font-mono-display text-xs lowercase tracking-spaced text-foreground/60 mb-4">
            [ do you like this approach? ]
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="font-display italic text-5xl md:text-7xl lowercase text-foreground hover:text-primary transition-colors"
          >
            yes, i want to talk with you!
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
