import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const HelloIntro = () => {
  const location = useLocation();
  const skipIntro = (location.state as { skipIntro?: boolean } | null)?.skipIntro;
  const [show, setShow] = useState(!skipIntro);

  useEffect(() => {
    if (skipIntro) return;
    const t = setTimeout(() => setShow(false), 2400);
    return () => clearTimeout(t);
  }, [skipIntro]);

  return (
<AnimatePresence>
  {show && (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] paper-texture flex items-center justify-center overflow-hidden"
    >
      <div className="flex flex-col md:flex-row items-center gap-1 md:gap-6">
        
        {/* HELLO */}
        <div className="flex">
          {"hello".split("").map((ch, i) => (
            <motion.span
              key={`hello-${i}`}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -80, opacity: 0 }}
              transition={{
                duration: 0.6,
                delay: i * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-display text-4xl md:text-7xl lg:text-8xl text-foreground inline-block"
            >
              {ch}
            </motion.span>
          ))}
        </div>

        {/* REVENHAUS */}
        <div className="flex">
          {"revenhaus".split("").map((ch, i) => (
            <motion.span
              key={`revenhaus-${i}`}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -80, opacity: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.2 + i * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-display text-4xl md:text-7xl lg:text-8xl text-foreground inline-block"
            >
              {ch}
            </motion.span>
          ))}
        </div>

      </div>
    </motion.div>
  )}
</AnimatePresence>
  );
};

export default HelloIntro;
