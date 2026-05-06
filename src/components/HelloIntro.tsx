import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const HelloIntro = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] paper-texture flex items-center justify-center overflow-hidden"
        >
          <div className="flex items-center gap-4 md:gap-8">
            {"hello revenhaus".split("").map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -80, opacity: 0 }}
                transition={{ duration: 0.6, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl md:text-7xl lg:text-8xl text-foreground inline-block"
                style={{ minWidth: ch === " " ? "0.4em" : undefined }}
              >
                {ch === " " ? "\u00A0" : ch}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default HelloIntro;
