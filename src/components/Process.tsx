import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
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
}

const cards: Card[] = [
  { type: "image", title: "cooperative culture", date: "08.07.24", image: teamGroup },
  { type: "text", title: "we create worldwide", body: "from new york to tokyo — we partner with brands across 14+ countries." },
  { type: "text", title: "we play the long game", body: "we don't chase trends. we build compounding systems that work in 5 years." },
  { type: "image", title: "movie day", date: "12.08.24", image: movieDay },
  { type: "text", title: "we are always near", body: "weekly syncs, shared dashboards, and a slack channel that actually answers." },
  { type: "image", title: "picnic", date: "24.09.24", image: picnic },
  { type: "text", title: "comprehensive approach", body: "strategy, creative, media, and ops — under one roof, on one timeline." },
];

const Process = () => {
  return (
    <section
      id="process"
      className="py-20 md:py-40 relative overflow-hidden"
      style={{ backgroundImage: `url(${paperTexture})`, backgroundSize: "cover" }}
    >
      <div className="absolute inset-0 bg-background/80" />
      <div className="container mx-auto px-5 md:px-6 relative">
        <div className="flex items-center gap-3 mb-6 md:mb-8 font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/60">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span>[ why we are loved ]</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-[14vw] sm:text-[10vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-10 md:mb-16 max-w-5xl"
        >
          why we are <em className="italic text-primary">loved</em>
        </motion.h2>

        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <CarouselContent className="-ml-3 md:-ml-5">
            {cards.map((c, i) => (
              <CarouselItem
                key={i}
                className="pl-3 md:pl-5 basis-[85%] sm:basis-1/2 lg:basis-1/3"
              >
                <div className="relative h-[360px] md:h-[420px] overflow-hidden rounded-2xl border border-foreground/10">
                  {c.type === "image" ? (
                    <>
                      <img
                        src={c.image}
                        alt={c.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                      <div className="absolute top-4 right-4 font-mono-display text-[10px] md:text-xs text-white/90 bg-black/40 backdrop-blur px-3 py-1 rounded-full">
                        {c.date}
                      </div>
                      <div className="absolute bottom-5 left-5 font-display text-2xl md:text-4xl text-white lowercase pr-6">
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
                        <p className="text-sm md:text-base text-foreground/70 leading-relaxed">
                          {c.body}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex items-center justify-end gap-3 mt-6">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 text-center"
        >
          <p className="font-mono-display text-[10px] md:text-xs lowercase tracking-spaced text-foreground/60 mb-4">
            [ do you like this approach? ]
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="font-display italic text-4xl sm:text-5xl md:text-7xl lowercase text-foreground hover:text-primary transition-colors"
          >
            yes, i want to talk with you!
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
