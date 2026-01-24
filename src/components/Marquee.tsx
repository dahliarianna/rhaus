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
            className="inline-flex items-center gap-4 text-6xl md:text-8xl lg:text-9xl font-display font-bold uppercase tracking-tight"
          >
            <span className="text-foreground">{item.split(" ")[0]}</span>
            <span className="text-gradient-gold">{item.split(" ").slice(1).join(" ")}</span>
            <span className="text-gold/30 text-4xl">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
