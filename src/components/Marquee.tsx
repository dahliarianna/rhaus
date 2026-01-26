import { motion } from "framer-motion";

interface MarqueeProps {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
  className?: string;
}

const Marquee = ({ items, direction = "left", speed = 25, className = "" }: MarqueeProps) => {
  const duplicatedItems = [...items, ...items, ...items, ...items];
  
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-flex gap-8"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: speed,
            ease: "linear",
          },
        }}
      >
        {duplicatedItems.map((item, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-12 text-4xl md:text-5xl lg:text-6xl font-display font-medium uppercase tracking-widest text-foreground/80"
          >
            {item}
            <span className="text-gold/40 text-sm">●</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
