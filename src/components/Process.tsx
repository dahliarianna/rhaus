import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import paperTexture from "@/assets/paper-texture.jpg";
import teamGroup from "@/assets/allhandshorizontal.jpg";
import comprehensive from "@/assets/comprehensive.jpg"
import fistBumps from "@/assets/fistbumps.jpg"


interface Card {
  type: "image" | "text";
  title: string;
  date?: string;
  body?: string;
  image?: string;
}

const cards: Card[] = [
  { type: "image", title: "cooperative culture", date: "08.07.24", image: fistBumps },
{
  type: "text",
  title: "We play the long game",
  body: "We’re not interested in short-lived spikes or chasing whatever trend is popular this month. We focus on building strong foundations by positioning, creative systems, paid media, and operational structure that continue to compound over time. The goal isn’t just quick wins. It’s sustainable growth that still makes sense 5 years from now."
},  { type: "image", title: "Comprehensive approach", date: "12.18.25", image: comprehensive },
{
  type: "text",
  title: "We create worldwide",
  body: "From Houston to Tokyo, we partner with brands across North America, Europe, Asia, and beyond. Different markets require different perspectives, but thoughtful strategy, strong creative, and clear positioning translate everywhere. Our approach stays collaborative, adaptable, and grounded no matter where our partners are based."
},

];

const Process = () => {
  return (
    <section
      id="process"
      className="py-14 md:py-24 relative overflow-hidden"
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
          className="font-display text-[14vw] sm:text-[10vw] lg:text-[7vw] leading-[0.95] lowercase text-foreground tracking-tight mb-8 md:mb-12 max-w-5xl"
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
                        [ {String(i + 1).padStart(2, "0")} / 05 ]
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
          className="mt-10 md:mt-16 text-center"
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
