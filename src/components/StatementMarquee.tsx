import { motion } from "framer-motion";
import blackSilk from "@/assets/black-silk-texture.jpg";

const row1 = [
  "scalable without losing identity",
  "powered by attention",
  "designed to scale",
  "brand-first, performance-minded",
];

const row2 = [
  "content with direction",
  "strategy over shortcuts",
  "small team, global reach",
];

const Row = ({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) => {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap gap-0"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center font-display text-[5vw] sm:text-[3.5vw] lg:text-[2.5vw] lowercase tracking-tight text-white/90 pr-[1.2em]"
          >
            {item}
            <span className="text-primary ml-[1.2em]">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const StatementMarquee = () => {
  return (
    <div className="relative py-8 md:py-10 border-y border-white/10 overflow-hidden">
      {/* Black silk background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${blackSilk})` }}
        aria-hidden
      />
      {/* Subtle darkening overlay for readability */}
      <div className="absolute inset-0 bg-black/40" aria-hidden />
      {/* Edge vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 15%, rgba(0,0,0,0) 85%, rgba(0,0,0,0.6) 100%)",
        }}
        aria-hidden
      />
      <div className="relative space-y-4">
        <Row items={row1} />
        <Row items={row2} reverse />
      </div>
    </div>
  );
};

export default StatementMarquee;
