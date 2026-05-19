import { motion } from "framer-motion";

interface RevenhausMarqueeProps {
  className?: string;
}

const RevenhausMarquee = ({ className = "" }: RevenhausMarqueeProps) => {
  const word = "revenhaus";
  const items = Array.from({ length: 8 });
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 35, ease: "linear", repeat: Infinity }}
      >
        {items.map((_, i) => (
          <span
            key={i}
            className="font-display text-[18vw] md:text-[16vw] leading-none lowercase tracking-tighter text-foreground/90 pr-[0.15em]"
          >
            {word}
            <span className="text-primary">.</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default RevenhausMarquee;
